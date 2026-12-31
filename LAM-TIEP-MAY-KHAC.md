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
    python -X utf8 xemmon.py <thư mục>                      # xem nhanh ghép chéo món

## Có gì
- `nguon-codex/Pixel2027/`, `nguon-codex/NhanVat/`: ảnh gốc của Codex (`.png.b64`): nghiêng phải, trước, lưng, trái. Mã dựng tự đọc các tệp này khi máy không có thư mục gốc.
- `realm-luat/vung-xa.js`: núi, chân trời, màu riêng từng vùng. `suoi-12.js`, `nui-suoi.js`: Bờ Suối.
- `realm-luat/xoay/nguon.py`, `mon27.py`: đọc ảnh các hướng, tách món.

## Đã xong
- Bờ Suối V2; các vùng còn lại đã có núi, chân trời, cây mới. Va chạm 18 vùng giống bản cũ.
- 5 lớp Pixel2027 chơi được, gồm Cung thủ.

## Còn dở
- Nhân vật 4 hướng, bước chân theo quãng đường, thay riêng từng món: mã dựng hình đã có, **chưa nối vào game** (trong game vẫn là một góc nghiêng, đổi cả bộ).
- Bảng nhìn trái: chờ đủ 5 lớp; `mon27.py` chưa khai báo vùng cắt cho hướng `trai`.
- Lưng Paladin phải lật ngang từng ô (mã đã làm) để kiếm ở bên phải, khiên bên trái.
- Các vùng ngoài Bờ Suối mới đo FPS vùng 7 (Rừng): 50,5 → 52,8 FPS trên Vega 8, 1280x720.
- `xoay-mon/` là hình dựng ra; dựng lại bằng lệnh trên nếu chưa có trong nhánh.

## Giữ nguyên
Luật gõ, sát thương, va chạm, chỉ số, bản lưu. Không sửa tay `choi/`.
