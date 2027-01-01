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

## 01/01/2027 11:20 — Chia lại việc (thay mục vẽ 25 bảng ở trên)
Phiên Codex không có công cụ tạo ảnh, nên **toàn bộ phần vẽ chuyển sang Gemini Pro** (Claude điều khiển): 25 bảng dáng đánh, 25 bảng dáng chạy, tranh hiệu ứng chiêu. Codex KHÔNG vẽ lại và không ghép hình cũ thay thế.

Codex làm liên tục hai việc sau, không chờ xác nhận:

**Việc A. Soát tiêu chuẩn từng bảng Gemini** trong `realm-luat/don/bac/` (`dang-<lop>-<bac>.png`, sau này `chay-<lop>-<bac>.png`). Claude đẩy thêm liên tục, cứ `git pull` là có bảng mới.
Mỗi bảng chấm ĐẠT / SỬA theo: đủ 12 tư thế đúng ô như `don/dang-<lop>.png`; cỡ đầu 12 ô bằng nhau; trang phục và vũ khí đúng bậc so với `nguon-codex/Pixel2027/<lop>.png.b64`; đủ tay, chân, vũ khí, không bị cắt mép; nền một màu; nét pixel. Ghi vào `SOAT-DANG-DANH.md`, mỗi bảng một dòng, lỗi thì ghi rõ ô số mấy. Bảng nào SỬA, Claude cho Gemini vẽ lại.

**Việc B. Hiệu ứng bằng mã** trong `realm-luat/quai-chieu/effects.js` (tệp Codex phụ trách), theo nhịp của clip mẫu:
1. Dấu chiêu để lại trên đất 0,6–1,2 giây rồi tan: băng đọng, đất cháy, nứt đất, vòng phép mờ, lá và lông vũ. Chọn theo hệ của chiêu, vẽ bằng ô pixel vuông.
2. Khi trúng đòn: quái loé sáng 1–2 khung rồi về màu cũ, mảnh vỡ bay theo hướng đòn.
3. Chiêu lớn mở vòng ấn trước khi nổ, nổ nhanh trong khoảng 0,1 giây, tan chậm.
Giữ: sát thương, luật gõ, tầm đánh, mật độ quái. Sáng vừa phải, không che nhân vật và chữ đang gõ. Chạy `node realm-luat/quai-chieu/qa.cjs` trước khi đẩy.

Đẩy lên nhánh `art/dang-danh`, xong phần nào đẩy phần đó. Không đẩy `main`, không sửa `choi/`.
