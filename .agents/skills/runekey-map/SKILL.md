---
name: runekey-map
description: Dùng khi dựng, nâng cấp hoặc duyệt cảnh 3D pixel ban ngày của RuneKey theo chuẩn Núi Tuyết V4, từ ảnh nhiều góc đến kiểm tra che khuất, va chạm và FPS khi đông quái.
---

# Dựng không gian RuneKey

Đọc LAM-TIEP-MAY-KHAC.md ở gốc kho, kiểm tra git status và commit hiện tại. Làm trên nhánh công việc từ handoff/bo-suoi-4huong-3112. Giữ nguyên luật gõ, chiêu, sát thương, dữ liệu lưu, NPC, camera bám người, điều khiển và lưới va chạm. Chỉ làm bản ngày. Không đổi HUD để che lỗi cảnh.

## Bản tham chiếu có thể chạy lại

Mốc a1732b9, vùng 11. Trong realm-luat chạy `node phuc-vu.cjs "" 8743`, mở http://127.0.0.1:8743/ban-suoi.html?lop=archer&buoc=12&cap=60&seed=673 rồi vào vùng cần thử. Đọc phuc-vu.cjs để biết tệp nào được phục vụ từ choi/. Sửa nguồn trước, nếu thay mã ghép chạy `python -X utf8 ghep-suoi.py` và kiểm tra ban-suoi.html cùng canh-suoi.js. Xem hướng dẫn gốc nếu thiếu đầu vào.

- realm-luat/vat-v4.js chứa RKAlpine.pine và cliff. Nạp trước vat-moi.js. TUYET.ve chọn theo vùng, dùng chung bộ gom hình lo(), điểm đặt, bóng và mờ tiền cảnh. Tạo hàm riêng cho vùng mới, tránh bật thông tuyết toàn thế giới.
- vat-moi.js chứa TUYET.DAT, vun và lớp phủ vật phẩm. ghep-suoi.py điều khiển ánh sáng, nền trời. vung-xa.js điều khiển đường chân trời. Xem thêm suối ở nui-suoi.js và suoi-12.js.
- Phế tích là mẫu thử độc lập ở commit db68ceb, xem bằng `git show db68ceb:realm-luat/phe-tich.js` sau khi fetch nhánh codex/bang-tuyet-hud-3112. Kiểm tra trước khi tích hợp. Không sao chép tọa độ hoặc gọi paths tự động sang vùng khác.

## Một lượt sản xuất

1. Chốt tên và ID từ dữ liệu thực. Chụp trước ở lối vào, ngã rẽ, dưới tán, sát vật lớn và lúc đánh đông. Ghi seed, lớp, vị trí, hướng nhìn, ánh sáng và FPS. Vẽ sơ đồ đường đi, nước, vật cản và vùng trống quanh người.
2. Chọn một điểm nhấn có thể nhận ra từ xa. Dẫn mắt bằng lối chính, nhánh vòng và khe nhìn hé lộ điểm đến. Bám đường đi được. Không vẽ lối giả xuyên collider. Nếu cần đổi đường thật, lập đề xuất riêng kèm tọa độ cho người phụ trách luật.
3. Dựng ba lớp. Tiền cảnh lệch sang mép và mờ mềm khi chắn người. Trung cảnh rõ mặt đất, chân người và quái. Hậu cảnh có 2–3 dãy núi lệch nhau, nhạt và lạnh dần trong sương. Tránh hàng cây đều, núi hình nón lặp, đường chân trời cắt đầu.
4. Chọn bảng màu từ ảnh mẫu. Một hướng nắng ấm xuyên suốt, bóng tiếp xúc lạnh dưới chân, mặt khuất còn chi tiết. Mảng sáng lớn trước, chấm nhấn sau. Để nhân vật và chữ gõ nổi rõ. Tránh nung sẵn bóng hướng nắng rồi đổ bóng lần hai.
5. Với vật chủ đạo, chuẩn bị hình trước, bên, sau, trên cùng tỷ lệ và cùng thiết kế. Prompt mẫu “Một [vật] của [vùng], bốn hình chiếu trực giao trước / bên / sau / trên, cùng kích thước và trục, giữ nguyên vết vỡ và vật liệu, nền trong, ánh sáng trung tính, pixel rõ, không chữ”. Căn chân và trục, đối chiếu từng mốc. Dựng khối thử theo giao các hình chiếu, tô từ mặt tương ứng. Khoét tay khe xuyên, vòm và khoảng giữa cành vì bóng bao không xác định phần lõm. Xoay kiểm tra cả góc chéo.
6. Áp dụng kỹ thuật video 13–35 giây ở khâu tạo tài nguyên. Gộp mặt đồng màu, bỏ mặt trong, xuất lưới nhẹ hoặc chuyển thành hàm tạo khối của game. Không tạo một Mesh mỗi voxel. Khớp chỉ cho phần động. Địa hình giữ lưới có sẵn, bổ sung bề mặt và mép đá. Xa dùng khối giản lược. Tránh tấm phẳng nhìn nghiêng ở gần.
7. Thông mẫu có thân thuôn hơi nghiêng, 30–33 cụm cành xoắn lệch khoảng 2,4 radian, tán thưa dần lên ngọn, tuyết dồn lệch mép, mặt dưới xanh lạnh. Đổi giống cây, độ rộng và nhịp cành theo vùng. Dùng ngẫu nhiên ổn định theo tọa độ riêng cho cảnh. Không làm rung gốc khi có gió.
8. Xếp vách thành phiến nghiêng khác độ cao, chân lún đất. Phế tích có thể là vòm gãy, tháp chuông cụt, bia đổ. Chọn một khối chính, vài mảnh rơi gần hướng gãy. Bám vật cản cũ, giữ khoảng trống vòm đúng đường thông. Rêu ở khe ẩm, tuyết trên mặt hứng, đá lộ ở mép dốc. Kiểm tra từ cả hai phía.
9. Rải cụm lớn rồi vừa rồi nhỏ, xen khoảng nghỉ. Núi Tuyết dùng hạt pixel xanh nhạt, sỏi chân vách, quả đỏ thưa và vết chân ngắn mờ dần. Tránh nhiễu đều trên đường. Rương, giếng và NPC dùng chung hướng sáng, chân chạm bóng, lớp phủ theo khí hậu. Không rải đồ trang trí giống vật có thể nhặt.
10. Chỉ thêm chuyển động hợp vùng. Cỏ tách hai bên chân và hồi dần, gợn nước tại tiếp xúc, tuyết trôi theo gió, bóng mây chậm. Giới hạn số hạt và tái dùng bộ nhớ. Tắt cập nhật ngoài tầm nhìn, khôi phục khi quay lại. Không xóa trạng thái đối tượng.
11. Giảm chi phí theo số đo. Gom vật tĩnh theo cụm và vật liệu, tách phần cần mờ, tái dùng lưới, giảm lớp trong suốt chồng nhau, làm chuyển mức chi tiết ổn định. Chỉ giữ nền khi camera đứng và cảnh cho phép. Giữ người, quái và kỹ năng cập nhật liên tục.
12. So ảnh cùng góc và chạy bài kiểm bên dưới trước khi nhân rộng. Làm từng vùng, ghi lại lỗi và phần chưa thử.

