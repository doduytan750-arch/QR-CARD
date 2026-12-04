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
