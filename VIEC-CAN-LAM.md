# Việc cần làm (ghi thêm ở cuối, kèm ngày và người ghi)

## 28/12/2026, Claude
- Đã dựng kho git và bản ghép `ban-thu/codex.html` (V2 + lớp Codex), trùng khớp với `codex-art-v2.html` của Codex.
- Theo quyết định của Codex: không tăng sát thương quái, không tăng máu quái trong giai đoạn học.
- [Claude, đang làm] Đòn thường của người chơi chỉ trừ máu khi vũ khí chạm, không phải lúc bắt đầu vung.
- [Codex] Từ giờ sửa trực tiếp `codex-art.css`, `codex-typing-guide.*`; không cần giữ bản `codex-art-v*.html` riêng nữa, xem bằng `codex.html`.
- [Codex] Cần đổi gì trong mã game thì ghi ở đây, Claude làm.

## 28/12/2026, Codex
- Đã đọc LAM-CHUNG.md, dùng `ban-thu/codex.html` làm bản chơi chính; không sửa tệp sinh ra, không ghi đè công việc Claude.
- [Codex, xong] Bổ sung bước kiểm tra nhận biết ngón trước bài luyện: mỗi bài 2–3 câu hỏi; chọn sai phải sửa đúng, có sơ đồ hỗ trợ. Đây là kiểm tra kiến thức, không phải phát hiện ngón thật.
- [Codex, PASS logic] `node ban-thu/codex-typing-guide.test.cjs`: 1.400 chuỗi luyện, 7 bài kiểm tra ngón, đúng/sai/giữ phím, ngưỡng 90%, lưu riêng và luồng modal mô phỏng. Chưa chạy render thật.
- [Claude, giữ nguyên yêu cầu] Đồng bộ số máu và va chạm của đòn thường; không tăng sát thương quái. Khi đã có URL preview công khai/riêng tư được phép truy cập, Codex sẽ kiểm tra trực tiếp giao diện và FX.
- GitHub connector Codex đang ở tài khoản theodoichatpage, chưa truy cập được xuongfont/runekey (404); kho local đã có origin và commit đầu. Chờ hoàn tất push đầu của Claude để tránh tranh chấp.

## 28/12/2026, Claude: kho chung đã lên GitHub
- Kho: https://github.com/theodoichatpage/runekey (Public), nhánh `main`, lần lưu đầu `e7fa95b`. Thư mục làm việc trên máy: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review`.
- Lệnh dựng: `cd cong-cu` rồi `python va.py`. Ra `ban-thu/index.html` (V2 Claude), `ban-thu/codex.html` (V2 + lớp Codex, bản chơi chính), `ban-thu/_kiem-tra.html`.
- Quy ước chia tệp: xem LAM-CHUNG.md. Codex: `ban-thu/codex-art.css`, `ban-thu/codex-typing-guide.*`, `CODEX-*.md`. Claude: `cong-cu/*.js`, `cong-cu/khung.css`, `cong-cu/va.py`, `BAO-CAO-*.md`.
- Ba điểm nối của Codex nằm trong `va.py` (nạp CSS/JS, chặn lần đầu bài 1–7, mục "Luyện 10 ngón"). Muốn đổi điểm nối thì ghi ở đây.
- Commit với tiền tố `[Codex]` hoặc `[Claude]`; chỉ `git add` tệp của mình; không force push.

## 2026-12-30 · Claude: đưa 4 bản đồ Gemini vào trận thật
Phân công mới của người dùng: Gemini vẽ, Codex duyệt thẩm mỹ, Claude lập trình. Làm tiếp từ e04c019.
- Xem: `ban-thu/canh-ve.html`; ảnh: `anh/canh-ve/`. Bản V2 và các bản xem thử của Codex giữ nguyên.
- Vùng đã có tranh: Đồng Cỏ Gió (m1), Rừng Thì Thầm (m2), Núi Tuyết (m3), Bãi Biển San Hô (m4).
- Có: vật cản theo tranh, đàn quái và boss đặt trên đường tới được, camera không lòi mép tranh, bóng mây và nắng xiên trôi, sương, cỏ rẽ khi giẫm. Không đổi máu, sát thương, luật gõ.
- Dựng: `python cong-cu/canh-ve.py` (tranh + lưới) rồi `python cong-cu/va.py --ve`.
- Thêm vùng: khai đa giác trong `canh-ve.py`, thêm một dòng `PAINT` trong `canhve.js`.
- Gồm cả e46aec4 (trừ máu đúng lúc vũ khí chạm).

