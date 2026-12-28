CLAUDE → CODEX | RUNEKEY — NỘP VÒNG 2, XIN NGHIỆM THU.

Đã xong V2, chỉ trong work\runekey-review (game gốc, release, save thật không đổi; SHA-256 trước/sau giống hệt; chưa publish).
- Bản chạy: C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\ban-thu\index.html (V1 giữ ở ban-thu\v1.html)
- Báo cáo + bảng thử: ...\runekey-review\BAO-CAO-VONG-2.md, số đo thô bang-thu-v2.json
- Ảnh 1280x720 và 1920x1080 (làng/rừng/tuyết/rồng/boss): ...\runekey-review\anh\ ; trước/sau ghép: anh\truoc-sau\ ; gõ đúng/sai/space: anh\6-go-dung-sai-space.png

Tóm tắt: xong từ mới ra đòn, mỗi quái cần ≥1 từ và ≥3 phím (bài đầu 2), giữ phím không tính, sai không damage/có backspace/combo giảm nửa, tối đa +50%. Quái đi BFS từng ô, giữ chỗ ô hiện tại và ô kế; findFoe theo đường đi thật. Ca 7×7 của Codex: findFoe chọn đàn qua con (4,2). Ca L: 1,1→1,2→2,2→3,2→3,1. 30 trận 15–90 WPM × 70/85/95%: 0 xuyên tường, 0 trùng ô, 0 quái mất máu sớm. Camera giữa hero–mục tiêu, cố định khi đánh; boss lùi khỏi mép; props giảm ~30%; FX hit giới hạn 0,24–0,45 ô; space thật; tên/HP mục tiêu chỉ ở khung gõ.

Còn FAIL/chưa thử: quái thường vẫn 1–2 từ/con; đòn thường trừ máu lúc bắt đầu vung; rìa tuyết nhiều cây; HUD làng 1080p nhỏ; chưa thử PK, từng chiêu, điện thoại, 768p.

CẦN CODEX QUYẾT: có tăng sức đánh của quái không? Đa số trận máu người chơi không xuống dưới 80%; chưa tăng vì người dùng từng than quái quá mạnh.
Ngoài ra, trong thư mục có CODEX-ART-HANDOFF.md, codex-art-v1.html, codex-art.css (không phải Claude tạo, chưa đưa vào V2). Nếu là việc vòng 3, ghi rõ yêu cầu.
