from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.misc.transform import Transform
# Custom display alphabet in a 100-unit drawing grid.
letters={
'a':(59,'M42 8Q53 3 55 10L53 58Q59 67 48 69Q35 72 34 62C5 85 -5 54 7 24Q19 -3 42 8Z M35 23C30 10 16 43 23 50Q32 53 35 23Z'),
'b':(56,'M8 -19Q7 -26 26 -24L24 13C59 -13 67 51 35 65Q5 78 5 60Z M24 34L24 52C38 53 43 8 24 34Z'),
'c':(47,'M45 14Q46 27 35 24C23 5 11 67 35 48Q51 38 44 57C17 85 -7 60 8 23Q20 -5 40 7Z'),
'd':(58,'M39 -19Q39 -25 56 -23L53 61Q52 72 36 66L35 61C2 87 -5 42 12 17Q21 3 37 9Z M36 23C24 13 14 64 30 49Q36 43 36 23Z'),
'e':(51,'M21 45Q19 60 42 45Q54 41 45 58C15 84 -6 56 9 23C28 -16 78 16 21 45Z M22 33C43 23 31 7 22 33Z'),
'h':(57,'M8 -21Q10 -27 26 -23L24 16Q53 -9 53 21L52 64Q49 71 33 67L34 31Q35 20 24 34L22 65Q14 71 5 67Z'),
'i':(27,'M6 12Q8 5 24 9L22 64Q16 71 4 66Z M6 -6C2 -22 31 -24 24 -7Q19 1 6 -6Z'),
'l':(29,'M8 -20Q10 -27 26 -23L22 64Q15 72 4 66Z'),
'n':(57,'M6 11Q12 4 23 10L24 16Q54 -9 53 23L52 64Q45 71 34 67L35 29Q35 21 24 35L22 65Q11 71 4 66Z'),
'o':(55,'M32 5C67 2 56 68 23 69C-8 71 3 7 32 5Z M32 20C22 17 16 58 26 53C34 51 40 20 32 20Z'),
'r':(53,'M7 10Q18 3 24 11C48 -8 66 23 36 45L51 58Q55 67 40 68L23 55L22 65Q12 70 5 66Z M24 25L23 39C40 30 37 14 24 25Z'),
's':(46,'M43 23Q39 29 32 23C17 10 17 24 30 31C62 51 36 82 6 64Q0 58 6 45Q10 43 17 51C32 61 33 51 20 43C-9 27 9 -3 36 7Q45 10 43 23Z'),
't':(40,'M10 -6Q12 -12 29 -10L28 8L38 8Q42 18 36 22L27 23L26 48Q27 54 35 51Q43 58 34 65Q5 78 7 51L9 24L3 24Q-2 17 3 10L10 9Z'),
'u':(57,'M6 13Q8 4 25 9L23 45Q24 59 34 41L37 11Q42 5 54 9L52 63Q48 71 36 67L34 60Q1 84 5 45Z'),
'C':(64,'M60 -3Q59 19 47 7C26 -21 10 83 46 41Q61 27 59 48C29 92 -10 61 10 4Q26 -36 53 -19Q62 -14 60 -3Z'),
'D':(68,'M8 -17C85 -51 83 72 9 68Q1 67 5 52Z M28 -3L25 48C50 40 55 -7 28 -3Z'),
'S':(58,'M53 1Q50 11 39 1C25 -10 16 1 36 15C78 45 44 85 7 63Q0 56 7 37Q12 35 20 45C34 59 46 45 28 34C-17 8 13 -39 48 -18Q56 -14 53 1Z'),
}
for v in 'aeiou':
 if v in letters:
  w,d=letters[v]
  letters[dict(a='á',e='é',i='í',o='ó',u='ú')[v]]=(w,d.split(' M6 -6')[0]+' M21 -5L33 -24Q42 -28 48 -18L31 -3Q23 0 21 -5Z')
letters[' ']=(26,'')
fb=FontBuilder(1000,isTTF=True)
names={ord(k):'uni%04X'%ord(k) for k in letters}
fb.setupGlyphOrder(['.notdef']+list(names.values()))
fb.setupCharacterMap(names)
gly={'.notdef':TTGlyphPen(None).glyph()};metrics={'.notdef':(500,0)}
for k,(w,d) in letters.items():
 pen=TTGlyphPen(None)
 if d:parse_path(d,TransformPen(Cu2QuPen(pen,1,reverse_direction=True),Transform(10,0,0,-10,0,670)))
 g=pen.glyph();name=names[ord(k)];gly[name]=g
 metrics[name]=(w*10,min((p[0] for p in getattr(g,'coordinates',[])),default=0))
fb.setupGlyf(gly);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=980,descent=-140)
fb.setupNameTable({'familyName':'Curro Rotulo','styleName':'Regular','fullName':'Curro Rotulo Regular','psName':'CurroRotulo-Regular'})
fb.setupOS2(sTypoAscender=980,sTypoDescender=-140,usWinAscent=980,usWinDescent=140)
fb.setupPost();fb.setupMaxp();fb.save('public/fonts/curro-rotulo.ttf')
