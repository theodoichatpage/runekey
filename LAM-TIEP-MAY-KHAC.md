# Runekey – làm tiếp trên máy khác

Nhánh: `handoff/bo-suoi-4huong-3112`. Không đẩy thẳng vào `main`.

## Chạy bản thử
Cần Node.js. Trong thư mục kho:

    git clone -b handoff/bo-suoi-4huong-3112 https://github.com/theodoichatpage/runekey.git
    cd runekey/realm-luat
    node phuc-vu.cjs "" 8743

Mở `http://127.0.0.1:8743/ban-suoi.html?lop=archer&buoc=12&cap=60`.
`lop`: paladin, berserk, mage, sage, archer. `cap`: 1–60. `buoc`: 0–12 (12 bước Bờ Suối). `en=1`: tiếng Anh.
Bản thử có bộ nhớ riêng trong trang, không đụng nhân vật đã lưu của game chính.
Máy chủ lấy cảnh từ `choi/`. Muốn dùng thư mục Realm mới của Codex: `node phuc-vu.cjs <đường dẫn Realm> 8743`.

## Dựng lại (Python 3, `pip install pillow numpy`)
Chạy trong `realm-luat/`:

    python ghep.py ../nguon-codex      # luật + cảnh → ban-rieng.html, _thu.html
    python -X utf8 ghep-xoay.py        # nhân vật 2D → _xoay.html, ban-xoay.html
    python -X utf8 ghep-suoi.py        # Bờ Suối và các vùng → canh-suoi.js, ban-suoi.html
    cd xoay && python -X utf8 mon27.py ../xoay-mon [lớp…]   # hình tách món, 4 hướng, bước chân (~1 phút/lớp)
    python canh-sach.py                                     # gọt mẩu thừa ở lớp cánh, chạy sau mon27.py
    cd .. && python -X utf8 ghep-suoi.py                    # nối lại vào game (nhan-vat.js)
    python -X utf8 xoay/xemmon.py <thư mục>                      # xem nhanh ghép chéo món

## Có gì
- `nguon-codex/Pixel2027/`, `nguon-codex/NhanVat/`: ảnh gốc của Codex (`.png.b64`): nghiêng phải, trước, lưng, trái. Mã dựng tự đọc các tệp này khi máy không có thư mục gốc.
- `realm-luat/vung-xa.js`: núi, chân trời, màu riêng từng vùng. `suoi-12.js`, `nui-suoi.js`: Bờ Suối.
- `realm-luat/xoay/nguon.py`, `mon27.py`: đọc ảnh các hướng, tách món.

## Đã xong
- Bờ Suối V2; các vùng còn lại đã có núi, chân trời, cây mới. Va chạm 18 vùng giống bản cũ.
- 5 lớp Pixel2027 chơi được, gồm Cung thủ.
- Đi 4 hướng, chân bước theo quãng đường, 6 món thay riêng từng món (`xoay/mon2d.js` → `nhan-vat.js`, hình ở `xoay-mon/`). Nút **Thay đồ** bên trái màn hình bản thử: chỉ đổi hình, không đổi chỉ số. Đặt `window.MONTAT=1` để so với cách vẽ cũ.

## Còn dở
- Pháp sư đi trái đã có bảng riêng `mage-trai` (đủ 6 bậc); cả 5 lớp đủ 4 hướng.
- Lưới đo FPS ngoài Bờ Suối chưa làm hết.
- Lưng Paladin phải lật ngang từng ô (mã đã làm) để kiếm ở bên phải, khiên bên trái.
- Các vùng ngoài Bờ Suối mới đo FPS vùng 7 (Rừng): 50,5 → 52,8 FPS trên Vega 8, 1280x720.

## Giữ nguyên
Luật gõ, sát thương, va chạm, chỉ số, bản lưu. Không sửa tay `choi/`.

## Môi trường các vùng (31/12)
- `realm-luat/moi-truong.js`: gió theo đợt, cỏ dày thưa và rẽ theo chân, bóng mây, tuyết nhiều lớp, dấu chân (tuyết, cát, bùn, đường đất). Thêm `&canh=0` vào link để so với bản cũ.
- `che-khuat-suoi.js` do `ghep-suoi.py` sinh từ `main92/che-khuat.js`: mỗi vật che giữ một tấm riêng, hết nghẽn khi nhiều quái đứng sau vật cảnh.
- FPS trung bình, 1280×720, Vega 8, mật độ quái gốc (tắt → bật): Suối 49,8 → 51,1; Rừng 47,2 → 46,2; Sa Mạc 52,7 → 48,7; Núi Tuyết 25,8 → 37,0 (đã gồm sửa vật che).

