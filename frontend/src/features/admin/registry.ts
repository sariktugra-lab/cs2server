import {
  Bell,
  Bot,
  Coins,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  type LucideIcon,
  Medal,
  MessagesSquare,
  Newspaper,
  ScrollText,
  Server,
  Settings,
  Shield,
  ShieldAlert,
  Swords,
  Target,
  Ticket,
  TrendingUp,
  UserCog,
  Users,
} from "lucide-react";
import type { PermissionKey } from "./rbac";

export type ModuleGroup = "Genel" | "Topluluk" | "Oyun" | "Operasyon" | "Sistem";

export interface ModuleSection {
  title: string;
  desc: string;
}

export interface AdminModule {
  id: string; // slug; dashboard is special (root)
  title: string;
  icon: LucideIcon;
  group: ModuleGroup;
  permission: PermissionKey;
  description: string;
  /** Sub-features rendered as action cards on the generic module screen. */
  sections?: ModuleSection[];
  /** Has a bespoke screen (otherwise generic ModuleScreen is used). */
  custom?: boolean;
}

export const GROUP_ORDER: ModuleGroup[] = ["Genel", "Topluluk", "Oyun", "Operasyon", "Sistem"];

/**
 * The single source of truth for admin modules. Add an entry here and it
 * automatically appears in the sidebar (role-permitting) and gets a route.
 */
