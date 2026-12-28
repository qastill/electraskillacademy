import sys; from PIL import Image, ImageDraw; import os
d, o, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(','); K = int(sys.argv[4]) if len(sys.argv) > 4 else 6; w, h = 330, 206
R = -(-len(ids)//K); im = Image.new('RGB', (K*w, R*(h+16)), 'white'); dr = ImageDraw.Draw(im)
for i, x in enumerate(ids):
    f = f'{d}/{x}.png'
    if os.path.exists(f): im.paste(Image.open(f).convert('RGB').resize((w-4, h)), ((i % K)*w, i//K*(h+16)+14))
    dr.text(((i % K)*w+3, i//K*(h+16)+1), x, fill='black')
im.save(o)
