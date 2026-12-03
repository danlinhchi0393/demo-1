# Test cases — login

- Nguồn: `requirements/login.md`
- Sinh bởi: test-case-designer

## Danh sách test case

### TC-HWL-001 — Hiển thị ô Username khi mở trang đăng nhập với phiên trống
- REQ: REQ-HWL-001
- Priority: P3
- Type: regression
- Technique: Use case / scenario
- Precondition: - [SESSION] Phiên trình duyệt trống.
  - [ENV] Chức năng đăng nhập QA đã bật.
- Data: Không có
- Steps:
  1. Mở `/test-login`.
- Expected: Ô có nhãn "Username" hiển thị.

### TC-HWL-002 — Chuyển đến thư viện khi đăng nhập bằng tài khoản QA đã cấp
- REQ: REQ-HWL-002
- Priority: P1
- Type: smoke
- Technique: State transition
- Precondition: - [SESSION] Phiên trình duyệt trống tại `/test-login`.
  - [STATE] Tài khoản QA tương ứng với thông tin đăng nhập đã được cấp.
- Data: username=QA_LOGIN_USERNAME; password=QA_LOGIN_PASSWORD
- Steps:
  1. Nhập `QA_LOGIN_USERNAME` vào ô "Username".
  2. Nhập `QA_LOGIN_PASSWORD` vào ô "Password".
  3. Nhấn nút "Đăng nhập".
- Expected: URL trình duyệt có cùng origin với trang `/test-login` và có đường dẫn `/library`.

### TC-HWL-003 — Hiển thị ô Password khi mở trang đăng nhập với phiên trống
- REQ: REQ-HWL-003
- Priority: P2
- Type: regression
- Technique: Use case / scenario
- Precondition: - [SESSION] Phiên trình duyệt trống.
  - [ENV] Chức năng đăng nhập QA đã bật.
- Data: Không có
- Steps:
  1. Mở `/test-login`.
- Expected: Ô có nhãn "Password" hiển thị.

## Ma trận truy vết

| REQ | Test cases |
|---|---|
| REQ-HWL-001 | TC-HWL-001 |
| REQ-HWL-002 | TC-HWL-002 |
| REQ-HWL-003 | TC-HWL-003 |
