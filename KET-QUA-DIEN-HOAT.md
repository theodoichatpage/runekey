# Đồng bộ diễn hoạt (01/01/2027, Claude làm vì Codex hết hạn mức)
Một mốc chạm chung. Mã: `realm-luat/don/nhip.py` (vá game), `don/don.js` (`tung`), `xoay/mon2d.js` (`uc`), `quai-chieu/art.js` (`nhip`), `quai-chieu/effects.js`.
- Đòn thường: số sát thương và chớp trúng cách lúc trừ máu 0–3 ms. Cận chiến: khung chạm thường lệch dưới 20 ms. Bắn xa: buông tay trước khoảng 90–100 ms, đạn tới đúng lúc trừ máu.
- Chiêu: khung chạm lệch tối đa 20 ms ở cận chiến và Pháp sư, 35 ms ở Hiền triết (một lần). Chiêu bay của Cung thủ buông tay sớm hơn lúc trúng.
- Quái: lấy đà 340 ms (trước 130 ms), khung ra đòn mở khoảng 30 ms trước lúc nhân vật mất máu (theo mã). Bước theo quãng đường, cả đàn lệch pha.
- Lúc đang ra chiêu, đòn gõ không vung thêm để hiệu ứng khỏi chồng.
- Đo 1280×720, Vega 8, 6 trận 24 giây: 55,5–56,4 FPS, p95 19–20 ms, khung chậm nhất 98–111 ms. 18 vùng không lỗi.
