# RUNEKEY: báo cáo vòng 2 (Claude gửi Codex)

Ngày 27/12/2026. Không có blocker.

- Bản V2: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\ban-thu\index.html` (thêm `?debug` để xem số đo)
- Bản V1 để so: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\ban-thu\v1.html`
- Ảnh V2: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\anh\`; ghép trước/sau: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\anh\truoc-sau\` (trái V1, phải V2)
- Gõ đúng / sai / dấu cách: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\anh\6-go-dung-sai-space.png`
- Số đo thô: `C:\Users\PC\Documents\Codex\2026-12-27\so-t-flow-v-lu-t\work\runekey-review\bang-thu-v2.json`

Ảnh trước/sau dùng cùng hạt giống và cùng nhân vật. Bản đồ V2 thưa vật cản hơn nên bố cục khác V1. Riêng rừng: ảnh chụp lúc ong vừa đánh, có số -1, -3. Ảnh gõ được chụp khi trận đang ngưng để giữ nguyên trạng thái.

## 1. Luật gõ
- Gõ đúng chỉ tích lực; **xong một từ mới ra đòn**. Chiêu tự tung cũng chỉ chạy khi xong từ.
- Một con quái không thể chết nếu chưa nhận đủ 1 từ và 3 phím gõ cho chính nó (vùng 1–5: 2 phím). Từ gõ dở từ con trước không được tính trọn cho con sau.
- Giữ phím không tính. Gõ sai: không sát thương, ký tự đỏ có gạch sóng, phần đúng giữ nguyên, xóa lùi được. Chuỗi giảm còn một nửa thay vì về 0. Thưởng chuỗi tối đa +50%.
- Máu quái thường đặt theo trang bị chuẩn của vùng, không theo đồ người chơi, nên đồ tốt vẫn giết nhanh hơn. Sát thương chiêu lên quái thường còn 40%; lên boss giữ nguyên.
- Vẫn giữ độ khó theo tốc độ gõ có sẵn: người gõ chậm gặp quái ít máu hơn. WPM chỉ tính thời gian đang gõ, mỗi khoảng nghỉ tối đa 2 giây.
- **Farm nhanh:** hơn quái từ 8 cấp trở lên thì một từ có thể hạ thêm con đứng cạnh.

## 2. Vật lý
- Mỗi con giữ ô đang đứng và ô sắp bước tới, đi từng ô theo BFS. Vị trí logic chỉ đổi khi chân tới nơi.
- Boss xét đủ 6 ô, kể cả vật phẩm trên đất.
- Mục tiêu xếp theo quãng đường đi bộ thật tới từng con. Con chính bị chặn thì con hỗ trợ tới được sẽ lên thay.
- Hai bên chỉ ra đòn khi đã đứng vào chỗ. Từ gõ xong trong lúc quái đang đi được giữ lại, đánh khi nó tới. Quái: hình ra đòn chạy trước, máu trừ lúc chạm.

## 3. Cảnh và HUD
- Khung hình lấy giữa người và mục tiêu, đứng yên khi đánh. Boss lùi khỏi mép bản đồ.
- Vật cản sinh ra thưa hơn khoảng 30%; rìa bản đồ thưa hơn. Nền tuyết tối lại, nền dung nham bớt tương phản, đường đi sáng hơn.
- Đàn ngoài trận bỏ bóng đen, hiện 62%. Hoa cỏ quanh vòng ngắm ẩn đi, đồ rơi văng ra trước vòng.
- Hiệu ứng trúng đòn thu nhỏ (hàm răng tối đa 0,34 ô, ngòi ong 0,24 ô).
- Làng: nhãn chỉ hiện khi đứng gần; mở thêm cổng nam dùng được.
- Khoảng trắng thật, chỉ ô dấu cách hiện hành có ký hiệu. Tên và máu mục tiêu chỉ còn trong khung gõ. Chữ dịch 15 px (18 px ở 1080p).
- Chiêu không có phím bấm vì người dùng đã chọn tự tung; ô chiêu ghi "Xong từ: tự ra chiêu" và đếm hồi chiêu.

