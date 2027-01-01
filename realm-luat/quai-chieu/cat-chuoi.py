"""Cắt bảng chiêu Gemini thành bốn khung cùng tỉ lệ, cùng điểm neo.
Chạy từ realm-luat: python -X utf8 quai-chieu/cat-chuoi.py
"""
import json
import re
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'chuoi'
W, H = 336, 252


def tach(rgb, hong):
    """Khử màu nền khỏi biên bán trong suốt, giữ nguyên lõi trắng."""
    a = rgb.astype(np.float32)
    r, g, b = a.transpose(2, 0, 1)
    key = np.array([255, 0, 255] if hong else [0, 255, 0], np.float32)
    excess = np.minimum(r, b) - g if hong else g - np.maximum(r, b)
    bg = np.clip(excess / 255, 0, 1)
    alpha = 1 - bg
    # Khử phần màu nền còn sót ở các điểm rìa.
    fg = np.clip((a - bg[..., None] * key) / np.maximum(alpha[..., None], .001), 0, 255)
    alpha[alpha < .12] = 0
    return Image.fromarray(np.dstack((fg, alpha * 255)).round().astype('uint8'), 'RGBA')


def cat():
    rows = {}
    for f in sorted(SOURCE.glob('c*.png')):
        match = re.fullmatch(r'c(\d{2})-(\d{2})\.png', f.name)
        if not match:
            continue
        first, last = map(int, match.groups())
        if not (1 <= first <= last <= 20 and last - first < 3):
            raise ValueError(f'Tên bảng không hợp lệ: {f}')
        im = Image.open(f).convert('RGB')
        if im.size != (1344, 756):
            raise ValueError(f'Sai cỡ {f}: {im.size}')
        for n in range(first, last + 1):
            if n in rows:
                raise ValueError(f'Trùng chiêu {n}')
            y = (n - first) * H
            rgb = np.asarray(im.crop((0, y, 4 * W, y + H)))
            strip = tach(rgb, n >= 16)
            frames = [strip.crop((i * W, 0, (i + 1) * W, H)) for i in range(4)]
            boxes = [frame.getchannel('A').getbbox() for frame in frames]
            if any(box is None for box in boxes):
                raise ValueError(f'Chiêu {n} thiếu khung')
            # Hộp chung giữ nguyên tâm ô và tỉ lệ giữa các khung.
            box = (max(0, min(b[0] for b in boxes) - 2),
                   max(0, min(b[1] for b in boxes) - 2),
                   min(W, max(b[2] for b in boxes) + 2),
                   min(H, max(b[3] for b in boxes) + 2))
            rows[n] = [frame.crop(box) for frame in frames], (W / 2 - box[0], H / 2 - box[1])
    if not rows:
        print('Chưa có bảng chiêu để cắt.')
        return
    width = 1352
    height = sum(frames[0].height + 2 for frames, _ in rows.values())
    atlas = Image.new('RGBA', (width, height))
    data, y = {}, 0
    for n, (frames, anchor) in sorted(rows.items()):
        w, h = frames[0].size
        stride = w + 2
        for i, frame in enumerate(frames):
            atlas.paste(frame, (i * stride + 1, y + 1))
        data[str(n)] = [1, y + 1, w, h, *anchor, stride]
        y += h + 2
    atlas.save(ROOT.parent.parent / 'choi/kiem-phim-assets/chieu-chuoi.webp',
               lossless=True, method=6)
    (ROOT / 'chuoi.json').write_text(json.dumps(data, separators=(',', ':')), encoding='utf-8')
    print(f'Đã cắt {len(rows)} chiêu, ảnh ghép {atlas.size}.')


if __name__ == '__main__':
    cat()
