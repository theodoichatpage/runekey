# Làm RuneKey từ máy khác

Người quản lý mời tài khoản GitHub của người làm vào kho với quyền ghi. Mỗi người dùng đăng nhập riêng, không gửi token hay mật khẩu qua chat. Chỉ cần chia sẻ Project ChatGPT nếu muốn dùng chung ngữ cảnh. Có thể mở hội thoại mới và dán yêu cầu cuối trang.

## Máy mới có Git và Node.js

```sh
git clone -b handoff/bo-suoi-4huong-3112 https://github.com/theodoichatpage/runekey.git
cd runekey
git switch -c art/pc2-rung
git status -sb
cd realm-luat
node phuc-vu.cjs "" 8743
```

Mở http://127.0.0.1:8743/ban-suoi.html?lop=archer&buoc=12&cap=60&seed=673 . Chọn vùng trong game. Mở cả thư mục runekey trong Codex. Đọc [hồ sơ](LAM-TIEP-MAY-KHAC.md) và [skill](.agents/skills/runekey-map/SKILL.md).

## Phân việc

Mỗi người chọn tên nhánh riêng, thống nhất map và các tệp dùng chung trước khi sửa. Với bản sao đã có, kiểm tra git status, lưu thay đổi đang làm rồi git fetch origin và tạo nhánh mới từ origin/handoff/bo-suoi-4huong-3112. Không ghi đè thay đổi chưa lưu. Sau khi thử, chỉ stage đúng tệp mình sửa, kiểm tra git diff --cached, commit và chạy git push -u origin HEAD. Mở pull request vào handoff/bo-suoi-4huong-3112. Không đẩy thẳng main. Nếu xung đột tệp sinh tự động, hợp nhất nguồn trước rồi dựng lại.

## Bộ hình thành phố

choi/kiem-phim-assets/ chứa 9 PNG npc_* và c_chest, c_chestopen, c_crate, c_well, c_well2 dạng PNG. Giữ WebP cũ để đối chiếu. realm-luat/vat-moi.js dùng mái đất nung cho cát và tro, xanh cho vùng khác. VAT.mo(z) dành cho giao diện có trạng thái rương mở. Không tự sinh tương tác mới. Kiểm tra người trong làng, hội thoại, thương nhân và tiên ở vùng đánh. Trẻ em và nông dân là ảnh có sẵn để gọi khi cảnh có vai tương ứng. Máy chủ mặc định đọc choi/, nếu truyền thư mục Realm ngoài phải đồng bộ ảnh riêng.

## Lệnh cho hội thoại mới

> Đọc LAM-TIEP-MAY-KHAC.md và .agents/skills/runekey-map/SKILL.md trong kho đang mở. Dùng $runekey-map nâng cấp Rừng Thì Thầm ban ngày theo chuẩn Núi Tuyết V4. Chỉ làm trên nhánh riêng, giữ luật và va chạm. Chụp trước/sau, đo FPS và p95 khi gõ đánh đông quái, ghi rõ máy và phần chưa thử, tạo PR về nhánh bàn giao.