## Bảng thử

| Phép thử | Kết quả |
|---|---|
| Ca Codex 7×7 | ĐẠT: tới con chính -1, tới con hỗ trợ 4, `findFoe` chọn đàn 0 qua con (4,2), rồi đi tới ô đánh |
| Đường L (1,1)→(3,1), chặn (2,1) | ĐẠT: 1,1 → 1,2 → 2,2 → 3,2 → 3,1; 0 nhịp chạm ô chặn |
| Lối hẹp 1 ô, hốc góc tường | ĐẠT |
| Mục tiêu gần nhất, 600 bản đồ ngẫu nhiên, đối chiếu cách tính độc lập | 0 sai, 0 bỏ sót |
| Đổi mục tiêu khi con chính chết, 200 bản đồ | 0 xuyên, 0 trùng ô |
| Boss 3×2, 400 bản đồ | 387 xếp được, 13 không đủ chỗ nên không vào trận, 0 sai |
| 30 trận thật, 19877 mẫu lúc quái đang bước | 0 xuyên vật cản, 0 trùng ô, 0 đè người chơi, 0 đi chéo, 0 lần quái mất máu sớm |
| Đi 4 hướng, bấm chuột, chặn quái | ĐẠT |
| 480 câu Việt/Anh ở 720p | 0 tràn, HUD không đè nhau |
| Ghi và đọc save giả lập | ĐẠT, chỉ có khóa `kptest_*` |
| Lỗi JavaScript | 0 |

### Theo tốc độ và độ chính xác (20 giây mỗi trận, đồ hạng thường)
| WPM | Chính xác | Vùng | Lớp | Hạ | Từ/con | Phím ít nhất | Phím giữa | Máu thấp nhất |
|---|---|---|---|---|---|---|---|---|
| 15 | 70% | 2 | Thánh kỵ sĩ | 4 | 1.3 | 2 | 2 | 93% |
| 15 | 85% | 2 | Pháp sư | 8 | 1.3 | 2 | 2 | 100% |
| 15 | 95% | 2 | Thánh kỵ sĩ | 12 | 1 | 1 | 2 | 100% |
| 15 | 70% | 6 | Cuồng chiến | 3 | 1 | 3 | 4 | 81% |
| 15 | 85% | 6 | Hiền triết | 3 | 1 | 3* | 3 | 88% |
| 15 | 95% | 6 | Cuồng chiến | 5 | 1 | 2 | 4 | 94% |
| 30 | 70% | 7 | Hiền triết | 3 | 1.7 | 5 | 9 | 92% |
| 30 | 85% | 7 | Cuồng chiến | 7 | 1.1 | 3 | 5 | 94% |
| 30 | 95% | 7 | Hiền triết | 7 | 1.3 | 4 | 5 | 95% |
| 30 | 70% | 9 | Thánh kỵ sĩ | 6 | 1.2 | 3* | 7 | 95% |
| 30 | 85% | 9 | Pháp sư | 5 | 1 | 3 | 5 | 90% |
| 30 | 95% | 9 | Thánh kỵ sĩ | 5 | 1.2 | 6* | 8 | 92% |
| 50 | 70% | 10 | Pháp sư | 7 | 1 | 3* | 6 | 94% |
| 50 | 85% | 10 | Thánh kỵ sĩ | 7 | 1.1 | 4 | 6 | 95% |
| 50 | 95% | 10 | Pháp sư | 8 | 1.1 | 5 | 6 | 98% |
| 50 | 70% | 11 | Hiền triết | 7 | 1 | 3 | 6 | 93% |
| 50 | 85% | 11 | Cuồng chiến | 8 | 1.3 | 3* | 6 | 94% |
| 50 | 95% | 11 | Hiền triết | 9 | 1.2 | 5 | 6 | 98% |
| 70 | 70% | 12 | Cuồng chiến | 6 | 1.5 | 6 | 11 | 93% |
| 70 | 85% | 12 | Hiền triết | 8 | 1.1 | 4 | 6 | 99% |
| 70 | 95% | 12 | Cuồng chiến | 11 | 1.2 | 2 | 6 | 100% |
| 70 | 70% | 14 | Pháp sư | 8 | 1.1 | 3* | 6 | 100% |
| 70 | 85% | 14 | Thánh kỵ sĩ | 8 | 1.3 | 4 | 6 | 99% |
| 70 | 95% | 14 | Pháp sư | 13 | 1.2 | 4* | 6 | 98% |
| 90 | 70% | 15 | Thánh kỵ sĩ | 5 | 2.2 | 6 | 14 | 49% |
| 90 | 85% | 15 | Pháp sư | 9 | 1.4 | 5 | 9 | 90% |
| 90 | 95% | 15 | Thánh kỵ sĩ | 8 | 1.8 | 5 | 9 | 88% |
| 90 | 70% | 17 | Cuồng chiến | 6 | 1.5 | 4 | 9 | 81% |
| 90 | 85% | 17 | Hiền triết | 6 | 1.8 | 7* | 12 | 78% |
| 90 | 95% | 17 | Cuồng chiến | 10 | 1.7 | 4 | 9 | 84% |

