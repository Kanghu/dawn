#!/usr/bin/env python3
"""Imagini „la scară” pentru candelabre/lustre: cote de diametru/lungime și înălțime desenate pe poză.

Moduri:
  python3 make_images.py overlay            -> out/overlay/<rank>.png (strat transparent, fără poză)
  python3 make_images.py compose <dir_poze> -> out/final/<rank>.jpg (poza + cote la marginile produsului)
                                               poza se caută ca <dir_poze>/<numele fișierului din products.json>
  python3 make_images.py table              -> out/table/<rank>.png (card „tabel de dimensiuni”)

Nimic nu se încarcă în Shopify. Fișierele rezultate se aprobă manual.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
S = 1200                      # pânza finală 1200x1200
PH = (40, 40, 1030, 1030)     # zona pozei (x0,y0,x1,y1)
INK = (34, 34, 34, 255)
ACC = (176, 137, 64, 255)     # auriu discret


def font(sz, bold=True):
    return ImageFont.truetype(FONT_B if bold else FONT_R, sz)


def arrow_h(d, x0, x1, y, col, w=4, head=18):
    d.line([(x0, y), (x1, y)], fill=col, width=w)
    d.polygon([(x0, y), (x0 + head, y - head // 2), (x0 + head, y + head // 2)], fill=col)
    d.polygon([(x1, y), (x1 - head, y - head // 2), (x1 - head, y + head // 2)], fill=col)
    for x in (x0, x1):
        d.line([(x, y - 22), (x, y + 22)], fill=col, width=w)


def arrow_v(d, y0, y1, x, col, w=4, head=18):
    d.line([(x, y0), (x, y1)], fill=col, width=w)
    d.polygon([(x, y0), (x - head // 2, y0 + head), (x + head // 2, y0 + head)], fill=col)
    d.polygon([(x, y1), (x - head // 2, y1 - head), (x + head // 2, y1 - head)], fill=col)
    for y in (y0, y1):
        d.line([(x - 22, y), (x + 22, y)], fill=col, width=w)


def label(img, text, cx, cy, sz=44, rotate=False, col=INK):
    f = font(sz)
    tmp = Image.new("RGBA", (900, sz + 30), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    bbox = td.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad = 12
    box = Image.new("RGBA", (tw + 2 * pad, th + 2 * pad + 6), (255, 255, 255, 235))
    ImageDraw.Draw(box).text((pad - bbox[0], pad - bbox[1]), text, font=f, fill=col)
    if rotate:
        box = box.rotate(90, expand=True)
    img.alpha_composite(box, (int(cx - box.width / 2), int(cy - box.height / 2)))


def w_text(p):
    return (f"Ø {p['w']} cm" if p["shape"] == "round" else f"{p['w']} cm")


def draw_dims(img, p, box):
    """box = marginile produsului pe pânză (x0,y0,x1,y1)."""
    d = ImageDraw.Draw(img)
    x0, y0, x1, y1 = box
    yb = min(y1 + 55, S - 70)
    arrow_h(d, x0, x1, yb, INK)
    label(img, w_text(p), (x0 + x1) / 2, yb)
    if p["shape"] == "rect" and p.get("d"):
        label(img, f"adâncime {p['d']} cm", (x0 + x1) / 2, yb + 62, sz=30, col=(80, 80, 80, 255))
    if p.get("h"):
        xr = min(x1 + 60, S - 60)
        arrow_v(d, y0, y1, xr, INK)
        label(img, f"{p['h']} cm", xr, (y0 + y1) / 2, rotate=True)
    extra = []
    if p.get("chain"):
        extra.append(f"+ lanț {p['chain']} cm")
    if p.get("hmax"):
        extra.append(f"înălțime max. {p['hmax']} cm")
    if extra:
        label(img, " · ".join(extra), S / 2, 34, sz=30, col=ACC)


def overlay(p):
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw_dims(img, p, PH)
    return img


def product_bbox(photo, thr=238, skip_chain=False):
    g = photo.convert("L").point(lambda v: 255 if v < thr else 0)
    bb = g.getbbox() or (0, 0, photo.width, photo.height)
    if skip_chain:
        # lanțul/tija e îngust: corpul începe la primul rând mai lat de 25% din lățimea produsului
        x0, y0, x1, y1 = bb
        minw = 0.25 * (x1 - x0)
        px = g.load()
        for y in range(y0, y1):
            xs = [x for x in range(x0, x1, 2) if px[x, y]]
            if xs and xs[-1] - xs[0] > minw:
                bb = (x0, y, x1, y1)
                break
    return bb


def compose(p, photo_path):
    ph = Image.open(photo_path).convert("RGB")
    canvas = Image.new("RGBA", (S, S), (255, 255, 255, 255))
    # micșorăm poza ca să lăsăm loc cotelor jos și în dreapta
    tw = PH[2] - PH[0]
    ph = ph.resize((tw, int(ph.height * tw / ph.width)))
    canvas.paste(ph, (PH[0], PH[1]))
    bx = product_bbox(ph, skip_chain=bool(p.get('chain') or p.get('hmax')))
    box = (PH[0] + bx[0], PH[1] + bx[1], PH[0] + bx[2], PH[1] + bx[3])
    draw_dims(canvas, p, box)
    return canvas.convert("RGB")


def table_card(p):
    rows = []
    if p.get("w"):
        rows.append(("Diametru" if p["shape"] == "round" else "Lungime", f"{p['w']} cm"))
    if p.get("d"):
        rows.append(("Lățime", f"{p['d']} cm"))
    if p.get("h"):
        rows.append(("Înălțime corp", f"{p['h']} cm"))
    if p.get("chain"):
        rows.append(("Lanț / suspensie", f"{p['chain']} cm"))
    if p.get("hmax"):
        rows.append(("Înălțime maximă (cu lanț)", f"{p['hmax']} cm"))
    W, H = 1200, 260 + 80 * len(rows)
    img = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    d = ImageDraw.Draw(img)
    d.text((60, 50), "Dimensiuni", font=font(56), fill=INK)
    d.text((60, 125), p["name"], font=font(32, False), fill=(90, 90, 90, 255))
    y = 210
    for i, (k, v) in enumerate(rows):
        if i % 2 == 0:
            d.rectangle([60, y - 10, W - 60, y + 62], fill=(246, 243, 236, 255))
        d.text((90, y), k, font=font(36, False), fill=INK)
        d.text((W - 90 - d.textlength(v, font=font(36)), y), v, font=font(36), fill=INK)
        y += 80
    return img


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "overlay"
    prods = json.load(open(os.path.join(HERE, "products.json")))
    outdir = os.path.join(HERE, "out", {"overlay": "overlay", "compose": "final", "table": "table"}[mode])
    os.makedirs(outdir, exist_ok=True)
    for p in prods:
        if not p.get("w") or p["status"] == "blocat":
            print(f"#{p['rank']} sărit ({p['status']})")
            continue
        name = f"{p['rank']:02d}-{p['id']}"
        if mode == "overlay":
            overlay(p).save(os.path.join(outdir, name + ".png"))
        elif mode == "table":
            table_card(p).convert("RGB").save(os.path.join(outdir, name + ".png"))
        else:
            src = os.path.join(sys.argv[2], p["img"].split("?")[0])
            if not os.path.exists(src):
                print(f"#{p['rank']} lipsește poza {src}")
                continue
            compose(p, src).save(os.path.join(outdir, name + ".jpg"), quality=90)
        print(f"#{p['rank']} ok -> {name}")


if __name__ == "__main__":
    main()
