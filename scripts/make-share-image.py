"""Draws public/share.png, the image shown in link previews (1200 x 630).
Needs Pillow and the DejaVu fonts. Run again after changing the text below:
python3 scripts/make-share-image.py"""
from PIL import Image, ImageDraw, ImageFont

NAME = 'Erwan Zamora Medina'
LINE = 'Lattice Boltzmann methods on GPU for real-time aerodynamics'
URL = 'erwanzamora.github.io'
FONTS = '/usr/share/fonts/truetype/dejavu/'

img = Image.new('RGB', (1200, 630), '#fcfcfb')
draw = ImageDraw.Draw(img)
draw.rectangle((0, 0, 1200, 12), fill='#1d5aa3')
draw.text((90, 220), NAME, font=ImageFont.truetype(FONTS + 'DejaVuSans-Bold.ttf', 72), fill='#1b1d21')
draw.text((90, 330), LINE, font=ImageFont.truetype(FONTS + 'DejaVuSans.ttf', 34), fill='#4a4f57')
draw.text((90, 520), URL, font=ImageFont.truetype(FONTS + 'DejaVuSans.ttf', 28), fill='#1d5aa3')
img.save('public/share.png', optimize=True)
