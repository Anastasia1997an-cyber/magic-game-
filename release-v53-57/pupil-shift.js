 function paintPatch(q,dx,dy){
  const {p,out,rx,ry,pw,ph,midX,midY,inside}=q,o=out.data;o.fill(0);
  // Translate the pupil along chords of its *existing* inner iris. The outer
  // ellipse is a strict pixel fence, not a drawn/replacement eye. A monotonic
  // map compresses a little iris texture on the gaze side and releases it on
  // the other, while retaining the original pupil colour and catchlights.
  // Catchlights are reflections of room light, not painted-on features of the
  // pupil. Retain the original highlight at its exact source pixel and keep it
  // out of the moving texture, so the stronger motion never duplicates a glint.
  if(!q.irisSource){
   const spark=new Uint8Array(pw*ph),strong=new Uint8Array(pw*ph),clean=new Uint8ClampedArray(p);
   for(let z=0;z<inside.length;z++){if(!inside[z])continue;const k=z*4,lo=Math.min(p[k],p[k+1],p[k+2]),hi=Math.max(p[k],p[k+1],p[k+2]);if(lo>130&&hi-lo<57)strong[z]=1;}
   for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const z=y*pw+x,k=z*4;if(!inside[z])continue;
    if(strong[z]){spark[z]=1;continue}const lo=Math.min(p[k],p[k+1],p[k+2]),hi=Math.max(p[k],p[k+1],p[k+2]);if(lo<85||hi-lo>58)continue;
    for(let j=Math.max(0,y-1);j<=Math.min(ph-1,y+1);j++)for(let i=Math.max(0,x-1);i<=Math.min(pw-1,x+1);i++)if(strong[j*pw+i])spark[z]=1;
   }
   for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const z=y*pw+x;if(!spark[z])continue;let sum=0,col=[0,0,0];
    const r=Math.max(3,Math.min(7,Math.ceil(Math.min(rx,ry)*.75)));
    for(let j=Math.max(0,y-r);j<=Math.min(ph-1,y+r);j++)for(let i=Math.max(0,x-r);i<=Math.min(pw-1,x+r);i++){const k=j*pw+i;if(!inside[k]||spark[k])continue;const d=Math.hypot(i-x,j-y);if(d>r||d<.01)continue;const w=1/(d*d);for(let c=0;c<3;c++)col[c]+=p[k*4+c]*w;sum+=w}
    if(sum)for(let c=0;c<3;c++)clean[z*4+c]=col[c]/sum;
   }
   q.irisSource=clean;q.spark=spark;
  }
  const source=q.irisSource,spark=q.spark;
  const ax=dx*Math.min(.39,4.4/rx),ay=dy*Math.min(.32,3.2/ry),len=Math.hypot(ax,ay);
  if(len<.013){q.c.putImageData(out,0,0);return}
  const vx=ax/len,vy=ay/len,a=Math.min(.39,len);
  for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){
   const idx=j*pw+i,k=idx*4;if(!inside[idx]||spark[idx])continue;
   const u=(i-midX)/rx,v=(j-midY)/ry,rad=Math.hypot(u,v),edge=smooth((.90-rad)/.27);
   if(edge<.015)continue;
   const along=u*vx+v*vy,cross=-u*vy+v*vx,chord=Math.sqrt(Math.max(0,.93*.93-cross*cross));if(chord<.05)continue;
   // Preserve the central pupil as a translating, unit-slope interval. Only
   // surrounding iris texture is compressed/stretch-fitted to the unchanged
   // boundary; this avoids the narrow, elongated pupil of an unrestricted warp.
   const z=clamp(along/chord,-.999,.999),core=.50,left=a-core,right=a+core;
   const mappedZ=z<left?-1+(z+1)*(1-core)/(1+left):z>right?core+(z-right)*(1-core)/(1-right):z-a;
   const mapped=chord*mappedZ,delta=(mapped-along)*edge;
   const sx=clamp(i+delta*vx*rx,0,pw-1.001),sy=clamp(j+delta*vy*ry,0,ph-1.001),x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0,idx00=y0*pw+x0,k00=4*idx00,k01=k00+4,k10=k00+4*pw,k11=k10+4;
   // All four source samples and the destination must lie inside the manually
   // registered opaque iris. Eye whites, lashes, lids and face cannot change.
   if(!(inside[idx00]&&inside[idx00+1]&&inside[idx00+pw]&&inside[idx00+pw+1]))continue;
   let changed=false;for(let c=0;c<3;c++){o[k+c]=(source[k00+c]*(1-fx)+source[k01+c]*fx)*(1-fy)+(source[k10+c]*(1-fx)+source[k11+c]*fx)*fy;if(o[k+c]!==p[k+c])changed=true}
   if(changed)o[k+3]=255;
  }
  q.c.putImageData(out,0,0);
 }