## Nhảy tung chiêu và kén lột xác (31/12)
- Nằm trong `xoay/mon2d.js`, hiệu ứng kén của Codex ở `xoay/ken-codex.js`. Chỉ đổi hình; giờ trúng đòn, vị trí, bản lưu giữ nguyên.
- Kén chạy khi `gainXp` vượt mốc 6, 16, 28, 45, 60. Đồ khởi đầu lớn theo bậc; món nhặt giữ hình của chính nó.
- Thử: **Thay đồ** → **Lên 1 cấp** (không có kén) hoặc **Lên bậc kế** (có kén). Mở link với `&cap=44` cho nhanh.

## Tầm đánh và mật độ quái (chủ dự án yêu cầu)
Sửa trong `realm-luat/ghep-suoi.py`, tìm "tầm đánh rộng hơn".
- Tầm khai chiến (ô): Cung thủ 5, Pháp sư và Hiền triết 4, Thánh kỵ sĩ và Cuồng chiến 3 (trước đây mọi lớp là 2). Chỗ đứng đánh ở nơi trống: Cung thủ 4, hệ phép 3–4, Thánh kỵ sĩ 2, Cuồng chiến 1.
- Quái đã ở gần thì không lùi ra. Có cây, đá chắn thì đứng gần hơn hoặc chưa khai chiến.
- Mỗi đàn hiện tối đa 6 con (trước 4), nhiều đàn hơn. Sát thương từng con và số con ra đòn mỗi lượt giữ nguyên.
- Chiêu lan trúng cả 6 con đang hiện.
- FPS 1280x720, Vega 8, đang gõ đánh: Rừng 55 quái 46,2; Núi Tuyết 73 quái 47,2.

## HUD, kén, vật phẩm và Núi Tuyết (31/12)
- HUD và thanh EXP của Codex: `realm-luat/hud-moi.js`; kén mới: `realm-luat/xoay/ken-codex.js`. Cả hai lấy từ nhánh `codex/bang-tuyet-hud-3112` (7f20965).
- `realm-luat/vat-moi.js`: rương nẹp sắt, rương quý, giếng, thương nhân, Tiên Rừng vẽ hạt pixel; phủ tuyết, cát, rêu, tro theo vùng. Cũng trong tệp này: thông, vách đá, cụm băng của Núi Tuyết và Cung Điện Băng. Vị trí, va chạm, cách tương tác giữ nguyên.
- Thêm `&vat=0` vào link để so với cảnh cũ.
- Đo xen kẽ, Núi Tuyết 73 quái, cùng điều kiện máy: cảnh cũ 31,9 và 31,5 FPS (p95 60,3 và 73,1 ms), cảnh mới 31,5 FPS (p95 72,1 ms). Lúc đo máy đang chạy UltraViewer và trình duyệt khác nên số thấp hơn lượt trước.
- FPS vẽ thật (đếm theo `CAM.last`, không phải rAF), 1280x720, Vega 8, đang gõ đánh: Rừng 55 quái 36,9 FPS trung bình, p95 54,3 ms; Núi Tuyết 73 quái 28,0 / 35,9 / 39,2 FPS, p95 97,2 / 61,1 / 48,8 ms (3 lượt). Tắt HUD mới: 36,7 và 36,7 FPS, p95 58,3 và 54,9 ms.
- Đứng yên không đánh: vẽ 52,6 đến 52,9 khung mỗi giây trên 53,1 đến 53,9 rAF.
- Mốc chặn 30 ms trong `camFrame` không áp dụng: `region` của cả 18 vùng là 0, nên dùng mốc 12 ms. Không cần sửa.
- Va chạm 18 vùng: 0 quái kẹt, 0 quái ngoài tầm tới. Lưới va chạm vùng 9 đến 17 giống hệt khi tắt cảnh mới.

## Font chữ (chủ dự án chốt, không đổi)
- Toàn game dùng XFVN Bynex Regular và Bold, nhúng sẵn trong trang (`PixelFont`, `PixelBold`). `realm-luat/font-game.js` tự đổi mọi kiểu chữ khác về font này, kể cả HUD ghép sau. Không thêm Segoe UI hay Consolas.

