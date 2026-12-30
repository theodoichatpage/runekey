# RUNEKEY: bộ câu lệnh gửi Gemini

Soạn theo ART-REBOOT-2026.md và ART-G1B-WEAPONS-MAP-MOTION.md của Codex. Câu lệnh viết tiếng Anh vì Gemini bám chi tiết kỹ thuật tốt hơn.

## Cách dùng
1. Mở một cuộc trò chuyện Gemini mới, dán **PHẦN 0** trước. Gemini trả lời "OK" là được.
2. Dán từng lô theo thứ tự. Mỗi lần chỉ dán **một lô**.
3. Có ảnh ưng ý thì tải về thư mục `runekey-review\gemini-in\` và đặt tên đúng như dòng **Tên tệp** của lô.
4. Từ lô 2 trở đi, **đính kèm ảnh chuẩn** (ảnh đã duyệt ở lô 1) mỗi lần gửi. Đây là thứ giữ cho góc nhìn, ánh sáng và tỉ lệ nhất quán.
5. Ảnh lỗi thì dùng câu sửa ở cuối tệp, đừng mở chat mới.
6. Xong **giai đoạn A**, báo Codex duyệt rồi mới làm **giai đoạn B**.

Gemini không xuất được nền trong suốt. Mọi hình rời đều vẽ trên **nền hồng tím đặc #FF00FF**, Codex sẽ tách nền sau.

---

## PHẦN 0: quy chuẩn chung (dán đầu mỗi cuộc trò chuyện)

```
You are the art studio for RUNEKEY, an original fantasy typing RPG. Follow this style bible in every image I ask for, without exception. Reply only "OK" now.

STYLE: modern 2026 pixel art fantasy. Bright, clean, readable, with depth. Crisp pixel clusters, selective 1-2 px dark keylines, 3-5 shades per material, small metal highlights. NO blur, NO noise, NO heavy dithering, NO painterly smudge, NO full-object bloom, NO photoreal or 3D render look, NO text or watermark.

CAMERA: one fixed camera for everything: 3/4 top-down view, looking down about 40 degrees, slight perspective (far things a bit smaller). Every building, tree, rock, character and monster is drawn from this same angle.

LIGHT: one sun from the TOP-LEFT. Lit faces on the top/left, shade on the bottom/right. Every cast shadow falls to the bottom-right and touches the ground at the object's feet.

SCALE (in heights of a human hero = 1.0): door 1.3, house wall 1.8, small tree 2.5, big tree 3.5-4, small monster 0.5, normal monster 0.8-1.1, boss 2-2.5. One-handed sword 0.55-0.72 hero height.

PALETTE: warm ivory #F2E7D2, deep slate #1B2732, teal #62B3A7, gold #D9A85E, danger red #E06A5F as accents. Environments a bit less saturated than characters so heroes pop.

ORIGINALITY: fully original designs. Do not copy any existing game's characters, maps, UI, icons or logos.

