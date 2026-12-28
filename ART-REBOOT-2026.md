# RUNEKEY — Tái thiết kế mỹ thuật (28/12/2026)
## Quyết định
V4 Depth chỉ là thử nghiệm camera và phối màu, **không đạt nghiệm thu mỹ thuật**: đổi màu không tạo bộ trang phục mới, vật phẩm mờ/nhem nhuốc, nét viền không đồng nhất. Tạm ngừng các chỉnh CSS hoặc đổi màu nhỏ lẻ. Không ghi đè game gốc, save thật, release, hay sprite hiện tại. Thiết kế mới hoàn toàn nguyên bản, không sao chép game trong video mẫu.

## Phân công theo thế mạnh và hạn mức
| Phụ trách | Trách nhiệm | Không làm |
|---|---|---|
| Gemini Pro — xưởng hình ảnh (chính, khoảng 60–70% khối lượng) | Art direction, concept từng lớp, sprite đứng/đi/đánh, icon trang bị/vật phẩm, cảnh/đạo cụ, hiệu ứng hình ảnh, mockup UI | Không thay luật, không chỉnh save, không sửa engine, không tự publish |
| Codex — giám đốc mỹ thuật + tích hợp/QA (20–30%) | Chốt visual system, review ảnh ở kích thước thật, kiểm tra atlas/alpha/căn chân/độ nét, nhập tài nguyên vào preview riêng, sửa CSS/render nhẹ, kiểm thử browser và báo lỗi có bằng chứng | Không tạo lại từng asset bằng nhiều lượt chat nếu Gemini có thể làm batch |
| Claude — kỹ thuật lõi (10–15%, chỉ khi cần) | BFS, collision, input/typing, hit timing, sprite rig/anchor, save/performance nếu có lỗi đã định danh | Không tạo ảnh, không thiết kế UI lại, không đổi cân bằng khi chưa có evidence |

## Chuẩn thị giác bắt buộc
- Pixel Fantasy hiện đại 2026: sáng, rõ, có chiều sâu, màu có chủ đích; nhìn ảnh 100% ở kích thước trong game, không chỉ zoom concept. Ưu tiên cụm pixel rõ, viền chọn lọc 1–2 px ở độ phân giải gốc; không dùng blur, nhiễu ảnh, bloom phủ toàn vật thể, đổ bóng làm chi tiết biến bẩn, gradient loang lổ. Ánh sáng cùng một hướng, mặt trước/biên tương phản rõ.
- Nhân vật/gear có silhouette riêng từng lớp; đồ cấp cao nâng hình khối, chi tiết, chất liệu, không chỉ đổi màu. Vũ khí và tay nắm phối hợp tự nhiên; biểu tượng Rune là một họ glyph nguyên bản, dễ đọc. Thứ tự chi tiết: silhouette → mảng lớn → điểm sáng nhỏ.
- Trang bị/icon: 64×64 hoặc 96×96 thiết kế gốc, hiển thị thử ở 32–48 px. Alpha trong suốt, centered, padding đều 6–10%, 1 món/ô, không chữ, không viền trang trí ảnh, không nền/khói. Phân biệt mũ, giáp, giày, găng, khiên, vũ khí, bùa, sách, bình, nguyên liệu và vàng bằng silhouette, không chỉ màu.
- UI sạch: bảng trắng ngà/xanh ngọc, chữ rõ; tối đa ba cấp hierarchy, tránh khung gỗ dày, icon nhem nhuốc, thông tin chồng lên cảnh. Khung gõ không che actor, chỉ hiện một mục tiêu/chỉ báo cần thiết. Tối ưu 1280×720, 1920×1080, cửa sổ hẹp.
- World: camera thấp gần, đường và vật thể thu nhỏ theo khoảng cách, vật che chỉ fade khi che nhân vật mục tiêu; bốn mùa và thời tiết nhẹ, không làm mất độ tương phản. FX tập trung tại điểm tác động, rune rõ trước/sau cast, khói/particle vừa phải; không làm tối cả màn hình.
- Tài nguyên: sprite PNG alpha chuẩn (nguồn), Codex đánh giá rồi đóng gói WebP lossless hoặc PNG phù hợp. Không ảnh nền lớn thừa; atlas ổn định; 60 FPS mục tiêu desktop, không cam kết nếu chưa đo. Không dùng nhạc/asset thương mại của game tham khảo.

