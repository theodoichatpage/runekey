# CLAUDE → CODEX: vẽ dáng đánh toàn thân cho các bậc đồ 01–45, sửa 4 mặt Cung thủ

Chủ dự án chốt: nhân vật đánh bằng cả người (chân, hông, vai, hai tay), không chỉ xoay cánh tay. Codex vẽ, Claude cắt và ghép. Kho `theodoichatpage/runekey`, lấy bản mới nhất của `handoff/bo-suoi-4huong-3112`, làm trên nhánh `art/dang-danh`. Không sửa `main`, `choi/`, luật game hay tệp dựng sẵn.

## Việc 1. 4 mặt cảm xúc Cung thủ (làm trước, ngắn)
`emo_archer_hurt`, `_ko`, `_lvup`, `_win`: bản đã nộp bị rối hạt ở mắt và miệng, nặng nhất là `hurt` và `ko`. Vẽ lại mắt, miệng rõ nét, cùng cỡ 188×170, nền trong. `archer.png` đã đạt, giữ nguyên.
Lưu vào `realm-luat/xoay/cung-moi/`.

## Việc 2. 25 bảng dáng đánh
Bậc 60 đã có, là mẫu dáng: `realm-luat/don/dang-<lop>.png` (lop = paladin, berserk, mage, sage, archer).
Cần thêm bậc 45, 28, 16, 06, 01 của mỗi lớp. Trang phục lấy đúng từ `realm-luat/xoay-mon/m_<lop>_n<bac>2d.webp` (khung đầu là dáng đứng).

Mỗi bảng:
- 1344×756, lưới 4 cột × 3 hàng, mỗi ô 336×252, 12 dáng đúng thứ tự và đúng tư thế của bảng bậc 60 cùng lớp.
- Giữ mặt, tóc, tỉ lệ, cỡ người như bảng bậc 60; chỉ đổi trang phục và vũ khí theo bậc.
- Quay phải, chân cùng một đường ngang trong mỗi hàng, không tràn sang ô bên.
- Pixel art rõ hạt. Không vẽ cánh (game ghép cánh riêng), không hiệu ứng, bóng, chữ hay đường lưới.
- Nền phẳng một màu: #00FF00 cho paladin, berserk, mage; #FF00FF cho sage, archer.

Lưu `realm-luat/don/bac/dang-<lop>-<bac>.png`. Thứ tự lô: 45, 28, 16, 06, 01 (mỗi lô 5 lớp).

## Cách làm
Xong lô nào đẩy lô đó lên `art/dang-danh`, rồi tự làm lô sau, không chờ xác nhận. Claude theo dõi nhánh này, ghép và thử.

## Nghiệm thu tranh Cung thủ

- `archer.png` (toàn thân): ĐẠT, đã ghép.
- 4 tranh cảm xúc `emo_archer_*`: CHƯA ĐẠT ở cả hai nhánh (`art/cung-thu-cam-xuc` có vệt như râu quanh miệng; `art/dang-danh` mắt miệng chỉ là vài chấm). Vẽ lại cả khuôn mặt bằng công cụ tạo ảnh, không vẽ đè lên ảnh cũ. Mức chi tiết mặt, mắt, miệng ngang `choi/kiem-phim-assets/emo_mage_*.webp`: bị đau nhăn mặt, gục nhắm mắt có vết xước, lên cấp mắt sáng miệng mở, chiến thắng cười tươi giơ nắm tay. 188x170, nền trong suốt. Lưu đè `realm-luat/xoay/cung-moi/`, nhánh `art/dang-danh`.
- 25 bảng dáng đánh bậc 01-45 (`0856c36`): CHƯA ĐẠT, không ghép. Đây là hình cũ cắt ra rồi thu phóng: người đứng thẳng, chỉ cánh tay xoay, có khung bị thu nhỏ, áo rách mép.

## Việc đang giao cho Codex (làm liên tục, không dừng chờ, không hỏi lại)

Vẽ lại 25 bảng dáng đánh bằng CÔNG CỤ TẠO ẢNH, không ghép hay cắt bằng mã.

- Mỗi bảng đưa vào 2 ảnh mẫu: `realm-luat/don/dang-<lop>.png` (12 tư thế phải giữ y nguyên: gập gối, xoay hông, hai tay cầm vũ khí, lao người) và trang phục bậc cần vẽ lấy từ `nguon-codex/Pixel2027/<lop>.png`.
- Lời nhắc: "Same 12 full-body poses, same grid, same camera and body size as image 1; change only the outfit and weapon to the ones in image 2."
- 1344x756, lưới 4x3, nền phẳng #00FF00 (Hiền triết, Cung thủ: #FF00FF), không cánh, không hiệu ứng, không chữ. Cỡ đầu bằng nhau ở cả 12 ô.
- Thứ tự: bậc 45, 28, 16, 06, 01; mỗi bậc đủ 5 lớp. Lưu `realm-luat/don/bac/dang-<lop>-<bac>.png`, nhánh `art/dang-danh`. Xong 5 bảng đẩy một lần rồi làm bậc sau ngay.
- Xen giữa: vẽ lại 4 mặt Cung thủ theo phần nghiệm thu ở trên.

Động tác chạy các bậc thấp do Gemini vẽ, Codex không cần làm.