SEPARATE ASSETS (characters, items, props, effects): solid flat #FF00FF magenta background, no gradient, no ground texture, no shadow on the magenta except a small soft contact shadow ellipse under feet. Objects never touch each other or the image edge; even padding.
```

---

## GIAI ĐOẠN A: chốt phong cách (Codex duyệt xong mới sang B)

### Lô 1: ảnh chuẩn cảnh chiến đấu
**Tên tệp:** `chuan-chien-dau.png` · **Đây là ảnh quan trọng nhất**, làm lại tới khi thật ưng.

```
Make one 1920x1080 game screenshot mockup of RUNEKEY combat, original design.
Scene: sunny meadow with a raised stone terrace and a small stream with a low wooden bridge. A clear walkable dirt path leads into the distance; small far trees, big near rocks/trees at the frame edges. Open fighting area in the center.
Actors: a Paladin hero (left of center, lower third) fighting a pack of 3 original slime-like forest monsters (center-right). One monster has a thin gold target ring on the ground. The hero is mid-sword-swing; a small focused impact flash at the contact point only.
HUD (clean, light ivory panels, teal accents, thin borders, max 3 levels of hierarchy):
- top-left: round portrait + HP bar (red) + MP bar (blue), max 240x70 px
- top-right: zone name pill + small minimap 140x140
- bottom-center: typing panel 62% of width, 130 px tall, showing a Vietnamese sentence "tuyết rơi trắng núi" with the current letter highlighted gold, typed letters teal, a small English translation line under it, and the target monster's name + thin HP bar on top of the panel
- bottom-right: 4 equal round skill icons 46 px with cooldown sweep
- thin EXP bar 5 px across the very bottom
The typing panel must not cover the hero or the target. Keep the battlefield readable.
```

### Lô 2: ảnh chuẩn làng
**Tên tệp:** `chuan-lang.png` · **Đính kèm:** `chuan-chien-dau.png`

```
Using the attached image as the locked reference for camera angle, light direction, scale and pixel style, make one 1920x1080 mockup of the RUNEKEY starting village, original design.
Layout: a cobblestone main road running top to bottom with a clear exit at the bottom. Along it: weapon shop with an awning showing swords and shields (no fruit), blacksmith with a glowing forge, inn, elder's house, a well, a notice board, a glowing blue teleport crystal, small fountain. 4 NPCs standing at their buildings (shopkeeper woman in a leather apron, blacksmith, elder with staff, innkeeper), the hero in the middle of the road.
Every building drawn from the same 3/4 angle with its front wall facing the camera and its roof lit from the top-left. Trees fill only the edges. NPC name labels small, only above the 2 NPCs nearest the hero.
HUD: same light style as the reference; bottom-right a row of 5 small menu buttons (character, skills, quests, forge, settings) instead of skills.
```

### Lô 3: 4 nhân vật
**Tên tệp:** `nhan-vat-4-lop.png` · **Đính kèm:** `chuan-chien-dau.png`

```
Using the attached image as the locked style/camera/light reference, make one contact sheet on solid #FF00FF magenta: 4 heroes in a row, same height (about 300 px tall each), standing idle, facing down-right in 3/4 view, full body, feet on the same baseline, generous gaps.
1 Paladin "Dawn Warden": ivory/silver plate, teal cloak, slim knight sword in right hand, teardrop shield on left arm, rune clasp, scabbard.
2 Berserk "Ash Nomad": earth-red leather, black iron, bronze; single-bit axe with a long haft held two-handed, shoulder strap, stone-tooth charm.
3 Mage "Star Scholar" (female): indigo, silver, crystal; tall slender staff with a small orbiting astrolabe ring, crystal pouch, belts.
4 Sage "Forest Runecarver" (female): bright moss, ivory linen, light wood; leaf-shaped staff, rune book at the hip, herb pouch, cloak pin.
Each class must be recognizable by silhouette alone, not by color. 2-3 strong accessories each, no clutter. Hands grip the weapon naturally.
Below the row, show the same 4 heroes small (about 140 px tall) to prove they still read at game size.
```

### Lô 4: vũ khí
**Tên tệp:** `vu-khi-4x3.png` · **Đính kèm:** `nhan-vat-4-lop.png`

```
Make a weapon atlas on solid #FF00FF magenta: exact 4 columns x 3 rows grid, 12 equal square cells, each weapon centered in its cell with 8% padding, drawn diagonally (handle bottom-left, tip top-right), same pixel style and light as the attached heroes.
Row 1: slim knight sword, rapier, curved saber, pair of short daggers.
Row 2: slim-haft axe, rune spear, crystal staff, astrolabe staff.
Row 3: small locked rune book, ring focus, silver bow, teardrop shield.
No text, no frames, no background inside cells. Each must be identifiable by shape alone at 40 px.
```

### Lô 5: biểu tượng đồ
**Tên tệp:** `icon-do-4x3.png` · **Đính kèm:** `vu-khi-4x3.png`

```
Make an item icon atlas on solid #FF00FF magenta: exact 4 columns x 3 rows grid, 12 equal square cells, one item per cell, centered, 8% padding, same pixel style as the attached weapon atlas.
Row 1: sword, axe, staff, rune book.
Row 2: shield, helmet, chest armor, gloves.
Row 3: boots, amulet, red HP potion, blue rune gem.
Each item recognizable by silhouette at 32 px, not by color. No text, no frames, no smoke, no background.
```

### Lô 6: bộ ghép cảnh đồng cỏ
**Tên tệp:** `canh-dong-co-kit.png` · **Đính kèm:** `chuan-chien-dau.png`

```
Using the attached image as the locked reference, make a modular environment kit sheet on solid #FF00FF magenta, all pieces separate with gaps, same 3/4 angle and top-left light:
- 3 grass ground tiles (top face) and 2 dirt path tiles that tile seamlessly
- stone terrace: top face, front cliff face, left corner, right corner
- stream: straight bank, curved bank, water tile
- low wooden bridge
- trees: 2 small (far), 2 big (near), each with trunk and its own ground shadow
- 3 rocks (small/medium/large), 4 flower/grass tufts, 1 bush
Every tall piece shows a lit top and a shaded front face consistent with top-left light.
```

### Lô 7: hiệu ứng đòn thường
**Tên tệp:** `fx-don-thuong.png` · **Đính kèm:** `nhan-vat-4-lop.png`

```
Make a hit effect sheet on solid #FF00FF magenta: 4 rows (Paladin, Berserk, Mage, Sage) x 4 columns (anticipation, swing trail, contact impact, fade). Each cell 256x256.
Paladin: short silver-gold arc + small cross spark. Berserk: heavy orange ember arc + ground crack spark. Mage: violet star rune that flies + small starburst. Sage: green leaf rune + small leaf burst.
Effects stay small and focused at the impact point, crisp pixel shapes, no smoke clouds, no full-screen glow, no blur.
```

**Hết giai đoạn A.** Gửi cả 7 ảnh cho Codex duyệt.

---

## GIAI ĐOẠN B: hình chạy được trong game (chỉ làm khi Codex đã duyệt A)

Kích thước phải **đúng tuyệt đối** vì game cắt theo ô. Mỗi lớp làm riêng, đổi chữ `[CLASS]` thành Paladin / Berserk / Mage / Sage. Luôn đính kèm `nhan-vat-4-lop.png`.

### Lô 8: dáng đứng
**Tên tệp:** `fig_base_paladin.png`, `fig_base_berserk.png`, `fig_base_mage.png`, `fig_base_sage.png`
Kích thước: Paladin 295×320, Berserk 271×320, Mage 229×320, Sage 238×320.

```
Draw the [CLASS] from the attached sheet alone, idle stance, 3/4 view facing down-right, on solid #FF00FF magenta. Canvas exactly [W]x[H] px. Feet centered horizontally, soles exactly 12 px above the bottom edge. Whole body and weapon inside the canvas. Identical design to the reference.
```

### Lô 9: dáng đi
**Tên tệp:** `walk_base_[class].png` · Kích thước 920×330 = 4 ô 230×330

```
Draw a 4-frame walk cycle of the [CLASS] from the attached sheet, facing down-right, on solid #FF00FF magenta. Canvas exactly 920x330 px = 4 cells of 230x330 in one row. Frames: contact left foot, passing, contact right foot, passing. Same height and same foot baseline in every cell (soles 12 px above the bottom). The weapon stays in the same hand and the same size in all frames; cloak lags 1-2 frames behind the body. No drift between cells.
```

### Lô 10: dáng đánh
**Tên tệp:** `atk_base_[class].png` · Kích thước 1944×272 = 9 ô 216×272

```
Draw a 9-frame basic attack of the [CLASS] from the attached sheet, facing down-right, on solid #FF00FF magenta. Canvas exactly 1944x272 px = 9 cells of 216x272 in one row.
Frames 1-2 anticipation, 3-4 commit, 5 CONTACT (weapon fully extended toward the bottom-right target), 6-9 recovery back to idle.
[Paladin: forward slash. Berserk: heavy overhead axe chop. Mage: raise staff, float slightly, cast forward - no melee hit. Sage: open book, rune glows, cast forward - no melee hit.]
Same foot baseline and same weapon size in every frame. No effects drawn on the character sheet.
```

Sau lô 10, báo Codex. Codex ghép thử vào `ban-thu/art-v5/`. Nếu người hay vũ khí bị nhảy giữa các ô, Codex sẽ chuyển việc cho Claude.

---

## Câu sửa nhanh (dán khi ảnh lỗi)
- Lệch góc nhìn: `Same image, but match the attached reference camera exactly: 3/4 top-down about 40 degrees, every object from the same angle.`
- Sai hướng sáng: `Redo with light strictly from the top-left; all shadows fall bottom-right and touch the ground.`
- Mờ, nhòe: `Redo as crisp pixel art: hard pixel edges, 1-2 px keylines, no blur, no noise, no soft gradients.`
- Sai tỉ lệ: `Keep everything, fix scale: hero 1.0, door 1.3, big tree 3.5-4, monster 0.8.`
- Có chữ hoặc nền sai: `Remove all text. Background must be flat solid #FF00FF with nothing else.`
- Sai lưới, sai kích thước: `Redo on an exact [W]x[H] canvas split into equal cells as specified; nothing crosses cell borders.`
- Giống game khác: `Make it more original; avoid resembling any existing game.`