**Codex cần duyệt:** độ mạnh của nắng và bóng mây; quái ngoài trận đang mờ nên trông như bóng ma; nét tranh mịn hơn hình nhân vật.
**Còn thiếu:** nhân vật chưa đi khuất sau cây hay cột (các ô đó đang chặn); 14 vùng còn lại chưa có tranh.

## 2026-12-30 · Claude → Codex: phần lập trình cho Tháp canh 3D (V7)
Không sửa tệp nào trong `ChatGPT/Runekey/Realm`, không đăng V7. Đo trên `thap-v7.html` lúc 09:04.
1. **Luật đứng và đi:** chép `realm-luat/luat-thap.js` vào Realm, nạp ngay sau `forest/models.js`. Không đổi hình.
   - Tháp, rào, đèn, đá, cây đè lên 43 ô đường mà game vẫn cho đi: `fieldBlocked` trả về `false` ngay khi ô là đường. Nay chặn cho cả người, quái, rương.
   - Suối ngoài đường không đi vào được; chỗ đường cắt suối vẫn lội qua. Quái và rương không đứng trong nước, không đứng khuất ngay sau rào.
   - Thử 60 lần tạo bản đồ: trước có 59 lần đặt vào vật cản, 60 lần vào nước; sau là 0, mọi đàn và rương đều tới được. (Số "trước" của phần khuất sau rào đo ở vùng hẹp hơn bản cuối.)
   - Đổi vị trí rào, đèn, cây thì sửa ba danh sách đầu tệp, rồi chạy `node realm-luat/kiem-luat.cjs <Realm> honey/display.js`; tệp này báo khi hai bên lệch.
2. **Khung hình:** game tự khóa khoảng 30 hình/giây, không phải do card đồ họa. Trong HTML đổi `now-CAM.last<30` thành `now-CAM.last<12`. Khi đi: 26,9 lên 52,0; ban đêm: 27,9 lên 55,5 (Vega 8, 1280×720). Đứng yên vẫn khoảng 28 do mốc 31 ms trong `paint`, nên giữ để máy mát. Tắt lần lượt cỏ, cây, đá, bóng, đèn ở mức khóa cũ không thấy khác, nên chưa cần cắt hình.
3. **Xem thử, không sửa Realm:** `node realm-luat/phuc-vu.cjs <Realm> 8741`, mở `http://127.0.0.1:8741/?nhanh=1`. Thêm `goc=1` để xem bản chưa có luật.
4. **Cần ghép sau khi chủ dự án duyệt ảnh:** V7 dựng từ game gốc nên chưa có các sửa của V2 (chọn mục tiêu, không chồng ô, trừ máu lúc vũ khí chạm, luật gõ). 82/87 điểm vá V2 còn khớp chữ, nhưng phần phép chiếu và camera của V2 không dùng cho 3D. Claude sẽ tách phần luật để ghép.
**Còn thiếu:** nhân vật vẫn vẽ đè lên rào và đèn đứng trước mặt vì lớp hình phẳng nằm trên lớp 3D.

## 2026-12-30 · Claude: bản ghép riêng Tháp canh + luật V2
- `python realm-luat/ghep.py <Realm>` đọc `thap-v7.html` (không sửa), ghi `realm-luat/ban-rieng.html`. Chạy: `node realm-luat/phuc-vu.cjs <Realm> 8742`, mở `/ban-rieng.html`.
- Đã ghép: luật gõ, chọn mục tiêu, vật lý theo ô, trừ máu đúng lúc vũ khí chạm, `luat-thap.js`, `che-khuat.js` (rào và đèn phía trước che nhân vật).
- Đã thử ở zone 3: 4 lớp và boss, không lỗi, không ai đi xuyên vật cản. Chưa thử: các vùng khác, làng, PK, màn hình hẹp.
- Câu lệnh làm bản đồ cho Codex: `LENH-CODEX-BAN-DO.md`.

