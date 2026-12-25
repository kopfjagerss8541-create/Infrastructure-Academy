"""Original silent miniature teaching films, generated from geometric classroom models."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math, subprocess, textwrap
out=Path(__file__).resolve().parents[1]/'dist'/'films';out.mkdir(exist_ok=True)
W,H=720,404; FPS=12; SECONDS=12
face='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=lambda size,b=False:ImageFont.truetype(bold if b else face,size)
navy='#102331';cyan='#63D0CB';gold='#E7B16C';pale='#E3EBEE';muted='#95B0BD';bg='#142D3E'
films=[
('foundations','Stress and strain','Force produces deformation','Stress = force / area','Strain = change in length / original length'),
('electricity','Transformer model','Alternating excitation creates changing flux','Magnetic coupling links the two windings','Ideal voltage ratio follows turns ratio'),
('oil','Fluid energy','An ideal pump transfers energy to liquid','Flow is volume per unit time','Useful fluid work is smaller than input when losses occur'),
('water','Physical filtration','A mixture can contain suspended particles','A model screen passes some smaller particles','Visual clarity alone does not prove safety'),
('maritime','Floating equilibrium','A floating model displaces water','Buoyant force equals displaced fluid weight','A heavier floating model displaces more water'),
('rail','Kinetic energy','A model wheel rolls as energy changes','Kinetic energy = 1/2 × mass × speed²','Doubling speed quadruples kinetic energy'),
('telecom','Wave frequency and wavelength','A physical waveform can represent information','Frequency measures cycles per second','At fixed propagation speed, wavelength = speed / frequency'),
('data','Heat transfer','A powered computing model releases heat','A heat sink transfers heat to surrounding fluid','Compare energy over a defined measurement boundary'),
('ot','Feedback control','A measured quantity begins below a reference','An abstract correction reduces the difference','Real control needs qualified verification'),
('manufacturing','Deformation and dimension','A teaching sample is loaded in compression','The shape changes under applied load','Measurement checks the resulting geometry'),
('health','Measurement uncertainty','A sensor indicates a physical quantity','Measurements vary around a reference','Repeatability is different from accuracy'),
('risk','Life-cycle cost','Two fictional tools have different purchase prices','Ownership adds operating and maintenance expenses','Compare equal service over a common time horizon'),
]
def line(d, pts, color=cyan, width=4):d.line(pts,fill=color,width=width)
def rect(d, box, color, outline=None):d.rounded_rectangle(box, radius=7,fill=color,outline=outline,width=2)
def txt(d,x,y,s,size=17,color=pale,b=False):d.text((x,y),s,font=f(size,b),fill=color)
def arrow(d,x,y,X,Y,col=gold):
 line(d,[(x,y),(X,Y)],col,3);ang=math.atan2(Y-y,X-x)
 d.polygon([(X,Y),(X-11*math.cos(ang-.5),Y-11*math.sin(ang-.5)),(X-11*math.cos(ang+.5),Y-11*math.sin(ang+.5))],fill=col)
def frame(kind,title,phases,n):
 t=n/FPS; u=t/SECONDS; phase=min(2,int(t/4)); im=Image.new('RGB',(W,H),navy);d=ImageDraw.Draw(im)
 txt(d,24,15,'ENGINEERING CLASSROOM FILM',12,muted,True);txt(d,24,35,title,27,pale,True)
 rect(d,(24,82,696,297),bg)
 x1,x2,y1,y2=48,672,103,275
 if kind=='foundations':
  a=50+int(100*u);rect(d,(120,165,480+a,203),cyan);line(d,[(120,151),(120,216)],muted,3);arrow(d,480+a,184,645,184);arrow(d,120,184,65,184)
  txt(d,120,229,'Original length',14,muted);txt(d,460,229,'Stretch',14);txt(d,250,112,'Tension in a teaching specimen',17)
 elif kind=='electricity':
  rect(d,(232,112,487,254),'#355669',cyan);rect(d,(273,147,446,221),bg)
  for k in range(6):d.ellipse((190+k*9,139,221+k*9,230),outline=gold,width=3)
  for k in range(10):d.ellipse((450+k*5,139,483+k*5,230),outline=cyan,width=2)
  a=math.sin(t*3); line(d,[(281,132),(435,132)],gold if a>0 else cyan,5)
  arrow(d,290 if a>0 else 430,132,430 if a>0 else 290,132,cyan)
  txt(d,74,108,'Primary',16,gold);txt(d,541,108,'Secondary',16,cyan);txt(d,286,260,'Changing magnetic flux',14,muted)
  txt(d,55,251,'Low-voltage model',13,muted)
 elif kind=='oil':
  rect(d,(64,155,654,217),'#335568',muted);d.ellipse((300,127,382,245),fill='#243E50',outline=cyan,width=3)
  a=t*4
  for k in range(4):
   th=a+k*math.pi/2;line(d,[(341,186),(341+32*math.cos(th),186+32*math.sin(th))],gold,6)
  for k in range(11):
   x=70+(k*57+t*46)%575
   if not 295<x<385:d.ellipse((x,177,x+10,187),fill=cyan)
  txt(d,73,119,'Fluid',15);txt(d,282,103,'Impeller model',15);txt(d,490,119,'Transported fluid',15);arrow(d,475,240,620,240)
 elif kind=='water':
  rect(d,(64,124,656,242),'#315D73',muted)
  for k in range(12):
   x=72+(k*43+t*30)%570; y=140+(k*17)%88;d.ellipse((x,y,x+5,y+5),fill=cyan)
  for k in range(7):
   x=73+(k*40+t*24)%267; y=140+(k*13)%81;d.ellipse((x,y,x+13,y+13),fill=gold)
  for q in range(129,238,10):line(d,[(350,q),(350,q+6)],pale,5)
  txt(d,90,251,'Suspended particles',14,gold);txt(d,308,105,'Screen',15);txt(d,467,251,'Smaller particles pass',14)
 elif kind=='maritime':
  water=211;d.rectangle((45,water,675,281), fill='#246381')
  h=7+25*u;d.polygon([(208,155+h),(512,155+h),(478,228+h),(242,228+h)],fill=pale,outline=cyan);rect(d,(266,119+h,454,155+h),gold)
  line(d,[(45,water),(675,water)],cyan,3);arrow(d,360,111+h,360,147+h,gold);arrow(d,360,272,360,242+h,cyan)
  txt(d,60,110,'Weight',16,gold);txt(d,530,249,'Buoyancy',15,cyan);txt(d,58,249,'Water',15)
 elif kind=='rail':
  line(d,[(62,252),(659,252)],muted,5);x=100+(n*3)%430
  d.ellipse((x,165,x+82,247),fill='#2A5266',outline=cyan,width=4)
  for k in range(4):
   a=t*4+k*math.pi/2;line(d,[(x+41,206),(x+41+34*math.cos(a),206+34*math.sin(a))],pale,4)
  txt(d,54,108,'Slow',15,muted);txt(d,588,108,'Faster',15,muted);arrow(d,100,135,620,135,gold)
  txt(d,275,265,'Kinetic energy scales with speed²',15)
 elif kind=='telecom':
  line(d,[(54,195),(665,195)],muted,2)
  freq=2+2*u
  pts=[(x,195-52*math.sin((x-54)/612*2*math.pi*freq-t*3)) for x in range(54,666,3)]
  line(d,pts,cyan,4);span=612/freq;arrow(d,66,263,int(66+span),263,gold);txt(d,68,110,'Higher frequency → shorter wavelength',16)
 elif kind=='data':
  rect(d,(78,137,189,242),'#C27A50',gold);txt(d,98,177,'Heat',19,navy,True)
  for k in range(6):rect(d,(225+k*22,120,241+k*22,252),'#728E9A')
  for k in range(15):
   x=360+(k*24+t*30)%278;y=130+(k*19)%112;d.ellipse((x,y,x+7,y+7),fill=gold)
  txt(d,223,264,'Heat sink fins',15);txt(d,486,108,'Energy transfer',15);arrow(d,407,233,638,233,cyan)
 elif kind=='ot':
  d.line((57,265,664,265),fill=muted,width=2);d.line((57,110,57,265),fill=muted,width=2);line(d,[(57,144),(663,144)],gold,2)
  pts=[(x,252-105*(1-math.exp(-5*(x-57)/606))) for x in range(57,min(665,57+int(606*u))+1,4)]
  if len(pts)>1:line(d,pts,cyan,4)
  txt(d,435,118,'Reference',15,gold);txt(d,75,233,'Measured state',15,cyan);txt(d,575,269,'Time',13,muted)
 elif kind=='manufacturing':
  a=math.sin(math.pi*u);h=62-38*a; mid=360;ww=170+55*a
  rect(d,(190,248,530,260),'#9CB0B8');rect(d,(int(mid-ww/2),int(248-h),int(mid+ww/2),248),gold)
  rect(d,(190,int(205-62*a),530,int(218-62*a)),'#7997A4');arrow(d,360,105,360,int(190-62*a),cyan)
  txt(d,60,120,'Press model',16);txt(d,491,266,'Sample',15,gold)
 elif kind=='health':
  line(d,[(60,195),(660,195)],gold,2)
  pts=[(x,211+6*math.sin(x*.10)+5*math.sin(x*.26)) for x in range(64,min(660,64+int(596*u))+1,4)]
  if len(pts)>1:line(d,pts,cyan,4)
  txt(d,438,168,'Reference',16,gold);txt(d,75,230,'Repeated readings (illustrative)',16,cyan);txt(d,75,110,'An offset may remain despite small spread',15)
 elif kind=='risk':
  a=200+50*5*u;b=320+20*5*u;scale=.29
  rect(d,(180,270-int(a*scale),300,270),gold);rect(d,(418,270-int(b*scale),538,270),cyan)
  txt(d,193,116,f'${a:.0f}',18,gold,True);txt(d,431,116,f'${b:.0f}',18,cyan,True);txt(d,180,274,'Tool A',15);txt(d,418,274,'Tool B',15);txt(d,56,105,'Teaching example',13,muted)
 txt(d,25,310,f'PHASE {phase+1} OF 3',12,muted,True)
 cap=phases[phase]; yy=329
 for row in textwrap.wrap(cap,65):
  txt(d,25,yy,row,17,pale,True);yy+=22
 d.rectangle((24,387,696,390),fill='#335468');d.rectangle((24,387,24+int(672*u),390),fill=cyan)
 return im
for kind,title,*phases in films:
 target=out/(kind+'.mp4')
 p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','26','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],stdin=subprocess.PIPE)
 for n in range(FPS*SECONDS):p.stdin.write(frame(kind,title,phases,n).tobytes())
 p.stdin.close();assert p.wait()==0
 print(kind,target.stat().st_size,flush=True)