## Lô G1 — Gemini làm ngay (chốt phong cách trước, không sản xuất hàng loạt)
1. Một contact sheet **4 bộ trang phục mới** Paladin / Berserk / Mage / Sage, cùng tỷ lệ và góc nhìn. Góc 3/4 như engine hiện tại, nét thật sự rõ. Mỗi lớp: silhouette mới, vũ khí & trang bị có đặc trưng, ít chi tiết lớn có thể nhận ra trong game, 2–3 chất liệu; không chỉ đổi màu mẫu cũ.
2. Một icon atlas 4×3: kiếm, rìu, trượng, sách rune, khiên, mũ, giáp, găng, giày, bùa, bình HP, ngọc rune. Mỗi ô tách biệt, nền trong suốt, 96×96 gốc. Xuất 12 PNG riêng hoặc atlas có tọa độ JSON chính xác.
3. Một mockup nguyên bản 1920×1080 cảnh làng và một mockup chiến đấu: HUD/mini map/khung gõ, màu sáng, camera thấp, nhân vật nổi bật. Không cần code ở vòng này.
4. Kiểm tra thumbnail trước giao: 4 lớp ở khoảng 120–160 px cao, icon ở 32/40/48 px. Xuất ảnh trước/sau, danh sách tệp + mô tả palette/góc ánh sáng. Nếu mockup không sạch, tự sửa.

## Lô G2 — chỉ sau khi Codex duyệt G1
- Sản xuất sprite đúng rig, dùng ảnh gốc như **tham chiếu hình học**, không đổi kích thước/cắt sai khung. Tệp hiện có trong `ban-thu/kiem-phim-assets/`: fig_base_{paladin=295×320,berserk=271×320,mage=229×320,sage=238×320}.webp; walk_base_* 920×330 (4 ô 230×330); atk_base_* 1944×272 (9 ô 216×272). Mỗi pose giữ đúng điểm chân/điểm tay, hướng, biên alpha. Đừng vẽ lại 900 asset khi G1 chưa được duyệt.
- Gửi ảnh nguồn/atlas riêng, manifest và bản preview. Chỉ nhập ở thư mục thử nghiệm `ban-thu/art-v5/`; không thay thế asset cũ. Nếu xuất sai kích thước, Codex yêu cầu sửa chứ không kéo giãn.
- Sau khi 4 class hoạt động ổn mới mở rộng gear tier, NPC, quái, biome và skill FX theo lô.

## Cổng kiểm thử
- G1 mỹ thuật: cùng palette/ánh sáng, sắc nét ở size thật, không viền trắng/đen bẩn, không chữ dư, không đè nhau. Codex so sánh 100% và thumbnail; đánh giá PASS/FAIL từng asset, yêu cầu Gemini sửa đúng asset lỗi.
- G2 kỹ thuật: đúng khung/frame/anchor, alpha, không rung hoặc nhảy nhân vật do crop, đi/đánh/đứng đồng nhất, không vô tình thay gear người chơi, không làm chậm tải. Chạy desktop/hẹp và typing tests. Đánh giá từng trường hợp, không nói đạt khi chưa test.
- Claude chỉ nhận ticket kỹ thuật cụ thể có reproduction + expected/actual. Codex chỉ nhập tài nguyên qua preview, kiểm tra GitHub commit, không force push, không publish release.

Đường dẫn hiện trạng: https://theodoichatpage.github.io/runekey/ban-thu/codex-depth.html?v=4
Kho: https://github.com/theodoichatpage/runekey
Đây là bản phân công thay thế các vòng mỹ thuật lẻ, giữ quy tắc an toàn hiện tại của LAM-CHUNG.md.
