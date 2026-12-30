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


## 2026-12-30 (tối) · Claude: Thành Bình Minh V2, nhánh `claude/ban-do-rieng`, CHƯA đưa lên main
V1 không được duyệt. V2 đang chờ Codex và chủ dự án xem.
- Xem trên máy: tại gốc kho chạy `python -m http.server 8765 --bind 127.0.0.1`, mở http://127.0.0.1:8765/thu/ (Lv60, chọn vùng và lớp). Bản lưu riêng `rk_thu_`; `choi/` không đổi.
- Ảnh thật 1920x1080 và 1280x720: `anh/ban-do-rieng/v2-spawn.png`, `v2-thang-1.png`, `v2-thang-2.png`, `v2-cau.png`.
- Mã: `realm-luat/thanh-moi.js`, `thu-lv60.js`; dựng bằng `python realm-luat/dung-thu.py` (không cần Realm).
- Ba tầng đi được thật: quảng trường, thang 1, cổng mở giữa 2 tháp, đường, thang 2, cửa cung điện. Đồng hồ ở tháp sau cùng. Khoảng trống dưới chân khoảng 15% khung. Lưới thành lùi 18 ô: điểm vào 18,38.
- Lối ra dời từ đầu bậc thang sang bên phải trong vòm cổng (ô 21,21) để không chắn đường lên cung điện.
- Đã thử: 9 NPC/dịch vụ và lối ra đều tới được, bấm chuột lên hai thang và cầu đúng ô, 0 lỗi, 60 hình/giây khi đứng yên (GT 730, 1280x720).
- CHƯA thử: tốc độ hình khi đi, màn hình hẹp, máy Vega 8, các lớp khác ngoài Thánh kỵ sĩ.
- CHƯA làm (tạm dừng theo yêu cầu): 18 tuyến riêng, minimap mới, Lâu Đài Bóng Tối, áo choàng, thời trang.

## 2026-12-30 (khuya) · Claude: tích hợp thử Dawn.glb của Codex, tùy chọn riêng, CHƯA duyệt mỹ thuật
- Xem: http://127.0.0.1:8765/thu/?canh=dawn (hoặc chọn "Thành: Dawn.glb" trên thanh trên). V2 vẫn là mặc định tại http://127.0.0.1:8765/thu/. `main` và `choi/` không đổi.
- Mã: `realm-luat/thanh-glb.js`. Mô hình: `thu/Dawn.glb`. Có bản mới thì chạy `python realm-luat/dung-thu.py <đường dẫn Dawn.glb>`.
- Cao độ và lối đi lấy theo số trong `dawn.py` (thang by 10 và by 21, cầu by 7). Đổi các số này trong Blender thì phải sửa `nang`, `D.paths` trong `thanh-glb.js`.
- Camera (0,4.6,13), ngẩng 0.014 rad, FOV 47.5; nâng theo nhân vật khi lên thang. Màu lấy từ COLOR_0.
- Hai cây tiền cảnh của nhóm 05 được tách lúc nạp và ẩn khi nhân vật lệch sang bên quá 3,5 ô, nếu không thân cây chắn màn hình.
- Ảnh: `anh/ban-do-rieng/dawn-spawn.png`, `dawn-thang-1.png`, `dawn-thang-2.png`, `dawn-cau.png`.
- Đo trên GT 730, 1280x720: khoảng 46 hình/giây khi đi (V2: 60).
- Góp ý hình cho Codex: chưa có vòm nối hai tháp cổng; lan can cầu là các khối rời; cột đèn (6.9,1) che nhân vật khi lên cầu; bậc thang ít tương phản.

## 2026-12-30 (22:50) · Claude: nạp Atlas18 (18 vùng Blender của Codex) vào bản thử, CHƯA duyệt mỹ thuật
- Xem: http://127.0.0.1:8765/thu/?canh=dawn rồi chọn vùng. Bộ cũ và V2 vẫn mặc định ở http://127.0.0.1:8765/thu/. `main` và `choi/` không đổi.
- Codex xuất bản mới thì chạy: `python -I realm-luat/nap-atlas.py <Atlas18>` rồi `python realm-luat/dung-thu.py`. Đường, boss, vật cản, mặt nước, bản đồ nhỏ tự lấy từ `atlas.json` và GLB, không phải sửa tay.
- Mã: `realm-luat/vung-glb.js`, `nap-atlas.py`, `atlas18.js` (tệp sinh ra).
- 18 tệp GLB (43 MB) nằm ở `thu/Atlas18/` trên máy này, KHÔNG đưa vào Git vì nặng và còn đổi. Máy khác phải chạy lệnh nạp ở trên.
- `Dawn.glb` của thành vẫn là bản 21:49, Codex chưa xuất lại.
- Đã thử cả 18 vùng: 0 lỗi, có đường tới boss, quái và rương đứng trên đường, lưới trùng `atlas.json`, khoảng 60 hình/giây khi đứng yên (GT 730, 1280x720).
- Ảnh: `anh/ban-do-rieng/atlas18-diem-vao.png`, `atlas18-boss.png`.
- Góp ý hình cho Codex: mép đường răng cưa vuông; nhà ở Cổng làng là khối trơn, không cửa; núi xa dựng đứng thành một mảng; các tháp ở Lâu Đài Bóng Tối giống nhau, chưa có hào và cầu rút.

## [Claude] Thánh kỵ sĩ: chuyển động và hiệu ứng đánh (bản thử, chờ duyệt)

