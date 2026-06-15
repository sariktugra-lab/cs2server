import { create } from "zustand";
import {
  DAILY_REWARD,
  REFUND_FEE_PCT,
  REWARD_COOLDOWN_MS,
  RARITY_META,
  TRANSFER_FEE_PCT,
} from "./constants";
import {
  CATALOG,
  getItem,
  INITIAL_INVENTORY,
  INITIAL_LOGS,
  INITIAL_PURCHASES,
  INITIAL_TRANSACTIONS,
  INITIAL_WALLET,
  LOOT_POOLS,
} from "./data";
import type {
  ActionResult,
  LogActor,
  LogEntry,
  LogLevel,
  OwnedItem,
  Purchase,
  StoreItem,
  Transaction,
  TransactionType,
  Wallet,
} from "./types";

let counter = 0;
const uid = (p: string) => `${p}_${Date.now().toString(36)}_${counter++}`;

const effectivePrice = (item: StoreItem) =>
  item.discountPct
    ? Math.round(item.price * (1 - item.discountPct / 100))
    : item.price;

interface OpenResult extends ActionResult {
  wonItemId?: string;
}

interface EconomyState {
  wallet: Wallet;
  transactions: Transaction[];
  inventory: OwnedItem[];
  purchases: Purchase[];
  logs: LogEntry[];
  lastRewardClaim: number | null;
  disabledItems: string[];
  isAdmin: boolean;

  isItemActive: (itemId: string) => boolean;
  ownedQuantity: (itemId: string) => number;

  purchase: (item: StoreItem) => ActionResult;
  transfer: (toUser: string, amount: number) => ActionResult;
  claimDailyReward: () => ActionResult;
  refund: (purchaseId: string) => ActionResult;
  equip: (instanceId: string) => void;
  openCase: (caseInstanceId: string) => OpenResult;
  /** Generic spend/earn — used by other features (e.g. Battle Pass). */
  spend: (amount: number, description: string) => ActionResult;
  earn: (amount: number, description: string) => ActionResult;

  adminGrant: (amount: number, reason: string) => ActionResult;
  adminRevoke: (amount: number, reason: string) => ActionResult;
  adminToggleItem: (itemId: string) => void;
  toggleAdmin: () => void;
}

