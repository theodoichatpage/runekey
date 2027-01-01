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

## Gửi Claude để chuyển Gemini — dáng theo bậc trang phục

Không cần 60 bộ cho 60 cấp. Game dùng 6 mốc hình 01, 06, 16, 28, 45, 60 cho 5 lớp. Giữ cùng tư thế và đổi trang phục, vũ khí theo mốc. Mỗi lớp có một bộ bậc 60 làm mẫu.

- **Tấn công:** bộ hiện có 12 khung, gồm 3 đòn × 4 khung lấy đà, vung, chạm, thu. Mã dùng lại các khung này cho nhiều chiêu. Đã cắt 12 bảng bậc thấp ĐẠT. Còn 13 bảng cần sửa hoặc bổ sung theo `SOAT-DANG-DANH.md`: cả 5 lớp bậc 45, sage 28, mage 16, mage và archer 06, paladin/berserk/mage/sage 01. Giữ thứ tự tư thế `don/dang-<lop>.png`.
- **Chạy và quay hướng:** bộ bậc 60 có 3 hướng, mỗi hướng 4 khung. Hướng trái lật từ hướng nghiêng. Chưa tìm thấy bảng chạy bậc thấp trong hai nhánh đã kiểm tra. Nhờ Gemini vẽ 25 bảng theo mẫu `don/chay-<lop>.png`, lưu `don/bac/chay-<lop>-<bac>.png`. Làm lần lượt 45, 28, 16, 06, 01, mỗi bậc đủ 5 lớp. Giữ lưới 1344×756, 4 cột × 3 hàng và nền đúng lớp.
- **Lướt né:** hiện chưa có bộ trượt riêng. Mã dùng dịch chuyển và các dáng đánh/chạy sẵn. Nếu cần nét lướt rõ hơn, đề xuất Gemini làm 4 khung nghiêng cho mỗi lớp ở bậc 60 trước, gồm hạ trọng tâm, đẩy chân, trượt và hãm. Sau khi duyệt mới đổi trang phục theo các mốc. Cần bổ sung mã nhận bộ trượt riêng trước khi dùng trong game. Không cần vẽ 60 bộ.
- Giữ tóc, mắt, cỡ đầu, điểm đặt chân và trang bị đúng bậc. Cánh tách riêng. Claude chuyển danh sách này cho Gemini và gửi từng bảng về để soát.

## Rà hiệu ứng theo lớp

- Cung thủ dùng đường bay và đầu tên riêng. Tên thường không có lửa, tên băng/lôi/độc/hỏa chỉ thêm dấu đúng hệ. Các chiêu nhiều tên và tên sao giữ số lượng theo hình chiêu.
- Pháp sư dùng đạn phép, pháp sư hệ nguyên tố giữ màu của chiêu. Hiền giả dùng vòng gió. Bỏ lớp ảnh chung chồng lên nét vẽ và bỏ hạt đa hệ khi nạp phép thông thường.
- Cận chiến dùng vệt chém theo vũ khí. Bỏ ấn phép chung khỏi đòn vật lý. Chiêu phép của lớp vẫn có ấn.
- Chuỗi ảnh Gemini chỉ được chọn khi có ánh xạ rõ trong `quai-chieu/chuoi-id.json` từ mã chiêu sang số bảng. Hiện chưa có ánh xạ đã xác nhận, nên dùng nét dự phòng. Nhờ Claude cùng Gemini xác nhận số bảng khi nhận ảnh.
- Đã chạy `node --check`, `qa.cjs` và kiểm tra cú pháp Python. QA bổ sung kiểm tra tên không chồng ấn phép hay ảnh chung. Chưa thử trực tiếp trong game. Không đổi sát thương, luật gõ hoặc `choi/`.
