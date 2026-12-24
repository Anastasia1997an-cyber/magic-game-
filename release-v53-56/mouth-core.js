/* ELLA_NATURAL_MOUTH_V555: Preserve the approved painted smile; only the
   source sprite's own mouth pixels are gently reshaped for a concerned pout. */
const ellaMouthMap=Object.freeze(__ELLA_MOUTH_MAP__);
function ellaNaturalPout(ctx,img,asset){
 const file=ellaArtURL(asset).split('/').pop(),mark=ellaMouthMap[file];
 const w=img.naturalWidth,h=img.naturalHeight;if(!mark||w!==mark[0]||h!==mark[1])return false;
 const [, ,cx,cy,rx,ry,angle,opened]=mark;if(rx<4||ry<1.6||opened===2)return false;
 const cos=Math.cos(angle),sin=Math.sin(angle),extentX=rx*1.55,extentY=ry*1.84;
 const bx=Math.ceil(Math.abs(cos)*extentX+Math.abs(sin)*extentY+3),by=Math.ceil(Math.abs(sin)*extentX+Math.abs(cos)*extentY+3);
 const x0=Math.floor(cx)-bx,y0=Math.floor(cy)-by,W=bx*2+1,H=by*2+1;
 if(x0<0||y0<0||x0+W>w||y0+H>h||W*H>26000)return false;
 const original=ctx.getImageData(x0,y0,W,H),out=ctx.createImageData(W,H),p=original.data,q=out.data;q.set(p);
 const px=cx-x0,py=cy-y0;
 function uv(x,y){const X=x-px,Y=y-py;return[X*cos+Y*sin,-X*sin+Y*cos]}
 let lip=0,total=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const [u,v]=uv(i,j);if(Math.abs(u)>rx*.58||Math.abs(v)>ry*.58)continue;
  const k=4*(j*W+i);total++;if(p[k+3]>245&&p[k]-p[k+1]>18&&p[k]-p[k+2]>15&&(p[k+1]<142||p[k]-p[k+1]>48))lip++;
 }
 if(!total||lip/total<.20)return false;
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const fade=(a,inner,edge)=>ease((edge-Math.abs(a))/(edge-inner));
 // Inverse mapping narrows and nearly closes an open smile, retaining its
 // authentic line, lip texture and light. Outside the lip support, identity.
 function sourceAxis(a,r,scale,edge){const n=Math.abs(a)/(r*edge);if(n>=1)return a;return a*(1+(1/scale-1)*Math.pow(1-n*n,3));}
 let changed=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const [u,v]=uv(i,j),gateY=fade(v,ry*.68,extentY),gateX=fade(u,rx*.83,extentX),k=4*(j*W+i);
  if(!gateX||!gateY||p[k+3]<249)continue;
  const su=u+(sourceAxis(u,rx,opened?.78:.90,1.55)-u)*gateY;
  const profile=Math.min(1,Math.abs(su)/rx),bend=rx*(opened?(-.070+.19*profile*profile):(-.075+.19*profile*profile))*gateX*gateY;
  const vt=v-bend,sv=vt+(sourceAxis(vt,ry,opened?.43:.87,1.84)-vt)*gateX;
  const sx=px+su*cos-sv*sin,sy=py+su*sin+sv*cos;
  if(sx<0||sy<0||sx>=W-1||sy>=H-1||Math.abs(sx-i)+Math.abs(sy-j)<.005)continue;
  const ax=Math.floor(sx),ay=Math.floor(sy),fx=sx-ax,fy=sy-ay,a0=4*(ay*W+ax),a1=a0+4,a2=a0+4*W,a3=a2+4;
  if(Math.min(p[a0+3],p[a1+3],p[a2+3],p[a3+3])<249)continue;
  for(let c=0;c<3;c++)q[k+c]=Math.round((p[a0+c]*(1-fx)+p[a1+c]*fx)*(1-fy)+(p[a2+c]*(1-fx)+p[a3+c]*fx)*fy);
  q[k+3]=p[k+3];changed++;
 }
 if(!changed)return false;
 // Draw only the local sampled mouth pixels. No hard skin patch, invented
 // lipstick color, whole-face re-render, or change to transparent hair edges.
 ctx.putImageData(out,x0,y0);return true;
}
