# RuneKey — Codex 2026 / giao diện sáng, hiện đại

## Bản đã dựng
- `ban-thu/codex-art.css`: lớp CSS thẩm mỹ độc lập, khoảng 10.6 KB; không tải thêm hình hay font từ mạng.
- `ban-thu/codex-art-v1.html`: bản thử riêng từ V1, chỉ thêm `<link rel="stylesheet" href="codex-art.css">` trước `</head>`. JavaScript đã đối chiếu nguyên vẹn, save vẫn dùng `kptest_*`.
- Không ghi đè `ban-thu/index.html`, game gốc hay save thật.

## Quyết định mỹ thuật
- Bỏ viền vàng nặng, bóng và nền đen kiểu RPG cổ trong HUD. Panel kem đá `#f6f1e6`, mực `#253539`, xanh ngọc `#198778`, vàng ấm cho ký tự hiện hành, đỏ cho lỗi; viền mảnh và bóng nhẹ. Không đổi góc camera hay thuật toán.
- Giữ thế giới/sprite hiện có, thiết kế UI hiện đại rõ dấu Việt; bố cục 720p, 1080p và màn hình nhỏ. Phân cấp thanh trạng thái, minimap, vùng gõ, kỹ năng và nút làng. Điều chỉnh bàn phím gợi ý khi cần.
- Dùng ảnh kỹ năng sẵn có với crop trong card gọn; không tạo lại art theo batch.
- Kiểm tra tương phản chữ chính 11.32:1, chữ phụ 5.36:1, ký tự đúng 4.93:1, ký tự hiện hành 6.73:1, lỗi 5.42:1 (màu nền/chữ danh định).

## Kho ảnh: không cần tạo lại hàng loạt
992 tệp / 24,947,585 byte (~23.8 MiB). 52 atlas đánh (5.48 MiB), 52 atlas đi (3.61 MiB), 61 FX (2.94 MiB); đã có cache/lazy load `im()` và warm assets vùng hiện tại. Giữ nguyên mọi sprite/tile, không mua/thay model. Chỉ tạo ảnh mới khi một lỗi thị giác không thể sửa bằng bố cục, crop, bảng màu, projection hay lighting.

## Handoff Claude (tối thiểu hạn mức)
Khi V2 hoàn thiện, Codex sẽ đọc thay đổi của V2 và áp `codex-art.css` vào một **bản sao riêng** của V2. Không cần Claude hay Gemini tái tạo ảnh. Nếu Claude đang kết thúc V2, giữ đúng phạm vi đã làm; không phát sinh vòng code lớn chỉ vì thẩm mỹ. Sau đó kiểm tra ảnh kết xuất gameplay thực tế 1280x720/1920x1080 ở làng, rừng, tuyết, rồng; nếu có tràn chữ/đè panel báo tên selector và kích thước màn hình. Codex sẽ điều chỉnh lớp CSS.

Không publish, không reset save, không chạm project gốc.