## Núi Tuyết V4 (31/12)
- Thông và vách đá của Codex: `realm-luat/vat-v4.js` (nạp trước `vat-moi.js`). Mặt tuyết pixel, sỏi, bụi quả đỏ: `TUYET.DAT`, `TUYET.vun` trong `vat-moi.js`. Ánh sáng, nền trời: khối "Núi Tuyết" trong `ghep-suoi.py`. Màu núi xa: vùng 11 trong `vung-xa.js`.
- Máy quay đứng thì nền 3D vẽ lại mỗi 31 ms, người và quái vẫn vẽ mỗi khung. Tắt để so: `&giu=0`. Tắt cây đá V4: `&alpine=0`. Về cảnh cũ: `&vat=0`.
- FPS vẽ thật, 73 quái, đang gõ đánh, 1280x720, Vega 8, máy rảnh: cảnh mới 54,9 (p95 18,3 ms), tắt giữ nền 55,0 (18,2), cảnh cũ 55,2 (18,3). Màn hình tối đa khoảng 55. Lúc máy bận chương trình khác, cảnh trước V4 từng xuống 29,8 (p95 84,4).
- Lưới va chạm vùng 9 đến 17 không đổi.

## Phế tích, đường mòn, cỡ quái, trang soát tỷ lệ (31/12)
- `realm-luat/phe-tich.js` (Codex, db68ceb): 8 nhánh đường và cổng, tháp đổ ở Núi Tuyết. Đường vẽ ở `TUYET.duong` trong `vat-moi.js`. Tắt để so: `&relics=0`. Mọi nhánh đi được, quái và boss đều tới được.
- Cỡ quái theo loài: bảng `CO` trong `ghep-suoi.py`, tính bằng số lần chiều cao người (người cao 2,016 ô). Boss cao 3,6 ô. Chỉ đổi hình vẽ, không đổi máu, sát thương, ô đứng.
- Vật cao che cả quái ở xa phía sau, mọi vùng: dòng "vật cao che cả quái" trong `ghep-suoi.py`.
- Vào thẳng một vùng: thêm `&vung=11` (0 đến 17).
- Trang soát tỷ lệ: `ban-suoi.html?qa=1&lop=mage&cap=60&vung=11`, mã ở `realm-luat/qa.js`. Số dưới chân là chiều cao so với hero: NPC người lớn 0,96, em bé 0,68. Cỡ chung nằm ở `VAT.NGUOI`, `VAT.CAO` trong `vat-moi.js`, dùng cho làng, vùng đánh và trang này.
- Ảnh NPC và vật phẩm mới luôn lấy từ `choi/kiem-phim-assets/`, kể cả khi máy chủ chạy với thư mục Realm.
- FPS sau khi đổi cỡ quái, đang gõ đánh, 1280x720, Vega 8, máy còn chạy chương trình khác: Rừng 56 quái 53,2 (p95 20,7 ms); Núi Tuyết 41 quái 52,8 (p95 19,3 ms). Lượt đo trước lúc máy bận hơn: 52,3 và 48,1.

## Sửa lỗi gõ mà không ra đòn (31/12, Claude máy hai)
- Lỗi: con đầu đàn bị đồng đội chiếm chỗ, `placeFight` chọn lại đúng ô đó mãi, `RDY()` không bao giờ đúng nên đòn không tung ra (đo được 24 và 29 giây ở vùng 16 và 5). Đàn 6 con nên dễ gặp hơn.
- Sửa trong `ghep-suoi.py`, tìm "sửa kẹt đòn": khi bị chặn 0,35 giây thì chọn ô trống gần nhất tới được, có tính đồng đội. Sát thương, tầm đánh, luật gõ giữ nguyên.
- Thử: 18 vùng, 5 lớp, 2 boss, không còn kẹt; các lần chờ trên 1,5 giây còn lại trùng lúc máy đứng hình do chạy nhiều trình duyệt. Hàm thử cũ `LOGIC()` không chạy được trong `ban-suoi.html` (thiếu `ISO_S`), chưa sửa.

