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
