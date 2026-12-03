# Demo đăng nhập Heyword

**Màn hình:** /test-login. **Phạm vi demo:** ba hành vi sau, mỗi hành vi một test case độc lập. Các biến thể lỗi, dữ liệu biên và quyền nằm ngoài phạm vi.

## AC-01 Hiển thị trường Username

Khi người dùng chưa đăng nhập mở /test-login ở môi trường đã bật chức năng, ô có nhãn "Username" phải hiển thị. Case này chỉ mở màn hình và quan sát, không gửi form.

## AC-02 Đăng nhập thành công

Bắt đầu từ phiên trống ở /test-login. Nhập tài khoản QA thực đã cấp vào ô "Username" và "Password" bằng các tham chiếu QA\_LOGIN\_USERNAME và QA\_LOGIN\_PASSWORD. Bấm nút "Đăng nhập". URL trên cùng website phải chuyển đến /library.

## AC-03 Hiển thị trường Password

Khi người dùng chưa đăng nhập mở `/test-login` trên môi trường đã bật

chức năng đăng nhập, ô có nhãn `Password` phải hiển thị.