## Dựng map giống hình vẽ 100% (31/12, việc đang làm)
- Chủ dự án yêu cầu: lối đi và công trình nổi bật trong game phải giống hình vẽ. Hình vẽ: `choi/atlas-dawn/00.jpg` đến `17.jpg`, `18.jpg` là Thành Bình Minh.
- Khuôn đo: `realm-luat/khuon-ve/khuon.json`, có vùng 06, 07 và 18. Tọa độ tính theo % của hình; `duong` là lối đi, `cau` là cầu và bậc thang, `nuoc` là dòng nước, `moc` là [tên, x, y, rộng, cao]. Đổi sang lưới: x*90/100, y*50/100. Các vùng khác phải đo như vậy trước khi dựng.
- Tình trạng ở bản này: **Bãi San Hô (06) và Thành Bình Minh (18) đã theo hình vẽ**, kiểm bằng cách vẽ lưới đi được đè lên hình. Bãi San Hô còn khối núi tiền cảnh che gần nửa màn hình ở ô 8,15. Các vùng còn lại chưa khớp, tuyến đường vẫn là gõ tay.
- Thành: khuôn và cảnh ở `DawnQuay` trong `vung-xa.js`; NPC, lối ra ở `THANH` trong `noi-canh.js`. Phần cắt hình bóng (`che-khuat-suoi.js`) tô từng nhóm 256 tam giác, nên công trình nhiều chi tiết không còn làm giật khi đi.

### Phân công 01/01/2027 (mỗi vùng một bên làm, Claude nghiệm thu và ghép)
| Bên làm | Vùng | Nhánh |
|---|---|---|
| Codex Chrome, nhóm A | 07 (xong, chờ đẩy), rồi ghép cầu và nhà phố ở 18 | `art/web-rung-theo-hinh`, `art/web-thanh` |
| Codex Chrome, nhóm B | 00, 01, 02, 03, 04, 05 | `art/web-nhom-b` |
| Codex Chrome, nhóm C | 13, 14, 15, 16, 17 | `art/web-nhom-c` |
| Codex trên máy hai | 08, 09, 10, 11, 12, rồi sửa núi che ở 06 | `art/pc2-nhom-d` |
| Claude | 18, nghiệm thu, ghép | nhánh chung |

Quy tắc cho mọi bên:
1. `git fetch`, tách nhánh từ `origin/handoff/bo-suoi-4huong-3112`. Không đẩy vào `main`, không ép đẩy, không sửa vùng của bên khác.
2. Từng vùng một: đo hình `choi/atlas-dawn/NN.jpg` thành khuôn (đường, cầu, nước, công trình), lưu `realm-luat/khuon-ve/NN.json`, rồi dựng theo cách của vùng 06. Lối đi bám đúng hình, công trình nổi bật đủ, đúng chỗ, đúng cỡ, không bị cây che.
   **Bắt buộc vẽ ảnh trước, dựng sau.** Không tự nghĩ cảnh trực tiếp trong mã. Hình `NN.jpg` là chuẩn bố cục. Với mỗi công trình nổi bật, vẽ thêm một ảnh pixel ở đúng góc máy quay của game (sau lưng nhân vật), lấy hình dáng và màu từ `NN.jpg`; lưu `realm-luat/khuon-ve/NN-<ten>.png`. Dựng theo ảnh đó, chụp trong game cùng góc, đặt cạnh ảnh vẽ, còn lệch thì sửa tiếp. Nếu công cụ không vẽ được ảnh thì cắt phóng to phần công trình trong `NN.jpg` làm chuẩn và ghi rõ.
