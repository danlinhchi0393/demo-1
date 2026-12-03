# Chạy chidemo

Dùng Node.js 22 trở lên. Trong thư mục `chidemo`, cài dependency và Chromium:

```powershell
npm ci
npx playwright install chromium
```

Mở hai terminal trong thư mục `chidemo`:

1. Chạy `npm run demo` để mở website mô phỏng tại `http://127.0.0.1:4327/test-login`.
2. Chạy `npm run qa` và mở `http://127.0.0.1:4173`, hoặc cổng được in trong terminal.

Trong tab **Test case & duyệt**, chọn tính năng `login`, chấp nhận các case mẫu rồi bấm **Duyệt**. Workspace đi kèm ba spec. Tab **Chạy test & báo cáo** có dữ liệu demo đã cấu hình cho localhost. Bấm **Chạy tất cả** để tạo báo cáo đầu tiên.

Dùng [đặc tả mẫu](docs/demo-test-login.md) trong tab **Yêu cầu & tài liệu** nếu muốn thử luồng agent. Bước phân tích và sinh script mới cần Codex CLI đã đăng nhập.