export const MODULES: AdminModule[] = [
  { id: "dashboard", title: "Dashboard", icon: LayoutDashboard, group: "Genel", permission: "dashboard.view", description: "Platform genel bakış", custom: true },
  { id: "analytics", title: "Analytics", icon: LineChart, group: "Genel", permission: "analytics.view", description: "Derinlemesine analiz ve raporlar", custom: true },

  {
    id: "users", title: "Kullanıcı Yönetimi", icon: Users, group: "Topluluk", permission: "users.manage",
    description: "Kullanıcıları ara, yönet ve denetle", custom: true,
    sections: [
      { title: "Ban / Unban", desc: "Hesap yasaklama ve kaldırma" },
      { title: "Mute", desc: "Sohbet/forum susturma" },
      { title: "Coin & XP", desc: "Bakiye ve tecrübe düzenleme" },
      { title: "Battle Pass", desc: "Seviye düzenleme" },
      { title: "Achievement & VIP", desc: "Başarım ve VIP ver/al" },
      { title: "Geçmiş", desc: "Giriş, cihaz ve işlem geçmişi" },
    ],
  },
  {
    id: "players", title: "Oyuncu Yönetimi", icon: UserCog, group: "Topluluk", permission: "players.manage",
    description: "Oyuncu profili ve istatistik yönetimi",
    sections: [
      { title: "Oyuncu Profili", desc: "Profil ve kariyer geçmişi" },
      { title: "İstatistik Düzenleme", desc: "K/D, HS%, ELO düzenle" },
      { title: "Clan Değiştir", desc: "Klan atama / çıkarma" },
      { title: "Rozet Ver", desc: "Manuel rozet atama" },
      { title: "DNA Analizi", desc: "Oyun tarzı DNA görüntüle" },
      { title: "AI Raporları", desc: "Anti-cheat & davranış raporları" },
    ],
  },
  {
    id: "forum", title: "Forum Yönetimi", icon: MessagesSquare, group: "Topluluk", permission: "forum.manage",
    description: "Konu, yorum ve içerik moderasyonu",
    sections: [
      { title: "Konu Yönetimi", desc: "Konuları sabitle/kilitle/sil" },
      { title: "Yorum Yönetimi", desc: "Yorum moderasyonu" },
      { title: "Spam Yönetimi", desc: "Spam tespit ve temizlik" },
      { title: "AI Moderasyon", desc: "AI moderasyon sonuçları" },
      { title: "İçerik Onayı", desc: "Bekleyen içerik onayı" },
    ],
  },
  {
    id: "news", title: "Haber Yönetimi", icon: Newspaper, group: "Topluluk", permission: "news.manage",
    description: "Haber üretimi ve yayın planı",
    sections: [
      { title: "Haber Oluştur", desc: "Yeni haber editörü" },
      { title: "AI ile Üret", desc: "AI destekli haber üretimi" },
      { title: "Taslaklar", desc: "Taslak kaydet ve düzenle" },
      { title: "Yayın Planla", desc: "Zamanlanmış yayın" },
      { title: "SEO", desc: "Meta ve SEO düzenleme" },
    ],
  },
  {
    id: "academy", title: "Akademi Yönetimi", icon: GraduationCap, group: "Topluluk", permission: "academy.manage",
    description: "Ders, video ve rehber yönetimi",
    sections: [
      { title: "Ders Ekle", desc: "Yeni eğitim içeriği" },
      { title: "Video Yükle", desc: "Video içerik yönetimi" },
      { title: "Rehber Oluştur", desc: "Smoke/flash/aim rehberleri" },
      { title: "Kategori Yönet", desc: "Harita & kategori düzeni" },
      { title: "Eğitmen Yönetimi", desc: "Eğitmen rolleri" },
    ],
  },
  {
    id: "notifications", title: "Bildirim Merkezi", icon: Bell, group: "Topluluk", permission: "notifications.manage",
    description: "Push, duyuru ve entegrasyonlar",
    sections: [
      { title: "Push Bildirimi", desc: "Anlık push gönder" },
      { title: "Duyuru", desc: "Platform duyurusu" },
      { title: "Toplu Bildirim", desc: "Segment bazlı toplu gönderim" },
      { title: "Discord", desc: "Discord webhook entegrasyonu" },
      { title: "E-posta", desc: "E-posta bildirimleri" },
    ],
  },

  {
    id: "economy", title: "Ekonomi Yönetimi", icon: Coins, group: "Oyun", permission: "economy.manage",
    description: "Coin, market ve marketplace yönetimi",
    sections: [
      { title: "Coin Üretimi / Silme", desc: "Arz kontrolü" },
      { title: "Market Ürünleri", desc: "Ürün ekle/düzenle" },
      { title: "Fiyatlandırma", desc: "Fiyat ve indirim" },
      { title: "Kampanyalar", desc: "Promosyon ve indirim" },
      { title: "Marketplace", desc: "Kullanıcı işlemleri" },
      { title: "İşlem Logları", desc: "Tüm ekonomi logları" },
    ],
  },
  {
    id: "battlepass", title: "Battle Pass Yönetimi", icon: Ticket, group: "Oyun", permission: "battlepass.manage",
    description: "Sezon, level ve ödül yönetimi",
    sections: [
      { title: "Yeni Sezon", desc: "Sezon oluştur" },
      { title: "Level Düzenle", desc: "100 level yapılandırma" },
      { title: "Ödüller", desc: "Free/premium ödül düzeni" },
      { title: "XP Oranları", desc: "XP kazanç ayarları" },
      { title: "Premium İçerik", desc: "Premium hat içerikleri" },
      { title: "Görevler", desc: "Sezon görevleri" },
    ],
  },
  {
    id: "achievements", title: "Achievement Yönetimi", icon: Medal, group: "Oyun", permission: "achievements.manage",
    description: "Başarım ve rozet yönetimi",
    sections: [
      { title: "Yeni Başarı", desc: "Başarım oluştur" },
      { title: "Rozet Yükle", desc: "Görsel rozet yükleme" },
      { title: "Gizli Başarı", desc: "Hidden/secret tanımlama" },
      { title: "XP Ödülleri", desc: "Başarım XP ayarları" },
      { title: "Coin Ödülleri", desc: "Başarım coin ayarları" },
    ],
  },
  {
    id: "missions", title: "Görev Yönetimi", icon: Target, group: "Oyun", permission: "missions.manage",
    description: "Günlük, haftalık ve özel görevler",
    sections: [
      { title: "Günlük Görev", desc: "Günlük görev havuzu" },
      { title: "Haftalık Görev", desc: "Haftalık görevler" },
      { title: "Aylık Görev", desc: "Aylık hedefler" },
      { title: "Özel Görev", desc: "Etkinlik görevleri" },
      { title: "Topluluk Görevi", desc: "Global hedefler" },
      { title: "Clan Görevi", desc: "Klan görevleri" },
    ],
  },
  {
    id: "tournaments", title: "Turnuva Yönetimi", icon: Swords, group: "Oyun", permission: "tournaments.manage",
    description: "Turnuva, bracket ve ödül yönetimi",
    sections: [
      { title: "Turnuva Oluştur", desc: "Yeni turnuva" },
      { title: "Bracket Yönet", desc: "Eşleşme ağacı" },
      { title: "Takımlar", desc: "Takım yönetimi" },
      { title: "Ödüller", desc: "Ödül havuzu" },
      { title: "Hakem Atama", desc: "Hakem görevlendirme" },
      { title: "Sonuç Girme", desc: "Maç sonuçları" },
    ],
  },

  {
    id: "moderation", title: "Canlı Moderasyon", icon: ShieldAlert, group: "Operasyon", permission: "moderation.manage",
    description: "Gerçek zamanlı moderasyon merkezi", custom: true,
  },
  {
    id: "ai", title: "AI Kontrol Merkezi", icon: Bot, group: "Operasyon", permission: "ai.manage",
    description: "AI modelleri, prompt ve kullanım", custom: true,
  },
  {
    id: "servers", title: "Canlı Sunucu Merkezi", icon: Server, group: "Operasyon", permission: "servers.view",
    description: "Gerçek zamanlı sunucu telemetrisi",
    sections: [
      { title: "Oyuncular & Harita", desc: "Anlık sunucu durumu" },
      { title: "Ping / FPS / Tickrate", desc: "Performans metrikleri" },
      { title: "CPU / RAM / Uptime", desc: "Donanım sağlığı" },
      { title: "Kill Feed", desc: "Canlı kill akışı" },
      { title: "Round Geçmişi", desc: "Maç ve round kayıtları" },
    ],
  },
  {
    id: "support", title: "Destek Merkezi", icon: MessagesSquare, group: "Operasyon", permission: "support.manage",
    description: "Destek talepleri yönetimi",
    sections: [
      { title: "Açık Talepler", desc: "Bekleyen destek talepleri" },
      { title: "Atanmış Talepler", desc: "Sana atanan talepler" },
      { title: "Kapatılan Talepler", desc: "Çözülmüş talepler" },
      { title: "Hızlı Yanıtlar", desc: "Şablon yanıtlar" },
    ],
  },
  {
    id: "files", title: "Dosya Yönetimi", icon: FolderOpen, group: "Operasyon", permission: "files.manage",
    description: "Medya kütüphanesi ve optimizasyon",
    sections: [
      { title: "Medya Kütüphanesi", desc: "Tüm medya varlıkları" },
      { title: "Banner & Avatar", desc: "Görsel yönetimi" },
      { title: "Video & Galeri", desc: "Video ve galeri" },
      { title: "Optimizasyon", desc: "Sıkıştırma ve CDN" },
    ],
  },
  { id: "logs", title: "Log Merkezi", icon: ScrollText, group: "Operasyon", permission: "logs.view", description: "Tüm sistem ve işlem logları", custom: true },

  {
    id: "settings", title: "Sistem Ayarları", icon: Settings, group: "Sistem", permission: "settings.manage",
    description: "Site, güvenlik ve entegrasyon ayarları",
    sections: [
      { title: "Site Ayarları", desc: "Logo, tema, SEO" },
      { title: "Sosyal Medya", desc: "Sosyal hesap bağlantıları" },
      { title: "API Anahtarları", desc: "Steam, Discord, SMTP" },
      { title: "Bakım Modu", desc: "Platform bakım kontrolü" },
      { title: "Güvenlik", desc: "2FA, oturum, IP politikaları" },
      { title: "Discord Bot", desc: "Bot yapılandırması" },
    ],
  },
];

export const getModule = (id: string): AdminModule | undefined =>
  MODULES.find((m) => m.id === id);

export const TrendIcon = TrendingUp;
export const FileIcon = FileText;
export const ShieldIcon = Shield;