3. Để tránh xung đột: mã mới của vùng đặt trong tệp riêng `realm-luat/vung-ve/NN.js`; ở tệp chung chỉ thêm dòng gọi. Không commit tệp dựng ra (`canh-suoi.js`, `ban-suoi.html`, `nhan-vat.js`, `che-khuat-suoi.js`, `choi/`), Claude dựng lại khi ghép.
4. Đạt khi: `node check-expedition.cjs` qua, mở vùng không lỗi, từ điểm vào đi được tới boss, không vật nào che nhân vật.
5. Mỗi vùng xong thì commit và đẩy ngay, kèm `realm-luat/nghiem-thu/NN-loi-di.jpg` (ô đi được thật đè lên hình) và `NN-so-sanh.jpg` (ảnh vẽ bên trái, chụp trong game bên phải, cho từng công trình).
6. Giữ luật chơi, sát thương, bản lưu, góc máy quay; chỉ pixel art; font XFVN Bynex.
7. Lối đi đúng hình nhưng phải đủ rộng để di chuyển thoải mái (chủ dự án chê bản đầu của Bãi San Hô quá hẹp). Mẫu: `art/pc2-rung-3112` commit `07198ab` nới đường cát, cầu và đoạn cua từ 713 lên 1.215 ô, bài kiểm `verify-chart.cjs`.
8. Thành Bình Minh: chủ dự án chọn bản Codex máy hai (`c02e39f`) làm nền, đã ghép vào nhánh chung. Cầu đỏ cong, cầu đá, nhà và phố chợ rõ hơn lấy từ bản Claude ở commit `f853d85` (`vung-xa.js`, `DawnQuay`), Codex Chrome nhóm A đưa sang, giữ nguyên lối đi rộng.
9. Máy Cloud không có GPU nên không chấm FPS ở đó, đừng cắt chi tiết vì FPS Cloud; Claude đo trên máy thật, cần ít nhất 30.
10. Công trình nên dựng theo cách của nhóm C: `realm-luat/vung-ve/ve.js` (`khoiVe`) lấy màu và dáng thẳng từ ảnh vẽ nền trong suốt `khuon-ve/NN-<ten>.png` rồi dựng thành khối 3D. Mẫu đạt: 14, 16. Không dùng đá đa giác trơn, thác phẳng. Đã ghép: 13-16 (57-59 FPS khi đi), 08 (59 FPS, còn thô, nhóm D sửa).

- Nút "Bản đồ" trong `thu-vung.html` chỉ hiện hình vẽ, không chứng minh địa hình đã đúng. Muốn nghiệm thu thì vẽ lối đi thật đè lên hình.
- Người làm tiếp ở máy hoặc tài khoản khác: bắt đầu từ nhánh `handoff/bo-suoi-4huong-3112`, là bản mới nhất. Codex trên máy hai dựng ở nhánh `art/pc2-rung-3112`, xong từng vùng thì đẩy; Claude thử rồi ghép vào nhánh này. Không để hai bên cùng sửa một vùng.
- Bản này đã ghép Codex đến ca9e511 (18 vùng đường mới, tầm Cung thủ 8 ô). Chỉ giữ một bản sửa kẹt đòn (`placeFight(M,q,kin)`). Trang chọn vùng: `thu-vung.html`.
- Thử: máy tự đánh ở 18 vùng, 5 lớp xen kẽ, không lỗi, chờ lâu nhất dưới 1 giây. Bãi San Hô bản mới: 28,4 FPS khi đang đánh, p95 81 ms (GT 730, 1280x720), trước đó Codex đo 5,1.

## Game chính (choi/) đã có các thay đổi của bản thử (31/12)
- Dựng game chính: trong `realm-luat/` chạy `python -X utf8 dong-goi-chinh.py`. Lệnh này lấy đúng mã của bản thử, bỏ công cụ thử, ghi ra `choi/`. Không cần thư mục Realm. Không sửa tay `choi/`.
- Chơi: trong `choi/` chạy `python -m http.server 8746`, mở `http://127.0.0.1:8746/`. Nhân vật lưu trong trình duyệt của từng máy, không theo Git; muốn mang sang máy khác thì lưu ra file rồi nạp lại.
- Khác bản thử: đồ thường và ô trống mang dáng theo cấp nhân vật (mốc 6, 16, 28, 45, 60); đồ bộ và huyền thoại giữ dáng riêng. Nhân vật lưu từ trước khi có Cung thủ mở được bình thường.
- Quy trình: sửa bản thử, chạy thử, dựng `choi/`, đẩy cả hai lên nhánh này. Xong phần nào đẩy phần đó. Luôn `git fetch` và gộp trước khi đẩy.
- Chưa đẩy vào `main`, nên link chơi công khai vẫn là bản cũ.

## Câu mở đầu cho Claude ở máy khác
> Tải https://github.com/theodoichatpage/runekey, chuyển sang nhánh handoff/bo-suoi-4huong-3112, đọc LAM-TIEP-MAY-KHAC.md và MAY-THU-HAI.md rồi làm tiếp. Không đẩy vào main, không ép đẩy.

Quy ước của chủ dự án: trả lời tiếng Việt; mọi thứ là pixel art; font chỉ dùng XFVN Bynex; Codex lo hình và duyệt, Claude lập trình; không đổi luật gõ, sát thương, va chạm, bản lưu khi chưa được yêu cầu.
