from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

target = Path('public/images')
target.mkdir(parents=True, exist_ok=True)
for source in Path('.source-cache/images').glob('*.jpg'):
    image = Image.open(source).convert('RGB')
    image.save(target / (source.stem + '.webp'), 'WEBP', quality=86, method=6)
    image.thumbnail((640, 360))
    image.save(target / (source.stem + '-640.webp'), 'WEBP', quality=82, method=6)

# Original typography over an authentic screenshot, identified as a development prototype.
image = Image.open('.source-cache/images/landscape.jpg').convert('RGB').resize((1200, 675))
canvas = Image.new('RGB', (1200, 630), '#191d1b')
canvas.paste(image.crop((430, 0, 1200, 630)), (430, 0))
shade = Image.new('RGBA', canvas.size)
draw = ImageDraw.Draw(shade)
draw.rectangle((0, 0, 670, 630), fill=(25, 29, 27, 245))
canvas = Image.alpha_composite(canvas.convert('RGBA'), shade)
draw = ImageDraw.Draw(canvas)
font = 'C:/Windows/Fonts/bahnschrift.ttf'
draw.text((65, 110), 'BOHEMIAN', font=ImageFont.truetype(font, 80), fill='#eeeade')
draw.text((65, 195), 'DRIVE', font=ImageFont.truetype(font, 115), fill='#eeeade')
draw.text((70, 355), 'Cesta je cíl.', font=ImageFont.truetype(font, 37), fill='#c1cdb3')
draw.text((70, 545), 'Dejvax / Vývojový prototyp / Development prototype', font=ImageFont.truetype(font, 20), fill='#eeeade')
canvas.convert('RGB').save(target / 'og.jpg', quality=90)
