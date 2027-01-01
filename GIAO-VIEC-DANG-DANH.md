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
