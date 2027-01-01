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

## Kết quả soát lô `afc396c` đến `2b11716` (01/01/2027): CHƯA ĐẠT, không ghép
- **20 chiêu:** 4 hình chỉ là một hình phóng to thu nhỏ rồi rải chấm. Lõi trắng bị thủng lộ nền. Chuỗi này chuyển sang **Gemini** vẽ, Codex không cần làm lại.
- **4 mặt Cung thủ:** nét thô, lệch mẫu `emo_mage_*`. Vẽ lại.

## Việc của Codex bây giờ
Dùng **công cụ tạo ảnh của ChatGPT** (như lúc làm 30 trang phục Pixel2027), không dựng hình bằng mã hay phóng hình cũ.
1. 4 mặt Cung thủ hurt, ko, lvup, win: cùng một cô gái trong `realm-luat/don/dang-archer.png`, cách vẽ và độ chi tiết như `emo_mage_*`.
2. Dáng chạy bậc 45 cho 5 lớp: lấy `realm-luat/don/chay-<lop>.png` làm khung dáng, thay trang phục theo `realm-luat/don/bac/dang-<lop>-45.png`. Giữ nguyên lưới 4x3, 1344x756, màu nền. Lưu `realm-luat/don/bac/chay-<lop>-45.png`. Xong thì làm bậc 28 rồi 16. Gemini sẽ làm bậc 06 và 01.