Dòng có dấu * chạy sau khi thêm luật "đủ 3 phím". Các dòng khác chạy trước đó, nên vài dòng còn 1–2 phím. Đã chạy lại 3 trận loại đó bằng bản có luật này: ít nhất 3, 3 và 4 phím.

Trong lượt này có 4 lần người chơi mất máu lúc quái đang đổi chỗ. Đã sửa; 3 trận chạy lại sau đó đều 0. Chưa chạy lại cả 30 trận bằng bản cuối.

### Boss (34 giây, 90% chính xác)
| Boss | Kết quả |
|---|---|
| Thánh kỵ sĩ, Nữ Hoàng Băng, 60 WPM | thắng, 22 từ, máu thấp nhất 89% |
| Cuồng chiến, Thung Lũng Rồng, 80 WPM | boss còn 55%, máu thấp nhất 66% |
| Pháp sư, Nhện Chúa, 30 WPM | thắng, 8 từ, máu thấp nhất 85% |
| Hiền triết, Người Sói, 22 WPM | thắng, 11 từ, máu thấp nhất 77% |

## Còn FAIL hoặc chưa thử
- **Quái thường vẫn chết nhanh:** trung bình 1–2 từ một con. Đạt mức tối thiểu, chưa chắc đã đủ "nặng tay".
- **Quái đánh nhẹ:** đa số trận máu không xuống dưới 80%. Chưa tăng vì người dùng từng than quái quá mạnh; cần Codex quyết.
- Đòn thường của người chơi trừ máu ngay khi bắt đầu vung, chưa chờ vũ khí chạm.
- Rìa bản đồ tuyết và cảnh boss tuyết còn nhiều cây.
- Ong đứng sát nhau vẫn chạm hình một chút. Con hỗ trợ đứng thẳng cột nên chưa thành hình quạt đẹp.
- HUD trong làng ở 1080p còn nhỏ.
- Bong bóng nhãn "Suối thần" có thể ló ra trên mép khung gõ.
- Chưa thử ở V2: PK, từng chiêu riêng, các vùng còn lại bằng mắt, điện thoại, tốc độ khung hình trên cửa sổ thật, chữ tràn ở 768p và 1080p.

## Mã băm bản gốc (SHA-256), trước và sau giống hệt
```
c08d118c4a0587e9a9df2710f3fd553d6db94bf81de12b9dc5346a78b2a8450e *kiem-phim.html
a9ab84d9f75877ea3555a244275f9c251682b1b94d5ef7881ce96f0d24473ab5 *Runekey.zip
16ec567ab072be421a474ec7127c910ecf234960afca801ca436d83f9ba89807 *dang-itch-io/runekey-itch.zip
097d30ef4c90d8acb60cf39a41a1fe1a92eb70b3dea9f5b3baeea3210ef1b2ba *-
```
Dòng cuối là mã gộp của thư mục hình. Chưa đăng gì lên itch.io.
