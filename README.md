# PulseNova

اپلیکیشن فارسی پایش سلامت با React 19 و Vite، به‌همراه لایه آماده OAuth برای WHOOP، Fitbit و Garmin.

## اجرای رابط کاربری

```bash
npm install
npm run dev
```

## اجرای سرور اتصال‌ها

1. فایل `.env.example` را با نام `.env` کپی کنید.
2. Client ID و Client Secret سرویس‌ها را وارد کنید.
3. سرور را اجرا کنید:

```bash
npm run server
```

رابط کاربری به‌طور پیش‌فرض روی `http://localhost:5173` و سرور اتصال روی `http://localhost:8787` اجرا می‌شود. Callbackهایی که باید در پنل توسعه‌دهنده ثبت شوند:

- `http://localhost:8787/api/oauth/whoop/callback`
- `http://localhost:8787/api/oauth/fitbit/callback`
- `http://localhost:8787/api/oauth/garmin/callback`

## نکات اتصال واقعی

- Secret و refresh token هرگز نباید در کد React یا localStorage ذخیره شوند. سرور نمونه آن‌ها را فقط در حافظه نگه می‌دارد.
- برای Production، Map حافظه‌ای داخل `server/index.js` را با دیتابیس رمزنگاری‌شده یا Secret Vault جایگزین کنید و HTTPS اجباری باشد.
- WHOOP برای دریافت refresh token به scope برابر `offline` نیاز دارد.
- Fitbit از OAuth 2.0 استفاده می‌کند و Client Secret فقط در سرور باقی می‌ماند.
- Garmin Health API پس از پذیرش در Garmin Connect Developer Program، endpointها و دسترسی محیط ارزیابی را ارائه می‌کند؛ مقادیر دریافت‌شده را در `.env` وارد کنید.
- حالت Demo فقط برای تست رابط کاربری است و داده پزشکی واقعی محسوب نمی‌شود.

## بررسی کیفیت

```bash
npm run lint
npm run build
```

هر دو دستور باید بدون خطا تمام شوند.

## ساختار مهم

- `src/services/integrations.js`: رابط یکپارچه اتصال، قطع اتصال و Sync
- `server/index.js`: OAuth callback، token exchange، refresh و proxy امن
- `src/app/routes.jsx`: فهرست صفحات برنامه
- `.env.example`: متغیرهای لازم اتصال سرویس‌ها

## حریم خصوصی

PulseNova فعلاً یک MVP آموزشی است. پیش از استفاده عمومی از داده‌های سلامت، سیاست حریم خصوصی، حذف حساب و داده، رضایت کاربر، ثبت رخداد امنیتی، رمزنگاری پایگاه داده و الزامات قانونی محل فعالیت باید تکمیل شوند.
