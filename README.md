# Hưng Phát · Tân Đô e-card

Danh thiếp điện tử mobile-first, website tĩnh độc lập với hệ thống Tân Đô. Chỉ dùng số cá nhân 079 835 6565. Không QR, hotline hay thông tin Admin.

- Gọi điện, Zalo, lưu vCard, chia sẻ và chỉ đường.
- Android: endpoint install.apk tự chọn APK Customer production mới nhất. iOS: mở Customer PWA tại https://tando-web-4kk.pages.dev/. Không trỏ vào API hay App Store.
- Ảnh ngành hàng được sao chép từ ảnh minh họa Tân Đô hiện có; biểu trưng được cắt từ danh thiếp cung cấp.
- Không database, không SDK và không thư viện frontend.

## Kiểm tra
```sh
node --test tests/site.test.mjs
node --check public/app.js
node --check scripts/deploy.mjs
```

## Production
Cloudflare Workers Static Assets, tên `qr-card-tando`, nhánh `main`. Thư mục public chỉ chứa tài nguyên công khai. Không dùng preview. Chạy sau CI/review sạch:
```sh
node scripts/deploy.mjs
```
Biến môi trường: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` (Workers Scripts Write); không commit token. Có thể dùng Cloudflare Builds, production branch main, build command `node --test tests/site.test.mjs`, deploy command `node scripts/deploy.mjs`, tắt build nhánh khác. Tên miền dự kiến https://qr-card-tando.tando-release-vn.workers.dev/.

## Play Console – public privacy resources

The customer app's policy and manual account/data deletion request page live on the existing production e-card host at /privacy and /delete-account (HTML aliases /privacy.html and /delete-account.html). No API, database, key, PWA or APK changes. Confirm the published Tân Đô Zalo/phone is monitored for these requests and the policy reflects actual retention practices before submission. An operator must verify account ownership, process real deletion across Neon/Auth, Turso business data, push registrations, cached/backup copies and legitimate retained records, and notify the user. Freezing or deleting only one identity is not sufficient. No automated deletion endpoint is implemented here. The customer Android app must also expose the policy and a discoverable deletion-request path before Play review; that belongs to the tando app repository. Verify both public HTTPS URLs after production deployment. Do not declare the whole Play policy compliant solely because the pages exist.
