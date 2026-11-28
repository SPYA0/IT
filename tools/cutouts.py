# Cut product photos out of the shop's own Facebook ad posters and save the posters.
#   hi/<src>.jpg (full-size posters, NOT in the repo) -> public/img/p/<id>.webp (transparent, 560px square)
#                                                     -> public/img/ads/<src>.webp (poster, max 900px)
# Usage (from the repo root, with the posters in ../hi):  python3 tools/cutouts.py [id ...]
# Needs: pip install rembg pillow numpy   (model: isnet-general-use, downloaded on first run)
#
# CUTS: id -> (source poster, crop box as fractions x0,y0,x1,y1, list of "erase" boxes in the same
#             fractions of the WHOLE poster — used to remove price tags / badges that overlap the product,
#             optional extras {'keep': [polygon, ...], 'hard': True})
#   keep  polygons (poster fractions) forced fully opaque — the matting model drops dark monitor screens
#         and the Dell 5420 keyboard, so their outline is drawn by hand here
#   hard  drop semi-transparent haze (alpha < ~45%) left around the product
import sys, os
from PIL import Image
import numpy as np

HI = os.environ.get('HI', '../hi')
OUT = 'public/img'
S = 560

CUTS = {
    # MSI monitors (posts 28 Nov 2026 and 17 Nov 2026)
    'msi-274qpf-x32': ('M1_0', (0.0, 0.12, 0.995, 0.85), [(0.79, 0.78, 1, 0.87), (0.85, 0.09, 1, 0.14)]),
    'msi-md271ul':    ('M1_1', (0.10, 0.31, 0.88, 0.79), [(0.74, 0.69, 0.88, 0.80)]),
    'msi-346cqdf-e20':('M1_2', (0.0, 0.21, 0.86, 0.80), [(0.75, 0.68, 0.86, 0.80)],
                       {'keep': [[(0.048, 0.300), (0.25, 0.276), (0.45, 0.262), (0.65, 0.247), (0.851, 0.222), (0.851, 0.675), (0.048, 0.675)]]}),
    'msi-255f-x24':   ('M1_3', (0.12, 0.25, 0.80, 0.80), [(0.77, 0.70, 0.80, 0.81)], {'keep': [[(0.134, 0.257), (0.805, 0.257), (0.805, 0.655), (0.134, 0.655)]]}),
    'msi-275qf-e21':  ('M1_4', (0.13, 0.245, 0.83, 0.77), [(0.73, 0.69, 0.83, 0.78)], {'keep': [[(0.141, 0.249), (0.821, 0.249), (0.821, 0.650), (0.141, 0.650)]]}),
    'msi-274f':       ('M7_2', (0.15, 0.24, 0.85, 0.76), [(0.74, 0.685, 0.85, 0.78)], {'keep': [[(0.164, 0.245), (0.844, 0.245), (0.844, 0.648), (0.164, 0.648)]]}),
    'msi-275upd-e14': ('M7_4', (0.07, 0.205, 0.82, 0.79), [(0.76, 0.66, 0.82, 0.79)], {'keep': [[(0.082, 0.222), (0.823, 0.222), (0.823, 0.649), (0.082, 0.649)]]}),
    # fiber
    'huawei-hs8545m': ('N2', (0.24, 0.25, 0.82, 0.74), [(0.24, 0.25, 0.257, 0.52)]),
    'onu-xpon-1g':    ('N3', (0.35, 0.32, 0.84, 0.63), [], {'keep': [[(0.365, 0.345), (0.83, 0.345), (0.83, 0.615), (0.365, 0.615)]]}),
    'huawei-k662d':   ('N5', (0.08, 0.17, 0.62, 0.81), []),
    # laptops (lineup post 18 Nov 2026 + October posts)
    'hp-840-g8':      ('L0', (0.24, 0.135, 0.72, 0.62), []),
    'dell-7410':      ('L2', (0.15, 0.27, 0.78, 0.545), []),
    'hp-1040-x360':   ('L3', (0.17, 0.30, 0.85, 0.545), []),
    'dell-7430':      ('L4', (0.16, 0.27, 0.79, 0.545), []),
    'dell-5410':      ('X42', (0.26, 0.22, 0.93, 0.665), [], {'hard': True}),
    'dell-5420':      ('X66', (0.04, 0.26, 0.87, 0.72), [(0.66, 0.44, 0.87, 0.585)],
                       {'keep': [[(0.130, 0.271), (0.552, 0.310), (0.628, 0.586), (0.86, 0.598), (0.86, 0.64), (0.70, 0.70), (0.506, 0.715), (0.228, 0.652), (0.200, 0.600)]]}),
    # network & power
    'tplink-archer-ax10': ('41_0', (0.32, 0.49, 0.93, 0.91), [(0.32, 0.49, 0.385, 0.78)], {'hard': True}),
    'cisco-2960-48tc-l':  ('X47', (0.05, 0.31, 0.92, 0.50), []),
    'tplink-ls105lp':     ('X57', (0.28, 0.32, 0.78, 0.77), []),
    'mass-mini-dc-ups':   ('X40', (0.29, 0.30, 0.91, 0.63), []),
}
# posters shown in the details window ("الإعلان الأصلي"), incl. extra option posters
ADS = sorted({v[0] for v in CUTS.values()} | {'L1', 'L5', 'L6'})