export const useEconomyStore = create<EconomyState>((set, get) => {
  /** Append a transaction (and keep wallet aggregates in sync). */
  function record(
    type: TransactionType,
    amount: number,
    description: string,
    extra?: { counterparty?: string; refId?: string },
  ) {
    const { wallet } = get();
    const balance = wallet.balance + amount;
    const tx: Transaction = {
      id: uid("tx"),
      type,
      amount,
      balanceAfter: balance,
      description,
      counterparty: extra?.counterparty,
      refId: extra?.refId,
      createdAt: Date.now(),
    };
    set({
      wallet: {
        ...wallet,
        balance,
        lifetimeEarned: wallet.lifetimeEarned + (amount > 0 ? amount : 0),
        lifetimeSpent: wallet.lifetimeSpent + (amount < 0 ? -amount : 0),
      },
      transactions: [tx, ...get().transactions],
    });
  }

  function log(level: LogLevel, actor: LogActor, action: string, detail: string) {
    const entry: LogEntry = {
      id: uid("log"),
      level,
      actor,
      action,
      detail,
      createdAt: Date.now(),
    };
    set({ logs: [entry, ...get().logs].slice(0, 200) });
  }

  function addToInventory(itemId: string, purchaseId?: string) {
    const item = getItem(itemId);
    if (!item) return;
    if (item.consumable) {
      // stack consumables by quantity
      const existing = get().inventory.find((o) => o.itemId === itemId);
      if (existing) {
        set({
          inventory: get().inventory.map((o) =>
            o.instanceId === existing.instanceId
              ? { ...o, quantity: (o.quantity ?? 1) + 1 }
              : o,
          ),
        });
        return;
      }
      set({
        inventory: [
          { instanceId: uid("o"), itemId, acquiredAt: Date.now(), equipped: false, quantity: 1, purchaseId },
          ...get().inventory,
        ],
      });
    } else {
      set({
        inventory: [
          { instanceId: uid("o"), itemId, acquiredAt: Date.now(), equipped: false, purchaseId },
          ...get().inventory,
        ],
      });
    }
  }

  return {
    wallet: INITIAL_WALLET,
    transactions: INITIAL_TRANSACTIONS,
    inventory: INITIAL_INVENTORY,
    purchases: INITIAL_PURCHASES,
    logs: INITIAL_LOGS,
    lastRewardClaim: null,
    disabledItems: [],
    isAdmin: false,

    isItemActive: (itemId) =>
      !get().disabledItems.includes(itemId) &&
      (getItem(itemId)?.active ?? false),

    ownedQuantity: (itemId) =>
      get()
        .inventory.filter((o) => o.itemId === itemId)
        .reduce((sum, o) => sum + (o.quantity ?? 1), 0),

    // --- Purchase --------------------------------------------------------
    purchase: (item) => {
      if (!get().isItemActive(item.id)) {
        return { ok: false, message: "Bu ürün şu anda satışta değil." };
      }
      const price = effectivePrice(item);
      if (get().wallet.balance < price) {
        return { ok: false, message: "Yetersiz bakiye." };
      }
      const purchase: Purchase = {
        id: uid("pur"),
        itemId: item.id,
        itemName: item.name,
        category: item.category,
        price,
        status: "completed",
        createdAt: Date.now(),
      };
      record("purchase", -price, item.name, { refId: purchase.id });
      set({ purchases: [purchase, ...get().purchases] });
      addToInventory(item.id, purchase.id);
      log("info", "user", "PURCHASE", `${item.name} satın alındı (-${price})`);
      return { ok: true, message: `${item.name} satın alındı!` };
    },

    // --- Transfer --------------------------------------------------------
    transfer: (toUser, amount) => {
      const user = toUser.trim();
      if (!user) return { ok: false, message: "Alıcı kullanıcı adı gir." };
      if (!Number.isFinite(amount) || amount <= 0) {
        return { ok: false, message: "Geçerli bir miktar gir." };
      }
      const fee = Math.ceil((amount * TRANSFER_FEE_PCT) / 100);
      const total = amount + fee;
      if (get().wallet.balance < total) {
        return { ok: false, message: `Yetersiz bakiye (komisyon dahil ${total}).` };
      }
      record("transfer_out", -total, `${user} → transfer (komisyon ${fee})`, {
        counterparty: user,
      });
      log("info", "user", "TRANSFER_OUT", `${user} adresine ${amount} coin (komisyon ${fee})`);
      return { ok: true, message: `${user} kullanıcısına ${amount} coin gönderildi.` };
    },

    // --- Daily reward ----------------------------------------------------
    claimDailyReward: () => {
      const last = get().lastRewardClaim;
      const now = Date.now();
      if (last && now - last < REWARD_COOLDOWN_MS) {
        const remaining = REWARD_COOLDOWN_MS - (now - last);
        const h = Math.ceil(remaining / (60 * 60 * 1000));
        return { ok: false, message: `Ödül ${h} saat sonra tekrar alınabilir.` };
      }
      set({ lastRewardClaim: now });
      record("reward", DAILY_REWARD, "Günlük giriş ödülü");
      log("success", "user", "REWARD_CLAIM", `Günlük ödül +${DAILY_REWARD} coin`);
      return { ok: true, message: `+${DAILY_REWARD} coin kazandın!` };
    },

    // --- Refund ----------------------------------------------------------
    refund: (purchaseId) => {
      const purchase = get().purchases.find((p) => p.id === purchaseId);
      if (!purchase) return { ok: false, message: "Satın alma bulunamadı." };
      if (purchase.status === "refunded") {
        return { ok: false, message: "Bu satın alma zaten iade edilmiş." };
      }
      const refundAmount = Math.round(purchase.price * (1 - REFUND_FEE_PCT / 100));
      set({
        purchases: get().purchases.map((p) =>
          p.id === purchaseId
            ? { ...p, status: "refunded", refundedAt: Date.now() }
            : p,
        ),
        inventory: get().inventory.filter((o) => o.purchaseId !== purchaseId),
      });
      record("refund", refundAmount, `${purchase.itemName} iadesi (%${REFUND_FEE_PCT} kesinti)`, {
        refId: purchaseId,
      });
      log("admin", get().isAdmin ? "admin" : "user", "REFUND", `${purchase.itemName} iade edildi (+${refundAmount})`);
      return { ok: true, message: `İade tamamlandı: +${refundAmount} coin.` };
    },

    // --- Equip -----------------------------------------------------------
    equip: (instanceId) => {
      const target = get().inventory.find((o) => o.instanceId === instanceId);
      if (!target) return;
      const cat = getItem(target.itemId)?.category;
      set({
        inventory: get().inventory.map((o) => {
          if (o.instanceId === instanceId) return { ...o, equipped: !o.equipped };
          if (getItem(o.itemId)?.category === cat && !target.equipped) {
            return { ...o, equipped: false };
          }
          return o;
        }),
      });
    },

    // --- Open loot box ---------------------------------------------------
    openCase: (caseInstanceId) => {
      const inv = get().inventory;
      const caseInst = inv.find((o) => o.instanceId === caseInstanceId);
      if (!caseInst) return { ok: false, message: "Kasa bulunamadı." };
      const caseItem = getItem(caseInst.itemId);
      if (!caseItem?.lootPoolId) return { ok: false, message: "Geçersiz kasa." };

      const key = inv.find(
        (o) => getItem(o.itemId)?.category === "case_key" && (o.quantity ?? 0) > 0,
      );
      if (caseItem.requiresKey && !key) {
        return { ok: false, message: "Bu kasayı açmak için anahtar gerekli." };
      }

      const pool = (LOOT_POOLS[caseItem.lootPoolId] ?? [])
        .map((id) => getItem(id))
        .filter((i): i is StoreItem => !!i);
      if (pool.length === 0) return { ok: false, message: "Havuz boş." };

      const totalWeight = pool.reduce((s, i) => s + RARITY_META[i.rarity].weight, 0);
      let roll = Math.random() * totalWeight;
      let won = pool[pool.length - 1];
      for (const i of pool) {
        roll -= RARITY_META[i.rarity].weight;
        if (roll <= 0) {
          won = i;
          break;
        }
      }

      // consume case (and key)
      const decrement = (o: OwnedItem) => ({ ...o, quantity: (o.quantity ?? 1) - 1 });
      set({
        inventory: inv
          .map((o) => {
            if (o.instanceId === caseInstanceId) return decrement(o);
            if (caseItem.requiresKey && key && o.instanceId === key.instanceId) {
              return decrement(o);
            }
            return o;
          })
          .filter((o) => (o.quantity === undefined ? true : o.quantity > 0)),
      });
      addToInventory(won.id);
      record("reward", 0, `${caseItem.name} açıldı → ${won.name}`);
      log("success", "user", "CASE_OPEN", `${caseItem.name} → ${won.name} (${RARITY_META[won.rarity].label})`);
      return { ok: true, message: `${won.name} kazandın!`, wonItemId: won.id };
    },

    // --- Admin -----------------------------------------------------------
    adminGrant: (amount, reason) => {
      if (amount <= 0) return { ok: false, message: "Geçerli miktar gir." };
      record("admin_grant", amount, reason || "Admin coin yükleme");
      log("admin", "admin", "ADMIN_GRANT", `+${amount} coin — ${reason || "sebep yok"}`);
      return { ok: true, message: `+${amount} coin yüklendi.` };
    },
    adminRevoke: (amount, reason) => {
      if (amount <= 0) return { ok: false, message: "Geçerli miktar gir." };
      record("admin_revoke", -Math.min(amount, get().wallet.balance), reason || "Admin kesinti");
      log("admin", "admin", "ADMIN_REVOKE", `-${amount} coin — ${reason || "sebep yok"}`);
      return { ok: true, message: `${amount} coin kesildi.` };
    },
    // --- Generic spend / earn (cross-feature) ---------------------------
    spend: (amount, description) => {
      if (amount <= 0) return { ok: false, message: "Geçersiz miktar." };
      if (get().wallet.balance < amount) {
        return { ok: false, message: "Yetersiz bakiye." };
      }
      record("purchase", -amount, description);
      log("info", "user", "SPEND", `${description} (-${amount})`);
      return { ok: true, message: "İşlem tamamlandı." };
    },
    earn: (amount, description) => {
      if (amount <= 0) return { ok: false, message: "Geçersiz miktar." };
      record("reward", amount, description);
      log("success", "user", "EARN", `${description} (+${amount})`);
      return { ok: true, message: `+${amount} coin kazandın!` };
    },

    adminToggleItem: (itemId) => {
      const disabled = get().disabledItems;
      const isDisabled = disabled.includes(itemId);
      set({
        disabledItems: isDisabled
          ? disabled.filter((id) => id !== itemId)
          : [...disabled, itemId],
      });
      log("admin", "admin", "ITEM_TOGGLE", `${getItem(itemId)?.name ?? itemId} ${isDisabled ? "aktif" : "pasif"} edildi`);
    },
    toggleAdmin: () => set({ isAdmin: !get().isAdmin }),
  };
});

export const CATALOG_ITEMS = CATALOG;
