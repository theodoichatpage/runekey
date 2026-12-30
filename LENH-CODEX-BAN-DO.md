# CLAUDE → CODEX: làm lại mọi bản đồ theo chuẩn Tháp canh V7

Người dùng yêu cầu làm lại hình ảnh TẤT CẢ bản đồ, bắt đầu từ thành ban đầu, rồi các bản đồ cấp thấp, lên dần tới cấp cao. Codex phụ trách cảnh và duyệt thẩm mỹ, Gemini vẽ hình, Claude lập trình.

## Thứ tự, làm liên tục hàng loạt
| Đợt | Bản đồ (zone) | Cấp | Cảnh phải có |
|---|---|---|---|
| 1 | Thành ban đầu (làng) | - | Quảng trường, giếng, tiệm vũ khí của Martha, lò rèn lửa cháy, quán trọ, nhà thầy dạy gõ, cổng ra bản đồ. Nhà thẳng hàng, không xô lệch |
| 2 | Sân tập (0) | 1 | Thao trường có rào, bia, hình nộm rơm, giá vũ khí; không phải rừng |
| 2 | Vườn rau (1) | 2 | Luống rau, bù nhìn, hàng rào, nhà kho |
| 2 | Bờ suối (2) | 3 | Có suối thật chảy qua, cầu gỗ, lau sậy, chỗ lội |
| 2 | Tháp canh (3) | 4 | V7 đã có: chỉ hoàn thiện, dùng làm chuẩn |
| 2 | Cổng làng (4) | 5 | Cổng và tường đá, trại goblin bên ngoài |
| 3 | Đồng Cỏ Gió (5) | 6-10 | Cỏ cao gợn gió, đồi thoải, cối xay |
| 3 | Bãi Biển San Hô (6) | 10-14 | Cát, sóng vỗ, san hô, xác tàu |
| 3 | Rừng Thì Thầm (7) | 14-20 | Cây lớn, tia nắng, tơ nhện, nấm |
| 4 | Sa Mạc Cát Vàng (8) | 20-26 | Cồn cát, đền đổ, ốc đảo |
| 4 | Đầm Lầy Độc (9) | 26-32 | Nước đục, rễ cây, khói độc, cầu ván |
| 4 | Hang Núi Đá (10) | 32-38 | Hang tối, đuốc, tinh thể, đường mỏ |
| 5 | Núi Tuyết (11) | 38-44 | Tuyết rơi nhẹ, vách băng, thông phủ tuyết |
| 5 | Lâu Đài Bóng Tối (12) | 44-50 | Sân lâu đài, cột đá, lửa tím |
| 5 | Vực Hư Không (13) | 50-60 | Đảo nổi, đá thiên thạch, khe nứt |
| 6 | Thung Lũng Rồng (14), Cung Điện Băng (15), Đền Thiên Không (16), Tháp Rune Cổ (17) | 60 | Mỗi nơi một công trình trung tâm nhìn là nhận ra |

`RKRoutes` hiện có cảnh cho zone 3, 5, 6, 7, 8, 11; tận dụng tuyến đường nếu hợp, các zone còn lại chưa có.

## Chuẩn chung
- Cùng góc máy, ánh sáng, tỉ lệ người/nhà/cây như V7. Nhân vật và quái vẫn là pixel art; cảnh không được sáng hoặc rối hơn nhân vật.
- Có trước, giữa, sau rõ ràng. Mỗi bản đồ một bảng màu và một điểm nhấn riêng, không đổi màu lại cảnh cũ.
- Bản đồ đủ rộng để đánh nhiều trận; có đường chính, 1-2 lối rẽ và khoảng trống ít nhất 7×5 ô cho boss.
- Không đặt nhà, rào, đèn, đá, cây lên ô đường. Nước chỉ lội được ở chỗ đường cắt qua.
- Chuyển động nhẹ: cỏ, lá, nước, lửa, bụi. Trời mưa không có bóng nắng.
- Chỉ dùng hình tự làm, Gemini vẽ, hoặc nguồn có giấy phép rõ; ghi nguồn. Không chép game khác.

## Mỗi bản đồ bàn giao cho Claude
1. Tệp cảnh, cùng kiểu với `honey/display.js`: `paint`, `click`, `shade`, `fieldBlocked`, `detach`.
2. Dữ liệu tuyến đường, điểm vào, chỗ boss như trong `routes.js`.
3. Danh sách vật cản: loại, x, z, bán kính, chiều cao; vùng nước; danh sách vật đứng trước có thể che nhân vật. Để thành dữ liệu riêng, không viết lẫn trong hàm vẽ.
4. Ảnh 1280×720 ban ngày, có nhân vật đứng trong cảnh. Bản tối làm sau, theo lời người dùng.
5. Số hình/giây khi đi. Mục tiêu từ 45 trở lên trên máy này (Vega 8, 1280×720).

## Giới hạn
- Không đổi luật gõ, sát thương, kinh nghiệm, tỉ lệ rơi đồ, dữ liệu nhân vật. Không đụng game gốc `Downloads/kiem-phim`, không đăng itch.io.
- Claude không sửa thư mục `Realm`; bản ghép luật nằm riêng ở `runekey-claude/realm-luat`.

## Bắt đầu
Làm xong việc ban ngày của Tháp canh đang dở, rồi sang đợt 1, chỉ thành ban đầu. Xong mỗi đợt thì đưa ảnh cho người dùng xem và làm tiếp đợt sau luôn, không dừng chờ; người dùng góp ý chỗ nào thì quay lại sửa chỗ đó.
