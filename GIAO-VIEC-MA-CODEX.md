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

## Sửa game ở đâu (01/01, 14h)
`choi/index.html` là tệp DỰNG RA: sửa thẳng vào đó sẽ bị lần dựng sau ghi đè. Sửa tệp nguồn trong `realm-luat/` rồi chạy `python -X utf8 dong-goi-chinh.py`.
Lỡ sửa thẳng thì chạy `python -X utf8 va.py <commit trước> <commit đã sửa>` để gom vào `realm-luat/va-choi.json`.
9 commit 12:48–13:31 đã được gom như vậy. Đã sửa thêm lỗi `canhQ` đọc `J[K2].canh` khi chưa có hình (Cung thủ cấp 60 báo lỗi liên tục).

## Lượt 3 (01/01, 14h20): game nhẹ hơn, vào nhanh hơn
Đã xong: hình nén WebP (`realm-luat/nen.py`, tự chạy khi đóng gói), `choi/` từ 118 còn 93 MB. 12 bảng dáng đánh Codex cắt trùng bản đã có trong game, không cần ghép.
Làm trên nhánh `art/dang-danh` (gộp nhánh chung trước), sửa tệp nguồn trong `realm-luat/`, không sửa `choi/`, không đẩy `main`. Xong việc nào đẩy việc đó.
1. **Tách cảnh theo vùng.** `canh-suoi.js` nặng 7 MB vì nhúng hình của cả 18 vùng và tải hết lúc mở game. Tách hình mỗi vùng ra tệp riêng (`vung-ve/ghep.py`, `ghep_b.py`, `nhom-d.py`), chỉ tải khi vào vùng đó, kèm màn chờ sẵn có; vùng kế tiếp tải trước khi máy rảnh. Không đổi hình, va chạm, vị trí.
2. **Chỉ tải nhân vật đang dùng.** `xoay/nhan-vat.js`, `mon2d.js`: lúc mở game chỉ tải bảng của lớp và bậc đồ đang mặc; đổi đồ thì tải bảng mới rồi mới thay, không để nhân vật biến mất.
3. **Khung khựng 50–125 ms** ở vùng 17, rồi 02, 07, 08, 10, 13, 14. Tìm nguyên nhân (giải mã hình, tạo texture, dịch shader lần đầu) và dời sang lúc tải vùng.
4. **Soát 25 bảng dáng chạy bậc thấp** Gemini đang vẽ, khi chúng có trên nhánh chung: `realm-luat/don/bac/chay-<lop>-<bac>.png`.
Nghiệm thu mỗi việc: `node realm-luat/quai-chieu/qa.cjs` đạt, ghi dung lượng tải lúc mở game trước/sau. Claude ghép và thử đủ 18 vùng.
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

# Lượt 4: đồng bộ diễn hoạt nhân vật và quái (chủ dự án giao Codex làm, Claude giám sát và chấm) — ĐÃ XONG, xem KET-QUA-DIEN-HOAT.md
Gemini đã vẽ đủ: 68 quái × 4 dáng (`quai-chieu/dang.json`: đi, đi, lấy đà, ra đòn), 5 lớp × 6 bậc đồ × 12 dáng đánh (`don/khung.json`), dáng chạy 4 hướng, chuỗi chiêu 4 khung. Việc còn lại là nhịp.
1. **Một mốc chạm duy nhất.** Dáng ra đòn, đạn hoặc vệt chém, chuỗi chiêu, số sát thương, tia lửa, khựng và lùi phải cùng lấy một mốc `hitAt`. Cận chiến: khung chạm đúng lúc trừ máu. Bắn xa: thả tên hoặc phép ở khung thả, trừ máu khi đạn tới nơi.
2. **Nhân vật:** lấy đà, vung, chạm, thu về, rồi mới về dáng đứng. Không nhảy khung, không trượt chân khi đang đánh, không đổi cỡ giữa các khung. Đòn nhẹ -1 HP dùng nhịp ngắn hơn và không cắt ngang chiêu đang ra.
3. **Chạy:** tốc độ đổi khung theo quãng đường thật, chân không trượt; đổi hướng và dừng không giật.
4. **Quái:** đi theo quãng đường, lấy đà đủ lâu để nhìn thấy, ra đòn đúng lúc nhân vật mất máu, trúng đòn thì giật rồi về nhịp. Cả đàn lệch pha nhau. Quái bay có nhịp vỗ cánh, quái bắn xa thả đạn từ đúng tay hoặc miệng.
5. **Chuỗi chiêu:** khung 3 (đỉnh) trùng `hitAt`, khung 4 tan sau đó. Chiêu có ấn thì ấn hiện trước.
Giữ nguyên: sát thương, hồi chiêu, luật gõ, va chạm, bản lưu. Sửa nguồn trong `realm-luat/`, không sửa `choi/` hay `main`. Gộp nhánh chung vào `art/dang-danh` trước, đẩy từng phần ngay khi xong.
**Cách chấm đạt:** với từng lớp và ít nhất 6 quái (cận chiến, bắn xa, bay, boss), ghi lại mốc khung chạm và mốc trừ máu, lệch tối đa 34 ms. Không khung nào dịch chân quá 2 px khi đứng đánh. Không lỗi mã ở 18 vùng. Ghi số đo vào `KET-QUA-DIEN-HOAT.md`.
