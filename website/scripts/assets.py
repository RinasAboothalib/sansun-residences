"""Prepares public/ from ../design-guide/img. Run from website/:  py scripts/assets.py
- lib/roofline.json: where the sky ends in each opening frame, so the headline can sit behind the tower
- plans as transparent linework, brochure photos as webp"""
import json, os
from statistics import median
from PIL import Image, ImageFilter, ImageDraw
SRC, OUT = '../design-guide/img/', 'public/img/'
COLS, FRAMES = 160, 36

lines = []
for f in range(FRAMES):
    im = Image.open(f'public/frames/f{f:03d}.webp').convert('RGB').resize((COLS * 2, 360), Image.BOX)
    px, y = im.load(), []
    for x in range(COLS * 2):                         # sky and clouds are soft, rooflines are not
        y.append(next((v for v in range(3, 357) if sum(abs(a - b) for a, b in zip(px[x, v - 3], px[x, v + 3])) > 80), 0))
    y = [median(y[max(0, x - 1):x + 2]) for x in range(COLS * 2)]
    lines.append([round((y[i * 2] + 1) / 360, 4) for i in range(COLS)])
os.makedirs('lib', exist_ok=True)
json.dump(lines, open('lib/roofline.json', 'w'), separators=(',', ':'))

for n in ['east', 'center', 'west', 'ground-east', 'ground-west']:
    g = Image.open(f'{SRC}plan-{n}.jpg').convert('L')
    im = Image.new('RGBA', g.size, (242, 237, 228, 0)); im.putalpha(g.point(lambda v: min(255, int((255 - v) * 1.25))))
    im.save(f'{OUT}plan-{n}.webp', quality=90)
for n in ['p08-0', 'p08-1', 'p09-0', 'p10-0', 'p10-1', 'p10-2', 'p11-0', 'p11-1', 'dev-odom', 'dev-katana2', 'dev-katana-res', 'dev-landmark']:
    Image.open(f'{SRC}{n}.jpg').convert('RGB').save(f'{OUT}{n}.webp', quality=86)
y = Image.open(f'{SRC}p09-1.jpg').convert('RGB'); m = int(y.width * .155)   # brochure photo has a circular black mask
y.crop((m, m, y.width - m, y.height - m)).save(f'{OUT}p09-1.webp', quality=88)
last = Image.open('public/frames/f095.webp').convert('RGB').resize((480, 270))
last.filter(ImageFilter.GaussianBlur(16)).save(f'{OUT}room-blur.webp', quality=88)

if os.environ.get('PREVIEW'):
    s = Image.new('RGB', (1500, 566))
    for k, f in enumerate([0, 8, 16, 22, 28, 35]):
        im = Image.open(f'public/frames/f{f:03d}.webp').convert('RGB'); d = ImageDraw.Draw(im)
        d.line([(i / (COLS - 1) * im.width, v * im.height) for i, v in enumerate(lines[f])], fill=(255, 0, 80), width=5)
        s.paste(im.resize((500, 281)), (k % 3 * 500, k // 3 * 283))
    s.save(os.environ['PREVIEW'])