## Chuyển phong cách

| Vùng | Điểm nhấn và chi tiết |
|---|---|
| Thành, làng, sân tập, vườn | Cổng đá sáng, mái ngói, vải màu hội quán, khe lát mòn và lá ở mép |
| Bờ Suối, rừng, đồng cỏ | Cầu cũ, rễ ôm đá, lau sát bờ, hoa theo cụm và khe nắng |
| Biển, sa mạc | Vòm đá gió mòn, cát bồi một phía, vỏ sò gần triều hoặc gốm vỡ nơi khô |
| Đầm, hang | Trụ lún, vệt nước, rêu ẩm, tinh thể thưa giúp định hướng |
| Tuyết, băng | Sườn núi xanh, tuyết gờ, quả đỏ, cửa vòm gãy |
| Lâu đài, vực, vùng cấp cao | Chọn biểu tượng riêng theo cốt cảnh, khối lớn lệch trục, ánh rune hạn chế, giữ bản ngày |

## Bài kiểm và bàn giao

- So cùng máy, độ phân giải 1280×720, seed, tuyến chạy, số quái thấy và số đang đánh. Làm nóng 10 giây, 3 lượt 30 giây mỗi cấu hình, cả đứng yên lẫn di chuyển và gõ đánh. Đếm lần CAM.last đổi theo thời gian thực, báo FPS và p95 thời gian giữa khung. Không lấy rAF thay khung đã vẽ. Ghi GPU, giới hạn màn hình và tác vụ nền.
- Vùng 11 có thể so từng biến bằng &alpine=0, &giu=0 hoặc &vat=0 trong URL. Mốc V4 ghi trong hồ sơ là 54,9 FPS, p95 18,3 ms, Vega 8 với 73 quái. Đây là số đo cũ. Mục tiêu 60 FPS tương ứng 16,7 ms. Nếu giảm so với nền, tắt từng lớp tìm nguyên nhân, không bớt quái hay hạ độ phân giải để lấy số đẹp.
- Đi vòng, đi ngược và đứng sau từng vật. Kiểm tra xuyên mờ, bóng, mép nước, đích tương tác và quái tới được người. So lưới trước/sau và kiểm tra các vùng cùng dùng mã. Bất kỳ lỗi luật, kẹt hoặc che nhân vật đều phải sửa trước khi đạt.
- Bàn giao tên vùng, commit, tệp, ảnh trước/sau trong game, số đo từng lượt, tuyến đường, vùng nước, vật cản, cách tắt và lỗi còn lại. Ghi rõ chưa đo nếu thiếu máy. Không dùng tranh ý tưởng thay ảnh chạy thật.
