# PulseNova

داشبورد فارسی و موبایل‌محور برای نمایش ساده اطلاعات WHOOP شامل Recovery، Sleep، Strain، HRV، ضربان قلب و فعالیت‌های ورزشی.

نسخه عمومی: [pulsenova-farshad.feriipass.chatgpt.site](https://pulsenova-farshad.feriipass.chatgpt.site)

## اجرا

نیازمندی: Node.js `22.13.0` یا جدیدتر.

```bash
npm install
cp .env.example .env.local
npm run dev
```

سپس `http://localhost:3000` را باز کنید.

## اتصال WHOOP

در پنل توسعه‌دهندگان WHOOP یک OAuth App بسازید و برای اجرای محلی این callback را ثبت کنید:

```text
http://localhost:3000/api/whoop/callback
```

برای سایت عمومی callback زیر را ثبت کنید:

```text
https://pulsenova-farshad.feriipass.chatgpt.site/api/whoop/callback
```

مقادیر زیر را در محیط اجرا قرار دهید:

```text
WHOOP_CLIENT_ID
WHOOP_CLIENT_SECRET
WHOOP_REDIRECT_URI
WHOOP_TOKEN_ENCRYPTION_KEY
```

کلید رمزگذاری باید ۳۲ بایت و base64 باشد:

```bash
openssl rand -base64 32
```

هیچ فایل `.env` یا کلید محرمانه‌ای را commit نکنید.

## امنیت و داده

- OAuth Authorization Code همراه با `state` کوتاه‌عمر
- کوکی نشست `HttpOnly`، `Secure` و `SameSite=Lax`
- رمزگذاری AES-256-GCM برای access token و refresh token
- تازه‌سازی خودکار access token
- حذف توکن‌ها و لغو دسترسی از صفحه اتصال دستگاه
- ذخیره‌سازی پایدار با Cloudflare D1 و Drizzle
- نمایش `—` برای قدم‌های واقعی WHOOP؛ API عمومی WHOOP قدم روزانه ارائه نمی‌کند

## کنترل کیفیت

```bash
npm run lint
npx tsc --noEmit
npm test
```

## ساختار مهم

- `app/api/whoop/`: مسیرهای OAuth، وضعیت، داده و قطع اتصال
- `lib/whoop.ts`: منطق امن WHOOP و تبدیل داده داشبورد
- `db/schema.ts`: جدول‌های اتصال و stateهای OAuth
- `src/`: رابط فارسی PulseNova
