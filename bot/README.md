# CS2 Apex Arena — Discord Bot

Discord botu: oyuncuların coin bakiyesini sorgular ve yetkililerin hesaplara
bakiye yüklemesini sağlar. Yüklemeler backend'in `/economy/topup` ucuna
`x-bot-key` ile gider ve idempotenttir (çift yükleme olmaz).

## Komutlar

| Komut | Yetki | Açıklama |
|-------|-------|----------|
| `/bakiye [kullanıcı]` | herkes (başkası için yetkili) | Coin bakiyesini gösterir |
| `/bakiye-ekle kullanıcı miktar` | yetkili | Kullanıcıya coin yükler |

> Kullanıcının önce siteden **Discord ile giriş** yapıp hesabını bağlaması gerekir;
> aksi halde bot "hesap bağlı değil" uyarısı verir.

## Kurulum

1. https://discord.com/developers/applications → yeni uygulama → **Bot** sekmesinden token al.
2. `.env.example` dosyasını `.env` olarak kopyala ve doldur. `BOT_API_KEY`, backend'deki
   `BOT_API_KEY` ile **birebir aynı** olmalı.
3. Bağımlılıkları kur ve komutları kaydet:

```bash
npm install
npm run deploy-commands   # slash komutlarını Discord'a kaydeder (bir kez / değişince)
npm run dev               # geliştirme (otomatik yeniden başlatma)
# veya
npm run build && npm start
```

## Botu sunucuya ekleme

OAuth2 → URL Generator → scopes: `bot`, `applications.commands`;
bot permissions: `Send Messages`, `Use Slash Commands`. Oluşan URL ile davet et.
