# Runekey: quy ước Claude và Codex cùng sửa

Kho này là **bản thử**. Game gốc (`C:\Users\PC\Downloads\kiem-phim`), bản phát hành và save thật không nằm ở đây và không ai sửa. Chỉ chép vào game gốc khi người dùng duyệt.

## Chia tệp (không sửa tệp của bên kia; cần đổi thì ghi vào VIEC-CAN-LAM.md)
| Ai | Tệp |
|---|---|
| Codex: giao diện, mỹ thuật, luật chơi, học viện gõ | `ban-thu/codex-art.css`, `ban-thu/codex-typing-guide.css`, `ban-thu/codex-typing-guide.js`, `CODEX-*.md` |
| Claude: mã chạy game | `cong-cu/chieu.js`, `cong-cu/vatly.js`, `cong-cu/phu.js`, `cong-cu/khung.css`, `cong-cu/kiemtra.js`, `cong-cu/va.py`, `BAO-CAO-*.md` |
| Không ai sửa tay | `cong-cu/goc.html` (bản sao game gốc), `ban-thu/index.html`, `ban-thu/codex.html`, `ban-thu/_kiem-tra.html` (đều do lệnh dựng sinh ra) |
| Chung | `VIEC-CAN-LAM.md` (chỉ thêm dòng, không xóa dòng của bên kia) |

## Dựng bản thử
```
cd cong-cu
python va.py
```
Lệnh sinh ra:
- `ban-thu/index.html`: V2 của Claude, không có lớp Codex.
- `ban-thu/codex.html`: cùng bản đó, gắn thêm CSS/JS của Codex (3 điểm nối: nạp tệp, chặn lần đầu vào bài 1–7, mục "Luyện 10 ngón" ở thầy giáo). **Đây là bản chơi chính.**
- `ban-thu/_kiem-tra.html`: bản có công cụ đo.

## Mỗi lượt sửa
1. Đọc VIEC-CAN-LAM.md.
2. Sửa tệp của mình, chạy `python va.py`, tự thử.
3. `git add` đúng tệp của mình, `git commit -m "[Codex] ..."` hoặc `"[Claude] ..."`.
4. Ghi kết quả và việc giao cho bên kia vào VIEC-CAN-LAM.md, commit.
Không reset, rebase hay ép đẩy (force push) lên kho.
