# Cờ Gánh — Game vỏ hến

Trò chơi dân gian Cờ Gánh (Quảng Nam — Đà Nẵng), quân cờ là vỏ hến, 2 mặt sấp / ngửa.

## Chơi thế nào

Mở `index.html` bằng trình duyệt là chơi được ngay, không cần cài đặt, không cần server.

- **Chơi với máy:** bot 3 mức Dễ / Vừa / Khó, có hoàn tác, đầu hàng
- **Hai người cùng máy:** thay phiên nhau đi, có hoàn tác
- **Phòng online (xem trước, chưa phát hành, chỉ ở bản 2D):** sảnh nhiều bàn, bàn có mật khẩu, người xem, chat, Sẵn sàng / Xin hòa / Đầu hàng. Các bàn và người chơi là dữ liệu mẫu, đối thủ thực chất là máy; chơi online thật cần thêm server
- Mỗi lượt 60 giây, có **Tạm dừng** (tự dừng khi chuyển sang tab khác)
- Nút **2D / 3D** trên thanh đầu trang để chuyển giao diện, giữ chế độ đang chơi (ván đang đánh không mang sang, bên kia bắt đầu ván mới)

| File | Vai trò |
|---|---|
| `index.html` | Bản 2D (SVG): trang chủ, chơi với máy, hai người cùng máy, phòng online (xem trước) |
| `3d.html` | Bản 3D (Three.js): xoay/phóng to bàn, vỏ hến 3D lật thật. Lần đầu cần mạng để tải Three.js từ CDN |
| `game-core.js` | Luật chơi + máy, hai bản dùng chung — sửa luật chỉ sửa ở đây |

## Luật

- Bàn 25 điểm (lưới 4×4, có đường ngang, dọc, chéo). Mỗi người 8 quân, tổng 16 quân.
- Đi 1 quân tới điểm trống kề bên theo đường kẻ.
- **Gánh:** đi quân mình chen vào giữa 2 quân đối phương thẳng hàng thì lật cả 2 thành quân mình.
- **Chẹt / vây:** vây kín 1 quân (hoặc 1 nhóm quân liền nhau) của đối phương khiến cả nhóm không còn đường đi thì lật cả nhóm.
- Thắng khi đối phương không còn quân nào, hoặc tới lượt đối phương mà họ không còn nước đi.
