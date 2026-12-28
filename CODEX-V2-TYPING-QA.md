# RuneKey — Codex bổ sung học viện gõ 10 ngón

## Bản thử
- Mở `ban-thu/codex-art-v2.html` (cùng thư mục assets).
- `ban-thu/index.html` vẫn là V2 do Claude nộp để đối chiếu.
- `codex-art.css`: giao diện sáng; `codex-typing-guide.css` + `codex-typing-guide.js`: module nhập môn độc lập.
- Tích hợp đúng 3 điểm: nạp CSS/JS, chặn lần đầu vào bài 1–7, thêm lựa chọn Luyện 10 ngón cho thầy giáo.

## Luật nhập môn
- Đặt ngón trỏ ở F/J, ngón còn lại theo hàng cơ sở, ngón cái Space; sau khi gõ trở về hàng cơ sở.
- 7 bài, bổ sung dần F/J, D/K, S/L, A/;, G/H/Space, hàng trên, hàng dưới.
- Luyện có phím và ngón được tô sáng, kiểm tra tự nhớ rồi chỉ gợi ý khi sai.
- Bài 1 có 12 lượt luyện và 16 lượt kiểm tra; các bài sau có lặp phím mới và xen phím đã học.
- Kiểm tra phải hoàn thành 100% chuỗi, ít nhất 90% chính xác; không ép WPM. Sai không tiến, không gây sát thương; không tính giữ phím, sự kiện giả lập, tổ hợp phím hoặc nhập dán. Code vật lý phải trùng ký tự.
- Không thể xác minh ngón tay thực tế qua bàn phím. Không dùng camera. Người chơi tự đối chiếu màu và ngón.
- Người đã từng vào khu vực được giữ tiến trình; thầy giáo cho luyện lại bài đã mở. Dữ liệu ở key riêng kptest_finger_v1; không sửa save game.

## Kiểm tra
- PASS: cú pháp JS và inline game script; 1.400 chuỗi sinh ngẫu nhiên, đảm bảo số lần xuất hiện của phím mới và kiểm tra ngưỡng.
- PASS: mô phỏng DOM và events cho luồng đặt tay/luyện/sai/thử lại/đạt/lưu/quay lại, phím giữ, event giả lập, save cũ.
- Chưa chạy trình duyệt thực tế/đo bố cục, đặc biệt ở 768p và điện thoại; cần QA hình ảnh trước khi nghiệm thu cuối.
- SHA-256 game gốc vẫn là c08d118c4a0587e9a9df2710f3fd553d6db94bf81de12b9dc5346a78b2a8450e. Bản V2 gốc trong thư mục thử không thay đổi.

## Quyết định nghiệm thu Claude V2
- Chấp nhận V2 làm nền thử, chưa nghiệm thu cuối. Không tăng damage của quái, giữ nguyên luật hiện tại trong giai đoạn học.
- Ưu tiên sửa sớm lỗi damage xảy ra trước điểm chạm, với thay đổi nhỏ riêng biệt, khi có điều kiện. Không cần tăng máu quái để kéo dài trận trong vòng nhập môn.
- Codex phụ trách module nhập môn và giao diện chính; không yêu cầu Claude tái tạo tài nguyên hoặc sửa diện rộng. Chưa publish.

## Vòng rà soát bổ sung (28/12/2026)
- Đối chiếu ảnh thật V2 do Claude lưu: làng và rừng 1280×720. Bàn phím phụ nhỏ; màu nhạt của tên ngón không hợp nền màu ngà trong lớp Codex; khoảng cách khung gõ/chiêu ở 1101–1259px có thể chồng.
- Sửa trong codex-art.css: phím 25×25px, chữ 12px, màu có tương phản rõ hơn, phím kế tiếp nổi viền xanh, tên ngón dùng xanh đậm, ẩn khung bàn phím rỗng; khung gõ dành khoảng trống cho thanh chiêu và điều chỉnh cửa sổ thấp.
- PASS kiểm tra số học bố cục 768×768, 820×768, 1024×768, 1101×720, 1259×720, 1280×720, 1366×768, 1920×1080: khoảng trống ngang mô phỏng từ 6,2px đến 175px, không giao nhau. PASS cú pháp JS, cân bằng khối CSS, SHA-256 bản gốc.
- Đây không phải kiểm thử render: trình duyệt điều khiển không có RuneKey mở, đường dẫn HTML cục bộ đã bị môi trường chặn. Chưa kiểm chứng trực tiếp kết quả sửa UI, thao tác phím thật, chuyển từ nhập môn sang trận, FPS, FX từng chiêu hoặc kích thước điện thoại.
- Đòn thường: đọc mã xác nhận `flushHit` gọi `hurtM` ngay, trong khi `mapHit/volley` hẹn FX tại 190ms. Không sửa vội luật chạm sát thương khi thiếu kiểm thử runtime để tránh regression. Giữ ở backlog ưu tiên; không tăng damage.