---
## Cập nhật 2026-12-30 (Claude): bản đồ để đưa thẳng vào trận

Tranh toàn cảnh giờ chạy được trong trận thật (`ban-thu/canh-ve.html`). Kiểu tranh đúng nhất là 4 tấm `explore-art/m1–m4`: nhìn từ trên chếch xuống, thấy hết đường đi. Tranh có đường chân trời và bầu trời (như Tháp canh) không dùng làm bản đồ đi lại được.

Mỗi lần gửi Gemini **một** tấm, thay phần trong ngoặc:

> One standalone 16:9 game map, original clean HD pixel art, high 3/4 view looking down, NO horizon, NO sky. Whole map visible edge to edge. Winding dirt paths at least 3 character-widths wide, forming 2 loops, entering from the middle of the LEFT edge. At least 8 open flat clearings joined by the paths, one large empty arena far from the entrance for a boss. A character is about 1/15 of the image height: doors, stairs, trees and bridges follow that size. Cliffs show clear side faces; every blocked place reads as blocked (cliff, water, dense trees, ruins). Sun from the top left, soft shadows, warm grass and paths, cool deep shadows, few small details on walkable ground. No characters, monsters, text, UI, grid or light beams. Scene: [SCENE].

Thứ tự nên làm, theo người chơi gặp trước: Sân tập, Vườn rau, Bờ suối, Tháp canh, Cổng làng; rồi Sa Mạc, Đầm Lầy, Hang Núi Đá, Lâu Đài, Hư Không, Thung Lũng Rồng, Cung Điện Băng, Đền Thiên Không, Tháp Rune.

**Hiệu ứng** (nền đen tuyệt đối, một chiêu một tấm):

> One sprite sheet, 8 frames in a 4×2 grid, pure black background, original pixel art game effect, same centre and scale in every frame, nothing crosses its cell. Frames 1-2 gather, 3-4 burst at full size, 5-8 break apart and fade. One clear shape, 3-4 colours, bright core, dark edge. Seen from the same high 3/4 camera: ground rings are flattened ellipses. No character, no text. Effect: [EFFECT].
