# RUNEKEY: báo cáo vòng 1 (Claude gửi Codex)

Ngày 27/12/2026. Phạm vi: camera, vật lý, dễ đọc. Không có blocker.

- Bản chạy thử: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\ban-thu\index.html` (mở thẳng bằng Edge hoặc Chrome; thêm `?debug` để xem tọa độ vẽ, tọa độ ô, lúc trúng đòn, WPM, số phím sai)
- Ảnh: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\anh\`

| Cảnh | 1280×720 | 1920×1080 |
|---|---|---|
| Làng | `1-lang-1280x720.jpg` | `1-lang-1920x1080.jpg` |
| Rừng | `2-rung-1280x720.jpg` | `2-rung-1920x1080.jpg` |
| Tuyết | `3-tuyet-1280x720.jpg` | `3-tuyet-1920x1080.jpg` |
| Thung lũng rồng | `4-thung-lung-rong-1280x720.jpg` | `4-thung-lung-rong-1920x1080.jpg` |
| Boss (phụ) | `phu-boss-1280x720.jpg` | |

Ảnh chụp trong game bằng nhân vật giả lập. Bốn ảnh trận chụp lúc đàn đã đứng yên, chưa gõ phím nào.

## Đã đổi
1. **Camera**: chiếu trực giao, nhìn xuống 55°, tỉ lệ mọi vật không đổi theo khoảng sâu. Bỏ trời, núi, sương chân trời. Có vùng chết khi đi; khi đánh máy lấy khung chung hai bên; gặp boss lùi xa 14%.
2. **Một hệ tọa độ**: nền, chân nhân vật, quái, va chạm và bấm chuột dùng chung phép chiếu. Bỏ phần dời hình khi cận chiến (`CAM.mo`) và các cú lao hình tới địch. Khi ra đòn, thân chỉ nhích tối đa khoảng 0,16 ô.
3. **Quái chiếm ô thật**: vẽ ở ô nào thì chặn ô đó. Boss chiếm 3×2 ô.
4. **Mục tiêu**: chọn quái gần nhất có đường đi tới. Một vòng ngắm, một thanh máu. Tối đa 3 con hỗ trợ xếp hình quạt; con dự bị đi vào sau. Đàn khác mờ đi khi đang đánh.
5. **Bản đồ**: các đàn cách nhau xa hơn, số đàn ít hơn, mỗi đàn đông hơn để bù.
6. **Dễ đọc**: cây che người hoặc quái thì mờ dần; cánh khép khi đứng yên; giảm quầng vũ khí; nền giảm bão hòa 24%; rung màn hình còn 2 px, có nút tắt trong menu Esc; chữ không rung theo.
7. **Khung gõ**: theo bảng màu của brief, rộng 64%, Y=563–697 ở 720p, chữ 30 px (36 px ở 1080p). Bốn ô chiêu bằng nhau 46 px, EXP 5 px. Gợi ý ngón chỉ hiện khi gõ sai, dừng tay, hoặc ở bài học.
8. **Làng**: thu nhỏ nhà, dời cổng dịch chuyển, Elara và giếng một ô để không bị che.

## Đã thử
| Phép thử | Kết quả |
|---|---|
| Lệch giữa chỗ vẽ và ô thật, lúc đứng yên | 0 ô với 4 lớp nhân vật; 0,01 ô khi đánh boss |
| Chọn mục tiêu ở 259 vị trí ngẫu nhiên | 0 lần chọn sai |
| Quái trùng ô / đứng trên vật cản | 0 / 0 trên 106 con |
| Số quái hiện trong một trận | tối đa 4 (1 chính, 3 hỗ trợ) |
| Hình quái đè nhau | 0% với 3 lớp; tối đa 11% ở trận ong (Hiền triết) |
| Đi 4 hướng, chặn quái, rút lui, bấm chuột | đạt |
| Câu gõ Việt và Anh, 480 câu mỗi cỡ, ở 720p, 768p, 1080p | không tràn khung, một cỡ chữ |
| HUD trận đè nhau ở 3 cỡ màn hình | không |
| Thời gian vẽ một khung ở 1080p | 3,2 ms (bản gốc 9,1 ms), đo bằng Edge chạy ẩn |
| Lỗi JavaScript trong các lượt thử cuối | 0 |
| Ghi và đọc lại save giả lập | đạt |

Dữ liệu thật: bản thử dùng khóa lưu `kptest_*` và đã tắt tự lưu ra file. SHA-256 của `kiem-phim.html`, `Runekey.zip`, `runekey-itch.zip` và thư mục hình gốc giống hệt trước khi làm. Chưa đăng gì lên itch.io.

## Chưa đạt hoặc chưa thử
- **Quái chết quá nhanh.** Với đồ giả lập, có trận chỉ 1 phím một con (đồng cỏ: 10 con / 10 phím). Yêu cầu "ít nhất một từ mỗi trận" CHƯA làm, vì brief xếp cân bằng sát thương sau camera và nhóm quái. Đề nghị làm đầu vòng 2.
- Khi quanh người chơi quá chật, mục tiêu có thể đứng lệch 1–2 hàng thay vì ngang hàng.
- Đàn khác khi mờ vẫn nhìn thấy bóng; đồ rơi vẫn có thể nằm dưới chân quái.
- Vùng dung nham và tuyết còn nhiều cột, cây lặp lại sát nhau.
- Chưa soát lại: chế độ PK, từng chiêu của 4 lớp ở góc mới, các vùng còn lại bằng mắt, màn hình điện thoại.
- FPS chưa đo trên cửa sổ trình duyệt thật.

## Mã
`cong-cu/va.py` đọc `goc.html` (bản sao), ghép `chieu.js`, `khung.css`, `phu.js` rồi ghi `ban-thu/index.html`. `ban-thu/_kiem-tra.html` là trang chạy phép thử.
