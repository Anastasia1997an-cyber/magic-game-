"""Mira facial reaction: bend the existing sprite's lips, never repaint skin.
Run after existing costume/game patches; modifies game.html only.
"""
from pathlib import Path
import sys
game=Path(sys.argv[1])
s=game.read_text()
anchor='function drawHeroEmotion(mood){'
assert s.count(anchor)==1
# Existing frame metadata is authored in sprite coordinates. Check that the
# mouth area fits fully inside the artwork; if not, retain original face.
helper=r"""
function miraMouthWarp(ctx,img,x,y,d,mood){
 if(mood!=='sad'||!Number.isFinite(d)||!Number.isFinite(x)||!Number.isFinite(y)||d<16)return false;
 const w=ctx.canvas.width,h=ctx.canvas.height,rx=Math.ceil(d*.49),ry=Math.ceil(d*.35),
       xx=Math.floor(x)-rx,yy=Math.floor(y)-ry,W=2*rx+1,H=2*ry+1;
 if(xx<0||yy<0||xx+W>w||yy+H>h)return false;
 const source=document.createElement('canvas');source.width=W;source.height=H;
 const sc=source.getContext('2d',{willReadFrequently:true});if(!sc)return false;
 sc.drawImage(img,xx,yy,W,H,0,0,W,H);
 const src=sc.getImageData(0,0,W,H), out=ctx.createImageData(W,H);
 const p=src.data, q=out.data, cx=x-xx,cy=y-yy;
 // Require opaque portrait pixels around the mouth, not hair, clothing,
 // veils or transparency. Do not deform a misregistered face.
 const samples=[[-.36,0],[.36,0],[0,.25],[-.25,.18],[.25,.18]];
 const offsets=samples.map(([a,b])=>4*(Math.round(cy+b*d)*W+Math.round(cx+a*d)));
 if(offsets.some(i=>p[i+3]<245||p[i]<110||p[i]-p[i+2]<10||p[i]<p[i+1]))return false;
 let lip=0,pixel=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  if(Math.abs((i-cx)/d)>.25||Math.abs((j-cy)/d)>.10)continue;
  const k=4*(j*W+i);pixel++;
  if(p[k+3]>245&&p[k]-p[k+1]>24&&p[k]-p[k+2]>20)lip++;
 }
 if(pixel===0||lip/pixel<.06)return false;
 // Move only the source sprite's own pixels. Slightly lift the center
 // and lower the mouth corners, with a smooth taper to the original skin.
 // No drawn lips, opaque patches, dark outlines or artificial color.
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const u=(i-cx)/d,v=(j-cy)/d,k=4*(j*W+i);
  if(Math.abs(u)>=.48||Math.abs(v)>=.32)continue;
  const edgeX=Math.abs(u)<=.36?1:Math.pow(Math.cos(Math.PI*.5*(Math.abs(u)-.36)/.12),2),
        edgeY=Math.pow(Math.cos(Math.PI*.5*Math.abs(v)/.32),2);
  const a=Math.min(1,Math.abs(u)/.36), bend=(-.066+.10*a*a)*edgeX*edgeY;
  const sy=Math.max(0,Math.min(H-1,j-bend*d)),y0=Math.floor(sy),y1=Math.min(H-1,y0+1),f=sy-y0;
  if(Math.abs(sy-j)<.005)continue;
  for(let c=0;c<4;c++)q[k+c]=Math.round(p[4*(y0*W+i)+c]*(1-f)+p[4*(y1*W+i)+c]*f);
 }
 ctx.putImageData(out,xx,yy);return true;
}
"""
s=s.replace(anchor,helper+anchor,1)
a="if(facePatch(canvas.getContext('2d'),img,x,y,d,mood,false))host.append(canvas);"
assert s.count(a)==1
# Happy effect remains unchanged; sad needs use the safe image warp, which
# returns false rather than covering the original art if metadata is invalid.
s=s.replace(a,"const c=canvas.getContext('2d');if(c&&(mood==='sad'?miraMouthWarp(c,img,x,y,d,mood):facePatch(c,img,x,y,d,mood,false)))host.append(canvas);",1)
game.write_text(s)