def main(only):
    from rembg import remove, new_session
    sess = new_session('isnet-general-use')
    os.makedirs(f'{OUT}/p', exist_ok=True); os.makedirs(f'{OUT}/ads', exist_ok=True)
    for pid, entry in CUTS.items():
        if only and pid not in only: continue
        src, box, erase = entry[:3]; extra = entry[3] if len(entry) > 3 else {}
        im = Image.open(f'{HI}/{src}.jpg').convert('RGB'); W, H = im.size
        x0, y0, x1, y1 = [int(v * (W if i % 2 == 0 else H)) for i, v in enumerate(box)]
        c = im.crop((x0, y0, x1, y1))
        f = 1.0
        if max(c.size) < 800:  # upscale small crops before matting for cleaner edges
            f = 800 / max(c.size); c = c.resize((int(c.size[0] * f), int(c.size[1] * f)), Image.LANCZOS)
        cut = remove(c, session=sess)
        arr = np.asarray(cut).copy()
        arr[:, :, :3] = np.asarray(c)  # colours from the poster itself (rembg blacks out what it drops)
        if extra.get('hard'):
            al = arr[:, :, 3].astype(float) / 255
            arr[:, :, 3] = (np.clip((al - 0.45) / 0.35, 0, 1) * 255).astype(np.uint8)
        if extra.get('keep'):  # hand-drawn outlines forced opaque (slightly feathered)
            from PIL import ImageDraw, ImageFilter
            m = Image.new('L', (arr.shape[1], arr.shape[0]), 0); dr = ImageDraw.Draw(m)
            for poly in extra['keep']:
                dr.polygon([((px * W - x0) * f, (py * H - y0) * f) for px, py in poly], fill=255)
            m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.2)))
            arr[:, :, 3] = np.maximum(arr[:, :, 3], m)
        for (ex0, ey0, ex1, ey1) in erase:  # erase boxes are in whole-poster fractions -> crop pixels
            ax0 = int((ex0 * W - x0) * f); ay0 = int((ey0 * H - y0) * f)
            ax1 = int((ex1 * W - x0) * f); ay1 = int((ey1 * H - y0) * f)
            arr[max(0, ay0):max(0, ay1), max(0, ax0):max(0, ax1), 3] = 0
        cut = Image.fromarray(arr, 'RGBA')
        a = arr[:, :, 3]; ys, xs = np.where(a > 40)
        if len(xs) == 0: print('EMPTY', pid); continue
        cut = cut.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
        w, h = cut.size; side = int(max(w, h) * 1.06)
        sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
        sq.alpha_composite(cut, ((side - w) // 2, (side - h) // 2))
        sq.resize((S, S), Image.LANCZOS).save(f'{OUT}/p/{pid}.webp', 'WEBP', quality=84, method=6)
        print('ok', pid, flush=True)
    for src in ADS:
        if only: break
        ad = Image.open(f'{HI}/{src}.jpg').convert('RGB'); ad.thumbnail((900, 900), Image.LANCZOS)
        ad.save(f'{OUT}/ads/{src}.webp', 'WEBP', quality=74, method=6)

if __name__ == '__main__':
    main(set(sys.argv[1:]))
