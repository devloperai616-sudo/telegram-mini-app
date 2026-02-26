# Telegram Mini App Starter

این مخزن حالا هم **فرانت‌اند Mini App** و هم یک **بک‌اند سبک Node.js** دارد.

## امکانات فعلی

- اتصال به Telegram WebApp SDK
- نمایش اطلاعات کاربر (در صورت اجرا داخل تلگرام)
- نمونه تعامل با `MainButton`
- ارسال داده با `sendData` بعد از کلیک روی Main Button
- API ساده برای سلامت سرویس و دریافت event

## API بک‌اند

- `GET /api/health` → وضعیت سرویس
- `POST /api/events` → دریافت payload نمونه

## اجرا

```bash
npm start
```

سپس آدرس زیر را باز کنید:

- `http://localhost:8080`

> برای تست کامل SDK، URL باید داخل BotFather برای Mini App تنظیم شود و از داخل تلگرام باز شود.
