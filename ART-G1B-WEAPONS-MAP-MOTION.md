# RUNEKEY — G1-B: vũ khí, trang phục, camera & motion (28/12/2026)

Bổ sung ART-REBOOT-2026.md; không thay luật, save hoặc release. Không tái tạo nhân vật, skin, biểu tượng, giao diện hay bản đồ của game tham chiếu. Mục tiêu là phong phú về hệ chủ đề như MOBA fantasy hiện đại, nhưng hoàn toàn nguyên bản và pixel art đúng nghĩa.

## 1. Đánh giá ba video người dùng gửi
- Clip 2044735633168495 (45,72s), 0–18s: vách đá đứng, nền cao, cầu nối, bờ nước và bóng đổ tạo thể tích. 9–11,5s: nhân vật đi qua cầu, camera theo nhóm, không thể chỉ dùng một mặt nền kéo giãn. Tham khảo nguyên tắc phân lớp địa hình, không lặp bố cục đảo/cầu.
- Clip Reels 1434362948670574 (30,81s), 0–14s: đấu trường thoáng, đường viền bờ hồ có cao độ, cây có thân và bóng, quái nhỏ tương phản. 9–11s: dấu báo đòn, hướng vệt tấn công, phản ứng và khoảng cách dễ đọc. Không bê nguyên HUD, kẻ địch hoặc hiệu ứng.
- Clip 2103908316954993 (42,13s), 0–14s: tiền cảnh đá/tuyết lớn, đường uốn dẫn vào xa, các lớp cây nhỏ dần, ánh sáng lạnh. 2–3s: actor nhảy/vung, bóng dưới chân giúp đọc cao độ; lưỡi có quỹ đạo và impact tập trung. Chỉ lấy ngôn ngữ chiều sâu và nhịp, không lấy tạo hình nhân vật hay map. Giữ pixel art thay môi trường 3D/photorender.

## 2. Bộ trang phục nguyên bản
| Class | Chủ đề bộ đầu | Vũ khí & phụ kiện |
| --- | --- | --- |
| Paladin | Vệ binh bình minh: giáp ngà/bạc, áo khoác xanh ngọc | Kiếm thanh, khiên giọt nước, khóa áo rune, bao kiếm |
| Berserk | Du mục tro lửa: da đỏ đất, sắt đen, đồng | Rìu đơn mảnh cán, dây đeo, đai vai, bùa răng đá |
| Mage | Học giả thiên tượng: tím chàm, bạc, pha lê | Trượng cao thanh, vòng thiên tượng nhỏ, túi tinh thể, dây đai |
| Sage | Người khắc chú rừng: rêu sáng, linen ngà, gỗ sáng | Trượng lá cách điệu, sách chú, túi thảo mộc, ghim áo |
Các dòng mở rộng: Băng Tinh, Lôi Điện, Nhật Thực, Lâm Quang, Hải Triều. Khác silhouette/chất liệu/phụ kiện chứ không recolor. Mỗi nhân vật 2–3 chi tiết phụ nổi bật; không thừa belt/chains, ornament nhỏ tập trung ở chuôi/khóa/rune. Giữ cân xứng người, tay và chân đọc được. Đây là art direction, không thêm class hay loại vũ khí vào logic nếu engine chưa hỗ trợ.

## 3. Vũ khí và pixel
- Kiếm một tay mục tiêu chiều dài 0,55–0,72 chiều cao actor, bề ngang lưỡi 0,06–0,09; kiếm nhẹ có tip thuôn, chuôi nhỏ vừa tay, crossguard gọn. Vũ khí hạng nặng có khối riêng nhưng không che silhouette.
- Atlas G1-B: 4×3 gồm kiếm kỵ sĩ mảnh, rapier, kiếm cong, song đoản kiếm; rìu cán thon, thương rune, trượng pha lê, trượng thiên văn; sách khóa nhỏ, pháp khí vòng, cung bạc, khiên giọt nước. Các loại chưa được engine hỗ trợ chỉ concept.
- Pixel native 64–96 px icon, 1px keyline chọn lọc, pixel sạch, không noise/dither dày, blur, alpha rìa bẩn; 3–5 sắc độ cho từng vật liệu, có highlight kim loại. Ảnh master PNG alpha; xem thử ở 32/40/48px trên nền sáng và tối. Sprite hiển thị mục tiêu 120–160px ở 1080p; tối ưu tùy viewport. Không dùng hiệu ứng filter để giả thiết kế mới.

## 4. Map kit 2.5D
- Camera 3/4 gần, độ dốc chiếu thử 35–45° tương đương; dùng coordinate chiếu đảo ngược nhất quán cho click, giữ combat lock. Không chỉ bóp trục Y. Codex kiểm nghiệm ở 720p/1080p.
- 4 lớp: nền xa parallax nhỏ; walkable ground có đường dẫn và bãi chiến đấu thoáng; props theo chân Y + cao độ; tiền cảnh che khuất có thể fade nếu che actor. Mọi bóng tiếp xúc bám mặt đất, vật cao có một mặt vách/side face đúng hướng sáng. Dùng bậc/thềm giả cao độ trang trí trước, tránh mở rộng gameplay/collision.
- Thứ tự asset Gemini: một mockup cảnh đồng cỏ nguyên bản có thềm đá và suối, rồi kit modular (mặt trên, mặt trước/vách, góc, bờ suối, cầu thấp, cây, tảng đá, hoa/cỏ). Sau nghiệm thu mới triển khai làng/tuyết/thu. Cây nhỏ/tông nhẹ ở xa, cây/đá lớn ở gần; dành đường đi và combat clear.
- Thời tiết bằng layer hạt pixel, mây/bóng nhẹ, không phủ HUD, không blur/3D.

## 5. Motion/FX
- Idle thở rất nhẹ; 4–8 frame walk thử, luân phiên chân rõ, tay/vũ khí bám grip, áo choàng trễ 1–2 frame so thân; di chuyển khớp tốc độ bước và bước gameplay.
- Hit gồm anticipation → commit → contact → recovery; rune hiện trước cast; FX hướng theo actor–target, điểm chạm nhỏ; damage đúng engine hit event, không sửa logic thời điểm bằng hình giả. Bounce/flash quái ngắn; FX hết nhanh, không giật camera khi gõ; nếu cần shake cục bộ rất nhẹ/tùy chọn.
- Kiểm thử 10 bước đi/đổi hướng, từng đòn thường, từng class; không trượt chân, nhảy anchor, xuyên cây/tường, vũ khí đổi kích thước giữa frame; hit khi chữ hoàn tất. Motion fps có thể khác render fps; giữ 60FPS là mục tiêu, đo trước khi công bố.

## Phân công
Gemini tạo batch G1-B trước, Codex duyệt 32–48px và sprite thật, chốt motion/map kit rồi tích hợp qua preview riêng. Claude chỉ nhận ticket cụ thể khi cần sửa projection/collision, rig hoặc hit timing. G1-B đã gửi Gemini; chưa nhập asset vào game và chưa nghiệm thu.