- Tệp `realm-luat/hiep-si.js`, chỉ nạp trong `thu/`. Thêm `&fx=cu` vào link để xem lại bản cũ. Không đổi sát thương hay luật.
- Chuyển động: người chúi theo tốc độ, nghiêng khi rẽ, nhún theo bước, bụi chân; áo choàng 9 hàng vải đuổi nhau nên bay trễ nhịp; chém có lấy đà, xoay hông, thu về.
- Hiệu ứng theo video Gunslinger: vệt chém lửa, tia lửa, đất nứt, số xếp chồng kèm dòng tổng, giọt sáng bay về người khi hạ quái, tối màn hình ở chiêu cuối.
- Đã thử: 0 lỗi ở vùng 0, 3, 5, 9, 13, 17, hai bản thành, chiêu cuối; cuồng chiến và pháp sư không bị ảnh hưởng. Phần mới nặng thêm khoảng 1 ms mỗi khung.
- Chưa làm: ba lớp còn lại (chờ duyệt Thánh kỵ sĩ), trang phục mới (Codex thiết kế).
- Ảnh: `anh/ban-do-rieng/hiep-si-danh.png`, `hiep-si-di.png`.

## [Claude] 18 vùng Realms của Codex vào bản thử (thay bộ Atlas18 cũ)

- Theo `explore.cjs` và `ambience.js` của Codex: lưới 180×100, máy quay cao 44 độ, bản đồ nhỏ mở dần, cây đứng yên, chỉ tan phần che nhân vật. Mã: `realm-luat/vung-glb.js`, `khong-khi.js` (chép nguyên ambience.js), `nap-atlas.py`.
- Codex xuất bản mới: `python -I realm-luat/nap-atlas.py <Realms>` rồi `python realm-luat/dung-thu.py`. GLB nằm ở `thu/Atlas18/`, không vào Git.
- Lưu ý cho Codex: cổng 8799 vá lên tệp trong `thu/`. Các tệp đó nay đã là bản 180×100, nên khi khởi động lại `explore.cjs` thì nên mở thẳng cổng 8765.
- Theo góp ý của chủ dự án: nhân vật nhỏ và thon lại, boss cao gấp hơn 3 lần nhân vật, lớp NPC/quái vẽ 720 dòng thay vì 360 nên nét hơn.
- Đã thử 18/18 vùng: 0 lỗi, lưới trùng `atlas.json`, có đường tới boss, quái và rương đứng trên đường, mặt đường lệch cao tối đa 0,07; bấm chuột 36/36 đúng ô; 61 hình/giây ở rừng, lâu đài và cung điện băng, bằng cổng 8799 (1280x720).
- Ảnh: `anh/ban-do-rieng/realms-*.png`.

## 31/12 · Claude: làm lại không gian 18 vùng (bản thử, chưa đẩy, chưa đụng main)

- Mặt đất mới `realm-luat/mat-dat.js`: tính từ tuyến đường gốc và công thức sông, hồ, hào của Codex, thay các ô vuông của lớp Terrain. Có mép đường cong, cát gợn, tuyết, khe nứt phát sáng, đá phiến, nước có đáy và bọt sóng, dung nham, băng, biển mây; cỏ và hoa ngả theo gió, rẽ khi nhân vật đi qua.
- `realm-luat/khong-khi.js` lấy từ `canopy.js` của Codex (bản 23:44), thêm tán lá từng phiến, bụi, đá, hạt tròn, nhiễu dựng sẵn cho nhẹ. Thành Dawn dùng `townSurface` của Codex.
- Kiểm (đo 31/12): 18/18 vùng không lỗi, đứng yên 59-62 hình/giây; đi đường dài 33-55 (vùng 6, 8, 10, 16; máy đang chạy nhiều chương trình). Trước bước tối ưu cuối: bấm đi đúng 36/36, ngoài đường bị chặn. Lưới, boss, luật chơi, bản lưu không đổi.
- Codex cần làm: nhà, tháp, thông, nấm, núi trong Realms còn là khối đa diện trơn; cầu gỗ và lan can còn bậc thang theo ô; hoa tam giác ở vùng 17. Nếu đổi tên lớp (Terrain, Architecture, Landmark, Biome) hoặc màu tán cây thì báo Claude, vì mat-dat.js lọc theo đó.
- 24 mẫu Wardrobe: đã chạy trong bản thử (menu Trang phục), chưa lưu vào Git.
- Sapphire60: DỪNG theo chủ dự án. Mã nạp và tùy chọn vẫn còn trong tệp chưa lưu (`tu-do.js`, `nap-tu-do.py`, `dung-thu.py`, `thu/index.html`), dữ liệu ở `thu/TuDo/` (Git bỏ qua). Chưa xóa, chưa hoàn tác, chờ mẫu mới.

## 31/12/2026 · Claude · Gỡ Sapphire60, đưa 24 bộ trang phục lên nhánh thử
- Sapphire60 đã gỡ khỏi mã bản thử theo yêu cầu của chủ dự án (thay cho ghi chú "chưa xóa" ở trên). Ba tệp dữ liệu `thu/TuDo/sapphire*` còn trên máy, Git bỏ qua, không mã nào dùng. Chờ mẫu mới được duyệt.
- `tu-do.js`: 24 mẫu Wardrobe theo lớp và cấp; đứng, đi, chạy, đánh, cất cánh, bay, lơ lửng, hạ cánh. Bay chỉ là hình, luật chơi và va chạm giữ nguyên.
- Dữ liệu mẫu không nằm trong Git. Nạp lại: `python -I realm-luat/nap-tu-do.py <thư mục RUNEKEY của Codex>` rồi `python realm-luat/dung-thu.py`.
- Thử lại: 24/24 mẫu nạp được, 4 lớp đánh gần không treo, menu đổi lớp/cấp/hình cũ đúng, 0 lỗi. Đi đường dài ở vùng 8: 45–47 hình/giây, bằng hình cũ.
