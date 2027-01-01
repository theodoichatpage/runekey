# Lệnh gửi Gemini — bộ chiêu Runekey

Tạo bộ ảnh pixel art trong suốt cho 5 lớp Runekey, bám đúng nhân vật và phong cách hiện có. Dùng công cụ tạo ảnh. Mỗi mã chiêu dưới đây có một chuỗi 4 khung liên tiếp, cùng kích thước, điểm neo và tỉ lệ. Khung 1 xuất hiện, khung 2 phát triển, khung 3 tác động, khung 4 tan. Tạo hình riêng cho từng chiêu theo mã và dạng tương ứng. Không thêm nhân vật, chữ, khung trang trí hoặc nền.

## Danh sách theo lớp

Dùng bảng ánh xạ mã → dạng đang có trong realm-luat/quai-chieu/effects.js. Chia lô theo lớp theo thứ tự hiệp sĩ (holy đến arch), cuồng chiến (rage đến star7), pháp sư (fire đến mete), hiền giả (time đến sdra), cung thủ (pier đến star).

```js
const forms={
holy:'halo',steel:'shield',taunt:'bastion',vital:'heart',regen:'rainlight',judg:'triad',blade:'blades',lion:'sunburst',hfir:'column',hamr:'pentad',hswd:'greatsword',arch:'heptad',
 rage:'rage',edge:'three',blood:'siphon',might:'fault',fury:'eruption',cleave:'funnel',slash:'five',eqk:'quake',lava:'lava',axes:'axes',bdra:'moons',demo:'abyss',star7:'seven',
 fire:'orb',focus:'lens',burst:'nova',wis:'crystal',mana:'wells',ignite:'embers',icec:'frost',volt:'chain',cycl:'cyclone',fdra:'flames',tdra:'storm',mete:'meteors',
 time:'clock',medi:'lotus',wind:'breeze',bless:'aegis',swift:'steps',heal2:'rebirth',wood:'roots',earth:'earth',airs:'razors',wdra:'flood',tree:'canopy',sdra:'vortex',
 pier:'pierce',eagl:'sight',trip:'triple',dodg:'dodge',pois:'venom',snar:'snare',frst:'iceArrow',thun:'boltArrow',rain:'rain',fvol:'volley',wstm:'gust',star:'stars'
};
```

## Hướng và điểm neo

- Chiêu bay có đầu hướng sang phải (+X) trên ảnh gốc, đuôi bên trái. Mũi và đuôi thẳng cùng trục. Dùng cùng trục cho cả 4 khung. Với mũi tên, ngọn lửa hay tia phép, chỉ vẽ đúng chất liệu của chiêu. Game sẽ xoay theo đường từ người thi triển tới mục tiêu.
- Chiêu trên mặt đất giữ mặt phẳng phối cảnh và điểm neo ở tâm dấu. Chiêu từ trên xuống giữ hướng thẳng đứng. Vòng ấn chọn mục tiêu nằm trên đầu quái, tách khỏi ảnh đạn bay.
- Giữ lõi sáng liền, không thủng, viền sắc nét, không có viền trắng hoặc nền màu. Chừa lề trong suốt đủ cho các khung lớn nhất. Không phóng một ảnh thành bốn khung.
- Kiểm tra khi quay trái, phải, chéo lên và chéo xuống. Không để hình cắt mép hoặc đầu đạn quay lệch khỏi đường bay.

## Bàn giao

Xuất PNG/WebP trong suốt, từng chiêu có 4 khung ngang. Gửi kèm mã chiêu, kích thước khung, điểm neo (ax, ay) tính từ góc trái trên và hướng gốc. Nếu đóng atlas, ghi thêm sx, sy, stride. Đặt tên theo mã chiêu để có thể ánh xạ vào chieu-chuoi.webp và RKSkillSeq. Gửi từng lớp khi xong để Claude ghép và thử trong game.
