# CS2 Server Platform — Veritabanı Tasarım Raporu

> Production seviyesinde PostgreSQL veritabanı, Prisma 7 ile modellenmiştir.
> Bu rapor tüm tabloları, ilişkileri ve ER mantığını açıklar.

---

## 1. Genel Bakış

| Metrik | Değer |
|---|---|
| Veritabanı | PostgreSQL |
| ORM | Prisma 7.8 (driver adapter: `@prisma/adapter-pg`) |
| Tablo sayısı | **43** (39 istenen + 4 destek/join tablosu) |
| Enum sayısı | 33 |
| Foreign key | 59 |
| Index | 105 (+ 36 unique index) |
| Primary key | UUID (`@db.Uuid`, public API'de güvenli) |
| Para/sayaç alanları | `BigInt` / `Decimal` (float drift yok) |

**Tasarım prensipleri**

- Tüm PK'ler UUID — ID'leri dışarı açmak güvenli, tahmin edilemez.
- Tablo/kolon adları `snake_case` (`@@map` / `@map`), TypeScript tarafı `camelCase`.
- Her tabloda `createdAt` / `updatedAt`; `User`'da soft-delete için `deletedAt`.
- Her foreign key indexlenmiş; sık sorgulanan yollar için composite index.
- `onDelete` stratejisi ilişkiye göre seçildi:
  - **Cascade** → sahip olunan alt kayıtlar (ör. user silinince wallet, player, inventory).
  - **SetNull** → opsiyonel referanslar (ör. haber yazarı silinince `authorId = null`).
  - **Restrict** → katalog referansları (envanterdeki item, item silinerek bozulamaz).

---

## 2. Domain Haritası

Tablolar 8 mantıksal domaine ayrılır:

```
IDENTITY & ACCESS      users · roles · permissions · user_roles · role_permissions
LINKED ACCOUNTS        steam_accounts · discord_accounts
PLAYER & MATCHES       players · statistics · match_history · match_players · rounds
CLANS                  clans · clan_members
ECONOMY                coins · transactions · items · inventory · market · purchases
PROGRESSION            vip · achievements · player_achievements · battle_pass ·
                       battle_pass_levels · battle_pass_rewards · battle_pass_progress ·
                       missions · mission_progress · cases · case_rewards
COMMUNITY              news · comments · forum_categories · forum_topics ·
                       forum_posts · gallery · events
MODERATION & SYSTEM    notifications · reports · bans · server_status · ai_analysis
```

> **Destek tabloları (istenen 40 dışında, normalizasyon için eklendi):**
> `user_roles`, `role_permissions` (RBAC many-to-many), `match_players`
> (oyuncunun maça katılımı + maç-içi istatistik), `battle_pass_progress`
> (oyuncunun battle pass ilerlemesi).

---

## 3. ER Diyagramı (mantıksal)

```
                                  ┌──────────────┐
              ┌──────────────────►│    users     │◄───────────────────┐
              │                   └──────┬───────┘                     │
   1:n (join) │            1:1   ┌───────┼───────────┐ 1:1             │ 1:n
   ┌──────────┴──────┐          │       │           │                 │
   │   user_roles    │   steam_accounts  │   discord_accounts    notifications
   └────────┬────────┘          │       │           │
            │ n:1          1:1   │       │ 1:1
        ┌───▼────┐        ┌──────▼──┐ ┌──▼──────┐
        │ roles  │        │  coins  │ │ players │
        └───┬────┘        └────┬────┘ └────┬────┘
   n:m │ role_permissions      │ 1:n       │ 1:1 statistics
       ▼                  transactions     │ 1:n match_players ──► match_history ──► rounds
   ┌─────────────┐                         │ n:1 clans ◄── clan_members
   │ permissions │                         │ 1:n player_achievements ──► achievements
   └─────────────┘                         │ 1:n mission_progress ──► missions
                                           │ 1:n battle_pass_progress ──► battle_pass
                                           └ 1:n bans / ai_analysis / case_rewards(win)

   items ──┬─► inventory (n:1 user)         battle_pass ─► battle_pass_levels ─► battle_pass_rewards
           ├─► market    (seller/buyer→user) cases ─► case_rewards
           ├─► purchases                     news ─► comments
           └─► case_rewards                  forum_categories ─► forum_topics ─► forum_posts
```

---

## 4. Tablo İlişkileri (detaylı)

### 4.1 Identity & Access (RBAC)

| Tablo | İlişki | Hedef | Tip | onDelete |
|---|---|---|---|---|
| `users` | `roles` | `user_roles` | 1:n | Cascade |
| `users` | `steamAccount` | `steam_accounts` | 1:1 (ops.) | Cascade |
| `users` | `discordAccount` | `discord_accounts` | 1:1 (ops.) | Cascade |
| `users` | `player` | `players` | 1:1 (ops.) | Cascade |
| `users` | `wallet` | `coins` | 1:1 (ops.) | Cascade |
| `user_roles` | `user` / `role` | `users` / `roles` | n:1 / n:1 | Cascade |
| `role_permissions` | `role` / `permission` | `roles` / `permissions` | n:1 / n:1 | Cascade |

- **RBAC modeli:** `users` ⇄ `roles` (many-to-many, `user_roles`), `roles` ⇄ `permissions` (many-to-many, `role_permissions`).
- `permissions` tablosu `@@unique([resource, action])` ile tekilleştirilir (ör. `user`+`ban`).
- `roles.priority` yetki hiyerarşisini belirler (ADMIN=100 > MODERATOR=50 > VIP=20 > USER=10).

### 4.2 Linked Accounts

| Tablo | İlişki | Açıklama |
|---|---|---|
| `steam_accounts` | `user` 1:1 | `steamId64` unique; VAC/trade ban bayrakları. |
| `discord_accounts` | `user` 1:1 | `discordId` unique; OAuth token alanları. |

### 4.3 Player & Matches

| Tablo | İlişki | Hedef | Tip |
|---|---|---|---|
| `players` | `user` | `users` | 1:1 |
| `players` | `statistics` | `statistics` | 1:1 |
| `players` | `clan` | `clans` | n:1 (SetNull) |
| `players` | `matchParticipations` | `match_players` | 1:n |
| `match_history` | `rounds` | `rounds` | 1:n |
| `match_history` | `players` | `match_players` | 1:n |
| `match_history` | `server` | `server_status` | n:1 (SetNull) |
| `match_players` | `match` / `player` | birleşim | n:1 / n:1 |
| `rounds` | `mvpPlayer` | `players` | n:1 (SetNull) |

- **`match_players`** = maç ↔ oyuncu junction'ı + maç-içi istatistik (kills, mmrChange…). `@@unique([matchId, playerId])`.
- **`statistics`** = oyuncunun *kümülatif* istatistiği (1:1). Maç-bazlı veri `match_players`'da.
- `rounds` `@@unique([matchId, roundNumber])` ile her maçta tekil round numarası.

### 4.4 Clans

| Tablo | İlişki | Tip | Not |
|---|---|---|---|
| `clans` | `members` → `clan_members` | 1:n | Cascade |
| `clans` | `players` | 1:n | Oyuncunun aktif klanı (`players.clanId`). |
| `clan_members` | `clan` / `player` | n:1 / 1:1 | `playerId` unique → bir oyuncu tek üyelik. |

> Not: `clans.ownerId` → `users.id` mantıksal sahip referansıdır (uygulama düzeyinde yönetilir).

### 4.5 Economy

| Tablo | İlişki | Tip | onDelete |
|---|---|---|---|
| `coins` | `user` 1:1, `transactions` 1:n | — | Cascade |
| `transactions` | `wallet` / `user` | n:1 | Cascade |
| `items` | `inventory` / `market` / `purchases` / `case_rewards` | 1:n | Restrict (envanter/market) |
| `inventory` | `user` / `item` | n:1 | user=Cascade, item=Restrict |
| `inventory` | `marketListing` | 1:1 (ops.) | — |
| `market` | `seller` / `buyer` / `item` / `inventory` | n:1 | seller=Cascade, buyer/inventory=SetNull |
| `purchases` | `user` / `item` | n:1 | user=Cascade, item=SetNull |

- **Çift kayıtlı muhasebe:** her `transactions` satırı `balanceBefore`/`balanceAfter` tutar; `amount` işaretli (pozitif=credit, negatif=debit).
- `referenceType` + `referenceId` (`@@index`) ile transaction'ı kaynağa (purchase/market/reward) bağlar — polymorphic referans.
- `coins.lockedBalance` market listelemelerinde escrow için ayrılan bakiyedir.

### 4.6 Progression

| Tablo | İlişki | Tip |
|---|---|---|
| `vip` | `user` | 1:1 |
| `achievements` | `player_achievements` | 1:n |
| `player_achievements` | `player` / `achievement` | n:1 / n:1 (`@@unique`) |
| `battle_pass` | `battle_pass_levels` / `battle_pass_progress` | 1:n |
| `battle_pass_levels` | `battle_pass_rewards` | 1:n |
| `battle_pass_progress` | `player` / `battlePass` | n:1 (`@@unique([battlePassId, playerId])`) |
| `missions` | `mission_progress` | 1:n |
| `mission_progress` | `mission` / `player` | n:1 (`@@unique`) |
| `cases` | `case_rewards` | 1:n |
| `case_rewards` | `item` / `wonByPlayer` | n:1 (SetNull) |

- **`case_rewards` çift amaçlı:** `isWinRecord=false` satırlar **drop-table** (olasılık ağırlığı `dropChance`); `isWinRecord=true` satırlar gerçek **açılış kayıtları** (`wonByPlayerId`, `wonAt`).
- `player_achievements` / `mission_progress` `ProgressStatus` enum'u ile durum (NOT_STARTED → CLAIMED) takip eder.
- `battle_pass_progress.claimedLevels` = `Int[]` (talep edilmiş seviyeler).

### 4.7 Community

| Tablo | İlişki | Tip | Not |
|---|---|---|---|
| `news` | `author` / `comments` | n:1 / 1:n | author=SetNull |
| `comments` | `author` / `news` / `parent` | n:1 / n:1 / self | Polymorphic + threaded |
| `forum_categories` | self `parent`/`children`, `topics` | self 1:n | Ağaç yapısı |
| `forum_topics` | `category` / `author` / `posts` | n:1 / 1:n | — |
| `forum_posts` | `topic` / `author` / `parent` | n:1 / self | Threaded |
| `gallery` | `uploader` | n:1 (SetNull) | — |
| `events` | `organizer` | n:1 (SetNull) | — |

- **`comments` polymorphic:** `targetType` (`CommentableType`) + `targetId` ile herhangi bir içeriğe bağlanır; `news` için ayrıca somut FK (`newsId`) ile referans bütünlüğü korunur.
- `forum_categories` ve `forum_posts` **self-referencing** (alt kategori / yanıt zinciri).

### 4.8 Moderation & System

| Tablo | İlişki | Tip |
|---|---|---|
| `notifications` | `user` | n:1 (Cascade) |
| `reports` | `reporter` / `reportedUser` | n:1 / n:1 (SetNull) |
| `bans` | `user` / `player` / `issuedBy` | n:1 |
| `server_status` | `matches` | 1:n |
| `ai_analysis` | `player` / `match` | n:1 (SetNull) |

- **`reports`** iki kullanıcı ilişkisi taşır: `Reporter` (şikayet eden) ve `ReportedUser` (şikayet edilen) — Prisma named relation ile ayrıştırıldı.
- **`bans`** hem `userId` hem `playerId` destekler (hesap veya oyuncu bazlı ban) + `BanIssuer` (yetkili).
- **`ai_analysis`** anti-cheat / maç analizi / toxicity tespiti; `result Json` yapısal bulgular, `confidence` skoru, `flagged` bayrağı.

---

## 5. Index Stratejisi

| Tür | Örnekler | Amaç |
|---|---|---|
| Unique | `users.email`, `players.nickname`, `items.slug`, `server_status(ip,port)` | Tekillik + hızlı lookup |
| FK index | tüm `*_id` kolonları | Join performansı + FK kontrolü |
| Composite | `market(status, price)`, `inventory(userId, isEquipped)`, `notifications(userId, isRead)`, `transactions(referenceType, referenceId)` | Sık filtre kombinasyonları |
| Sıralama | `players.rankPoints`, `statistics.kdRatio`, `news.publishedAt` | Liderlik tablosu / feed |

---

## 6. Dosya Yapısı

```
backend/
├─ prisma/
│  ├─ schema.prisma                 # 43 model, 33 enum, tüm FK + index
│  ├─ seed.ts                       # idempotent seed (upsert tabanlı)
│  ├─ DATABASE_REPORT.md            # bu rapor
│  └─ migrations/
│     ├─ migration_lock.toml        # provider = postgresql
│     └─ 20260613000000_init/
│        └─ migration.sql           # 43 CREATE TABLE + FK + index (offline üretildi)
├─ prisma.config.ts                 # Prisma 7 config (datasource + seed komutu)
├─ .env / .env.example              # DATABASE_URL, SHADOW_DATABASE_URL, JWT, OAuth…
└─ src/
   ├─ prisma/
   │  ├─ prisma.module.ts           # @Global PrismaModule
   │  └─ prisma.service.ts          # pg driver adapter + shutdown hooks
   ├─ entities/                     # Swagger/OpenAPI entity sınıfları (43 tablo)
   │  ├─ identity.entity.ts
   │  ├─ player.entity.ts
   │  ├─ clan.entity.ts
   │  ├─ economy.entity.ts
   │  ├─ progression.entity.ts
   │  ├─ community.entity.ts
   │  ├─ system.entity.ts
   │  └─ index.ts                   # barrel + enum re-export
   └─ main.ts                       # Swagger setup + BigInt serializer
```

---

## 7. Kurulum & Çalıştırma

```bash
cd backend

# 1) Bağımlılıklar (zaten kurulu): @prisma/client, @prisma/adapter-pg, pg
npm install

# 2) .env içindeki DATABASE_URL'i gerçek PostgreSQL'e göre düzenleyin

# 3) Prisma client üret
npm run prisma:generate

# 4) Migration uygula (geliştirme — shadow DB gerektirir)
npm run db:migrate            # prisma migrate dev
#    veya production:
npm run db:migrate:deploy     # prisma migrate deploy (hazır migration.sql'i uygular)

# 5) Seed
npm run db:seed               # prisma db seed

# 6) Uygulama + Swagger
npm run start:dev             # http://localhost:3000/docs
```

> **Not (Prisma 7):** Bağlantı URL'si artık `schema.prisma` içinde değil,
> `prisma.config.ts` (CLI) ve `PrismaService` (runtime, pg adapter) üzerinden
> yönetilir. `BigInt` alanları API yanıtlarında string olarak döner.

---

## 8. Seed İçeriği

`prisma db seed` çalıştırıldığında oluşturulan örnek veri:

- 10 permission, 4 rol (ADMIN/MODERATOR/VIP/USER) + role-permission eşlemeleri
- 3 kullanıcı (admin/moderator/player1) — her biri player + wallet + Steam/Discord
- Admin için DIAMOND VIP, 1 envanter item'ı, bir klan (`[CS2] Founders`)
- 5 item kataloğu (AK Redline, AWP Dragon Lore, Karambit Fade …)
- 5 achievement, 3 mission, Phoenix Case + drop-table, Battle Pass S1 (5 seviye)
- 3 sunucu, 1 örnek maç (3 round + katılımcılar), 1 haber, forum kategori/konu/post, 1 event, 1 bildirim

Seed **idempotent**'tir (upsert) — tekrar çalıştırmak güvenlidir.
```