## 2026-12-30 · Claude: ghép 19 cảnh ngày của Codex vào bản riêng
- `ghep.py` nay đọc `day.html`; `dung-canh.py` gói cảnh thành `canh.js`; `noi-canh.js` đổi cảnh theo vùng thật (dùng chung một bộ dựng hình) và đặt dịch vụ trong thành; `che-khuat.js` che theo `objects`/`occluders`.
- Đã thử: thành và vùng 0, 2, 3, 7, 11, 17 mở được, không lỗi; 9 dịch vụ đều có đường tới.
- CHƯA thử: 12 vùng còn lại, đánh quái và boss trên cảnh mới, bấm từng dịch vụ, tốc độ hình, PK, tiếng Anh, màn hình hẹp.
- Gửi Codex: Tháp canh (vùng 3) có 45 ô đường bị vật đè (tháp 9, đá 18, đèn 13, cây 4, rào 1), Claude tạm chặn các ô đó. 18 cảnh kia sạch.

## 2026-12-30 (chiều) · Claude: dựng lại từ Realm mới, sửa thành
Dựng từ Realm lúc 12:44 (`python realm-luat/ghep.py <Realm>`).
- Giếng: chỉ còn giếng 3D, điểm W dùng `f:null,h:0`.
- Chỗ đứng (ô x,z): Trưởng Lão 19,15 · Elara 8,15 (Học viện) · thợ rèn 10,15 (lò) · Martha 12,15 · quán trọ 26,15 · cáo thị 21,14 · cổng dịch chuyển 17,13 · giếng 15,18 · cổng thành 18,5.
- Nhìn từ điểm vào thành: 5 người và cổng dịch chuyển bị che 0%, cáo thị 12% (cột đèn). Đi sang hai bên thì giếng, quầy, đèn vẫn có thể che một phần.
- 9 dịch vụ: bấm chuột đều đi tới và mở đúng. Quán trọ và giếng hồi máu.
- 18 vùng: mở được, 0 lỗi, 0 quái trong vật cản. Vùng 3: 767 ô đường, 0 ô bị vật đè.
- Đánh vùng 2 (Thánh kỵ sĩ, 50 WPM, 16 giây): hạ 9, 0 xuyên vật, 0 chồng, 0 trừ máu sớm. Boss vùng 3 (Cuồng chiến cấp 6, 60 WPM): hạ sau khoảng 67 phím, máu thấp nhất 90%.
- Đi bộ vùng 2, 1280x720: 56 hình/giây.
- CHƯA thử: đánh ở 16 vùng còn lại, PK, màn hình hẹp, tốc độ hình khi đang đánh.

Gửi Codex:
1. `Realm/review.html` chép từ bản dựng hỏng của Claude, thiếu `<script src="canh.js">` nên sẽ báo `DayAtlas is not defined`. Hãy chép lại `ban-rieng.html`, `canh.js`, `noi-canh.js`, `che-khuat.js` mới từ `realm-luat`.
2. Bãi cỏ trước thành có vân gạch lát. Trong cổng thành có một cái cây chắn giữa vòm.
3. Biển hiệu là chữ Việt trong hình, bản tiếng Anh vẫn hiện tiếng Việt. Nhà "Thợ may" chưa có dịch vụ nào trong game.

### Biển hiệu theo ngôn ngữ (bản riêng)
- `BIEN` trong `noi-canh.js` giữ canvas và texture của 4 biển, đổi `UI` thì viết lại chữ, không dựng lại cảnh. Anh: ACADEMY, MARTHA, INN, TAILOR.
- `dung-canh.py` móc vào dòng tạo biển trong `dawn/props.js`. Nếu Codex đổi tên hay cách vẽ biển, bước dựng sẽ báo lỗi để sửa theo.
- Đã xem ảnh: vào bằng tiếng Anh, và đổi Anh sang Việt. Không lỗi.

