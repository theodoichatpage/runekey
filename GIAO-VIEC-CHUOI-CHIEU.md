# Giao Codex: chuỗi hình 20 chiêu (01/01/2027)

Chia việc để không trùng: **Gemini** vẽ quái (dáng đi, lấy đà, ra đòn) và dáng chạy của nhân vật. **Codex** vẽ chuỗi chiêu dưới đây và soát bảng. **Claude** cắt, ghép, thử.

## Việc 1: 20 chiêu, mỗi chiêu 4 hình liên tiếp
- Mẫu: `realm-luat/quai-chieu/mau/chieu-20.png` (20 ô có số). Giữ đúng kiểu vẽ, màu của từng chiêu.
- 4 hình: bắt đầu, dâng lên, mạnh nhất, tan dần. Chiêu không có người, không có động vật, không chữ.
- Mỗi bảng 1344x756, 4 cột x 3 hàng, mỗi hàng một chiêu; mỗi hình nằm gọn trong ô 336x252, cùng tâm, không chạm mép.
- Nền phẳng #00FF00; chiêu có màu xanh lá (16 đến 20) dùng nền #FF00FF. Pixel art, sáng vừa phải.
- Lưu: `realm-luat/quai-chieu/chuoi/c01-03.png`, `c04-06.png`, ... `c19-20.png`.

## Việc 2: 4 tranh cảm xúc Cung thủ
Vẽ lại hurt, ko, lvup, win theo chất lượng `emo_mage_*` trong `choi/kiem-phim-assets/`, nhân vật theo bảng `realm-luat/don/dang-archer.png`. Lưu `realm-luat/xoay/cung-moi/`.

## Việc 3: soát bảng mới
25 bảng dáng đánh ở `realm-luat/don/bac/` và 5 bảng quái ở `realm-luat/quai-chieu/dang/`. Dấu lấp lánh góc phải dưới đã được bộ cắt tự gỡ, không tính là lỗi. Ghi kết quả vào `SOAT-DANG-DANH.md`.

Đẩy từng bảng lên `art/dang-danh` ngay khi xong, không chờ đủ, không cần hỏi lại. Không sửa `choi/`, `main` hay mã trong `realm-luat/*.py`.
