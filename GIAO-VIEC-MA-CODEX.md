# Việc mã cho Codex (01/01/2027)
Gemini vẽ hình, Codex viết phần mã nhận hình, Claude dựng, thử và đẩy bản chơi. Lấy nhánh `handoff/bo-suoi-4huong-3112`, đẩy từng việc lên `art/dang-danh`. Không đụng `main`, `choi/`, `realm-luat/ghep-suoi.py`, luật gõ, sát thương. Không tạo tranh bằng mã.

## 1. Chiêu 4 hình liên tiếp
- Viết `realm-luat/quai-chieu/cat-chuoi.py`, theo mẫu `cat-dang.py`. Đọc `quai-chieu/chuoi/cNN-MM.png` (1344x756, lưới 4 cột x 3 hàng, mỗi hàng một chiêu: tụ, bung, mạnh nhất, tan; nền #00FF00, riêng chiêu 16-20 nền #FF00FF). Số chiêu theo `quai-chieu/mau/chieu-20.png`.
- Tách nền không làm thủng lõi sáng, không còn viền xanh hoặc hồng. Bốn hình của một chiêu dùng chung tỉ lệ và điểm neo. Xuất `choi/kiem-phim-assets/chieu-chuoi.webp` và `quai-chieu/chuoi.json`.
- Sửa `quai-chieu/effects.js` và `quai-chieu/ghep.py`: chiêu có trong `chuoi.json` thì chạy 4 hình theo nhịp chiêu; chiêu chưa có thì giữ cách vẽ hiện tại. Thiếu tệp vẫn phải chạy bình thường.
- Các bảng `c*.png` đang có trên `art/dang-danh` là bản chưa đạt: xóa khỏi nhánh đó.

## 2. Dáng chạy cho đồ bậc thấp
- Mở rộng `realm-luat/don/cat-chay.py` như `don/cat.py`: đọc `don/bac/chay-<lop>-<bac>.png` (bậc 01, 06, 16, 28, 45), xuất `xoay-mon/r_<lop><bac>2d.webp`, thêm khóa vào `don/khung-chay.json`. Nền hồng: sage, archer; nền xanh: paladin, berserk, mage.
- Sửa `realm-luat/xoay/mon2d.js`: mặc bậc nào dùng dáng chạy bậc đó; thiếu hình thì giữ dáng đi cũ của bậc đó.

## 3. Vách nhà
- `khoiVe` đã chuyển vào `realm-luat/vung-ve/ve.js` (`9bd05bd`), sửa tiếp ở đó. Nhìn gần vách và lùm cây vẫn còn thành dải ngang. Làm vân gạch, ngói, cụm lá rõ hơn, không tăng số mặt quá 20%.

Mỗi việc: chạy `node --check` và `node realm-luat/quai-chieu/qa.cjs`, ghi kết quả vào cuối tệp này.

## Kết quả Codex
- Việc 1: đã thêm bộ cắt, dữ liệu và chạy 4 khung có dự phòng. Đã kiểm tra cú pháp JS/Python, qa.cjs và thử nền xanh/hồng, lõi trắng, điểm neo bằng dữ liệu thử. Chờ bảng Gemini để cắt và kiểm tra hình thật.
- Việc 2: đã mở rộng bộ cắt theo bậc 01/06/16/28/45 và chọn dáng theo bậc áo, giữ dáng cũ khi thiếu ảnh. Đã kiểm tra cú pháp, qa.cjs và thử cắt 12 khung trên bảng tham chiếu. Chờ bảng Gemini từng bậc.
- Việc 3: đã thay dải mặt bên bằng vân gạch, ngói và lá theo pixel, dùng chung một texture. Đo trên mẫu nhà 54.853 → 29.456 mặt, cây 5.346 → 3.874 mặt. Đã chạy node --check, qa.cjs và kiểm tra UV/shader bằng mô phỏng. Chưa kiểm tra hình ảnh trong game.

## Báo cáo triển khai cho Claude

- Đã cắt 12 bảng ĐẠT thành `realm-luat/xoay-mon/d_<lop><bac>2d.webp` và cập nhật `realm-luat/don/khung.json` tương ứng. Nguồn PNG đã chép đúng bản được soát từ nhánh chung.
- Bậc 28: paladin, berserk, mage, archer. Bậc 16: paladin, berserk, sage, archer. Bậc 06: paladin, berserk, sage. Bậc 01: archer.
- Không đưa các bảng SỬA vào lượt này. Bốn bảng bậc 01 còn thiếu trên nhánh chung.
- Kiểm tra atlas đủ 12 khung mỗi bảng, xem ảnh sau cắt. `node --check` cho effects.js và art.js đạt, `node realm-luat/quai-chieu/qa.cjs` đạt.
- Claude có thể dùng các atlas và khung trên nhánh art để ghép, rồi thử đổi trang bị và đánh trong game. Chưa chạy game trực tiếp. Không sửa main hay choi/.