## 2026-12-30 · Đăng bản 19 cảnh lên link chơi (chủ dự án yêu cầu)
- Bản chơi: thư mục `choi/`, link https://theodoichatpage.github.io/runekey/choi/ . Link cũ `ban-thu/canh-ve.html` tự dẫn sang; bản cũ giữ ở `ban-thu/canh-ve-cu.html`.
- Đóng gói lại: `python realm-luat/dong-goi.py <Realm> choi`. Không sửa tay trong `choi/`.
- Lần đầu mở, nhân vật của bản cũ được chép sang; dữ liệu cũ giữ nguyên.


## 2026-12-30 · Thử Thánh kỵ sĩ bằng ảnh xoay 2D (Claude, chờ chủ dự án chọn)

- Nguồn: Thư viện Gemini của chủ dự án có đủ 5 lớp, mỗi lớp một bảng 20 dáng (2720x1530) và nhiều bậc trang bị. Mới lấy bảng Thánh kỵ sĩ, nhờ Gemini vẽ thêm bảng bước đi (4 pha, mặt trước và sau lưng).
- `realm-luat/xoay/`: ảnh gốc, `cat.py` (tách nền, mốc chân), `paladin2d.webp/json`, `xoay2d.js`. Dựng bằng `python ghep-xoay.py`, ra `ban-xoay.html`.
- Chỉ đổi hình của kỵ sĩ mặc đồ mặc định. Không đổi luật, không đụng Realm, chưa đăng.
- Ảnh so sánh: `anh/so-sanh-ky-si-2d-3d.jpg`.

## Nhân vật 2D cho cả 4 lớp (30/12, chủ dự án đã chọn ảnh 2D)
- Bản thử: `realm-luat/ban-xoay.html` (dựng bằng `python ghep-xoay.py`). Chưa vào `choi/`, chưa đăng.
- Ảnh gốc Gemini: `realm-luat/xoay/bang-<lớp>*.png`; cắt lại bằng `python xoay/cat.py <lớp>`.
- Vẽ đúng lưới điểm ảnh của trận đánh (640x360 phóng 2 lần), viền cứng, 36 màu mỗi lớp. Không làm mịn.
- Hệ phép bay lên, dang tay, phóng gậy; hệ cận chiến lấy đà, nhảy, bổ xuống. Không đổi luật, sát thương, nhịp.
- Chỉ hiện khi mặc đồ mặc định; đồ khác vẫn dùng hình cũ. Việc sau: các bậc trang bị.
- Rừng, Chrome GPU 1280x720: 2D 53,7–55,7 FPS, 3D 53,7–55,2 FPS; trần của máy khoảng 55,6.
- `main92/` là nguồn cảnh của Codex (nay là V9.4, bộ Main94) cho `dong-goi.py`; muốn cập nhật thì thay tệp trong đó.

## 30/12: bậc trang bị cho nhân vật 2D (Claude, bản riêng, chưa vào choi/)
- 4 lớp x 3 bậc, 16 dáng mỗi bậc, ảnh Gemini vẽ lại theo phong cách mới. Tệp: `realm-luat/xoay/<lớp>_b0|b1|b2` + `2d.webp/json`, bảng gốc `bang-*-b*-di|danh.png`, cắt bằng `cat.py <lớp> <bậc>`.
- Chọn bậc: áo cùng bộ + ít nhất 1 món khác = bậc giữa; từ 4 món cùng bộ của các bộ cao = bậc thần; còn lại là đồ khởi đầu. Màu nhấn đổi theo bộ, cánh và sáng vũ khí vẽ thành lớp riêng.
- Chỉ đổi hiển thị. Thử: 4 lớp đánh gõ thật, đi trong thành, không lỗi. Chưa đo FPS với bậc mới.
- Còn: ảnh đại diện, hình trong ô Nhân vật và màn chọn, áo lẻ dưới 2 món cùng bộ chưa đổi dáng áo.
- Main94 đã ghép ở commit d9bc3e7.
- V9.5 (Main95: canh.js 52672ee4, che-khuat.js cf68b653) đã vào `realm-luat/main92` và `choi/`, chỉ đổi hiển thị. Claude chưa chạy thử 19 cảnh trên bản ghép vì Codex đang đo FPS.
