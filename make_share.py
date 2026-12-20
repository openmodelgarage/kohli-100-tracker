"""Regenerates og.png (1200x630 share image) from data.js. Run after every data.js change: python make_share.py"""
import re, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__))
d = open(os.path.join(here, 'data.js'), encoding='utf-8').read()
g = lambda k: int(re.search(k + r':\s*(\d+)', d).group(1))
total = g('test') + g('odi') + g('t20i'); target = g('target'); togo = target - total
F = lambda n, s: ImageFont.truetype(r'C:\Windows\Fonts\%s.ttf' % n, s)
im = Image.new('RGB', (1200, 630), '#0d0f12'); dr = ImageDraw.Draw(im)
gold, dim = '#e8b44a', '#8d97a5'
dr.text((70, 60), 'VIRAT KOHLI  ·  ROAD TO 100 HUNDREDS', font=F('segoeuib', 34), fill=dim)
dr.text((70, 130), str(total), font=F('segoeuib', 300), fill=gold)
w = dr.textlength(str(total), font=F('segoeuib', 300))
dr.text((70 + w + 20, 330), '/ %d' % target, font=F('segoeuib', 90), fill=dim)
dr.rounded_rectangle((70, 470, 1130, 494), 12, fill='#262c35')
dr.rounded_rectangle((70, 470, 70 + 1060 * total // target, 494), 12, fill=gold)
dr.text((70, 515), '%d to go' % togo, font=F('segoeuib', 48), fill='#eef1f5')
dr.text((1130, 530), 'Open Model Garage · unofficial fan tracker', font=F('segoeui', 26), fill=dim, anchor='ra')
im.save(os.path.join(here, 'og.png'))
print('og.png', total, '/', target)
