# RUNEKEY — Environment-first production queue
2026-12-28. Scope: environment art and maps first. Do not work on new characters, clothing, skills or monsters until visual environment acceptance.

## Workflow
- Gemini produces ONE actual image per request. No 12/20-character batch or code instead of image. Two independent sessions may run concurrently; do not submit multiple requests into a busy session.
- Codex verifies actual image before marking generated; then verifies full-resolution local file, source sheet, footprints, pivot, layer, collision and map placement before marking integrated. Only show a preview after browser test. Do not mark concept art as implemented.
- Existing game and saves stay untouched; use separate preview and namespace. Use assets already accepted, not regenerate blindly.
- A new request modifies only the relevant queue item. Do not change the order unless explicitly requested.

## Verified source artwork (not yet playable)
- City master scene — uploaded: `ban-thu/Gemini_Generated_Image (39).png`.
- Modular city atlas — uploaded: `ban-thu/Gemini_Generated_Image (40).png`.
- 06 Terrace Meadows / Đồng Cỏ Gió — uploaded: `ban-thu/Gemini_Generated_Image (41).png`.
- 08 Whispering Woods / Rừng Thì Thầm — uploaded: `ban-thu/Gemini_Generated_Image (42).png`.
- 01 Sân tập — visually checked, downloaded and uploaded: `ban-thu/Gemini_Generated_Image_9cc8954d55028741.png`.
- Terrain atlas — uploaded: `ban-thu/Gemini_Generated_Image (43).png`. Needs chroma key, tile perspective and seam QA.
- 02 Vườn rau — submitted in second session; result not yet verified.
- 03 Bờ suối — generated and visually reviewed on 2026-12-29 (coherent bridge, banks, slopes and clear ground). Full-resolution save dialog opened; repository upload not yet verified.
- GitHub source art commit: 68180c29ef5cff68696629ddc469eab44372331c and 91ea16baa55db15dfd38de98886fa4a719d2de6d. Preserve original game and saves. These complete scene images are visual references, not walkable maps; integration needs independently aligned terrain, occlusion, transition and collision layers.

## Map images — pending unless already listed above
### 01. Sân tập
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: sunlit open training courtyard, stone practice platforms, sheltered arcades, clear level practice area.

### 02. Vườn rau
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: terraced vegetable gardens, orchard, wooden fences, farm cottage, clear paths around cultivation beds.

### 03. Bờ suối
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: shallow stream with recessed banks, wooden bridge, broad path, stones and reeds.

### 04. Tháp canh
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: hilltop stone watchtower with broad staircase and retaining walls, clear approach and overlook.

### 05. Cổng làng
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: continuous fortified town wall and a visibly open gate aligned with road, guard courtyard and stairs.

### 06. Đồng Cỏ Gió
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: rolling terraces, wind-swept meadow, winding paths, stream bridge and ruins.

### 07. Bãi Biển San Hô
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: bright turquoise coastal shallows, coral rock banks, sand terraces and clear beach passages.

### 08. Rừng Thì Thầm
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: depth-layered woodland with open combat clearings, winding trail, moss-covered ruins, varied tree silhouettes.

### 09. Sa Mạc Cát Vàng
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: sunlit dunes and sandstone terraces, ruined columns and oasis, readable rocky paths.

### 10. Đầm Lầy Độc
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: recessed water, raised wooden walkways, dry marsh islands and sparse mist, no visual clutter.

### 11. Hang Núi Đá
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: rocky cavern with visible ledges, wide ramps, crystal-lit paths, open fighting space.

### 12. Núi Tuyết Vĩnh Cửu
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: snow-covered mountain terraces, icy cliff faces, clear staircase, distant ridges, light snowfall.

### 13. Lâu Đài Bóng Tối
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: deep castle courtyard, stone colonnades, balconies, visible stairs, restrained cool lighting with legible routes.

### 14. Vực Hư Không
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: fantasy floating stone islands connected with believable bridges, deep atmospheric sky, clear ground edges.

### 15. Thung Lũng Rồng
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: grand mountain valley, volcanic cliffs, warm stone terraces and broad open arena.

### 16. Cung Điện Băng
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: bright crystalline palace terraces, ice arches, wide stairs and readable blue-white stone paths.

### 17. Đền Thiên Không
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: bright sky temple, layered distant clouds, wide stone platforms and bridges with clear edges.

### 18. Tháp Rune Cổ
Generate ONE standalone 16:9 gameplay environment image in original clean HD pixel art for RuneKey. Low 3/4 camera; coherent perspective, consistent asset proportions; distinct foreground, midground and background; believable elevation with visible side faces; walkable routes clear and wide; warm readable palette appropriate to biome. No player, monsters, HUD, text, border, or grid. Actual image only. Scene: ancient monumental rune tower grounds, rings of carved stone platforms, clear stairs and central arena.

## Modular art after map references
Generate ONE isolated atlas image per request (4×2, eight individually separated elements, solid #FF00FF, no labels, no baked shadows, same camera and light). Request groups separately:
1. Terrain: grass edge, dirt path edge, flagstone, cliff face, slope, stairs, river bank, water.
2. Vegetation: young oak, mature oak, pine, birch, bushes, meadow flowers, reeds, rocks.
3. Winter: snow pine, snowy oak, ice bank, packed snow path, icy stairs, snow rocks, frost shrubs, snow grass.
4. Autumn: gold tree, orange tree, red tree, fallen leaves, dry grasses, shrub, rocks, leaf edge.
5. Water/ambient: river ripple tiles, waterfall phases; separate weather sheet for rain/snow/leaf/pollen particles. Never bake weather into traversable map artwork.

## Acceptance gate
One map at a time: visual reference -> separated production sprites -> consistent scale and anchor -> collision/elevation/occlusion -> fixed map layout -> browser screenshot and walk test -> accept. No character production until environment phase passes.
