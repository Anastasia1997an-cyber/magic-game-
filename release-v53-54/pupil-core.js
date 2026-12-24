 const irisRegistry=__IRIS_MAP__;
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 function current(node){
  const hero=node===girl,host=node.querySelector(hero?'.paintedCharacter':'.paintedBeast');if(!host||node.querySelector('.spaCucumbers')||!node.isConnected)return null;
  if(hero&&(!node.matches('.vanitySeated,.bathing')||node.dataset.outfit==='myPortraitV37'))return null;
  if(hero&&node.classList.contains('vanitySeated')&&(dressingData().glasses!=='none'||dressingData().eyes!=='natural'))return null;
  const img=[...host.querySelectorAll(':scope>img.paintPose')].find(i=>i.complete&&i.naturalWidth&&i.offsetWidth&&Number(getComputedStyle(i).opacity)>.9&&getComputedStyle(i).visibility!=='hidden'&&getComputedStyle(i).display!=='none');
  if(!img)return null;
  const w=img.naturalWidth,h=img.naturalHeight,src=img.getAttribute('src')||'',file=src.split('/').pop()?.split('?')[0];
  // Use only manually verified original frame geometry, never infer an eye from a
  // different outfit, a lazy-loading fallback, or a player's uploaded photograph.
  const reg=irisRegistry[file];if(!reg||reg.size[0]!==w||reg.size[1]!==h||src.startsWith('data:')||src.startsWith('blob:'))return null;
  if(hero&&node.classList.contains('bathing')&&!img.classList.contains('pose-bath'))return null;
  if(hero&&node.classList.contains('bathing')&&(activeHeroBathAsset().w!==w||activeHeroBathAsset().h!==h))return null;
  return{hero,host,img,w,h,eyes:reg.iris};
 }
 function makePatch(info,eye){
  const [cx,cy,rx,ry]=eye,{w,h,img}=info,xx=Math.floor(cx-rx)-1,yy=Math.floor(cy-ry)-1,pw=Math.ceil(cx+rx)-xx+2,ph=Math.ceil(cy+ry)-yy+2;
  if(xx<0||yy<0||xx+pw>w||yy+ph>h||pw*ph>4000||rx<2||ry<2)return null;
  const canvas=document.createElement('canvas');canvas.width=pw;canvas.height=ph;canvas.className='careGazeEye pupilOnly';canvas.setAttribute('aria-hidden','true');canvas.style.pointerEvents='none';
  // QA/registration metadata, in source pixels. The alpha mask is mathematically fenced by this ellipse.
  canvas.dataset.pupilBounds=[xx,yy,cx,cy,rx,ry].join(',');
  const c=canvas.getContext('2d',{willReadFrequently:true});if(!c)return null;c.drawImage(img,xx,yy,pw,ph,0,0,pw,ph);
  const data=c.getImageData(0,0,pw,ph),p=data.data,midX=cx-xx,midY=cy-yy;let dark=0,total=0;
  // The actual source pupil is dark; reject if this isn't the original registered iris.
  for(let j=0;j<ph;j++)for(let i=0;i<pw;i++)if(Math.hypot((i-midX)/rx,(j-midY)/ry)<.48){let k=(j*pw+i)*4;total++;if(p[k+3]>245&&Math.min(p[k],p[k+1],p[k+2])<110&&Math.max(p[k],p[k+1],p[k+2])<155)dark++;}
  if(dark/Math.max(1,total)<.33)return null;
  // Independently fence every destination sample. No eye whites, lash lines or
  // skin are part of the authored inner-iris envelope, including its antialias rim.
  const inside=new Uint8Array(pw*ph);for(let j=0;j<ph;j++)for(let i=0;i<pw;i++)inside[j*pw+i]=Math.hypot((i-midX)/rx,(j-midY)/ry)<.94&&p[(j*pw+i)*4+3]>249?1:0;
  return {canvas,c,p,out:c.createImageData(pw,ph),xx,yy,pw,ph,midX,midY,rx,ry,inside};
 }
 function paintPatch(q,dx,dy){
  const {p,out,rx,ry,pw,ph,midX,midY,inside}=q,o=out.data;o.fill(0);
  // Shift only the dark pupil and its original iris interior. Every pixel outside
  // the measured inner-iris mask is left transparent, so the real eye outline,
  // lashes, eyelids, white sclera and face remain pixel-identical and stationary.
  // This is a soft, narrow translation of the pupil rather than moving the eye.
  for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){
   const idx=j*pw+i,k=idx*4;if(!inside[idx])continue;const rad=Math.hypot((i-midX)/rx,(j-midY)/ry),gate=smooth((.90-rad)/.53);
   if(gate<.015)continue;
   const sx=clamp(i-dx*Math.min(2.4,rx*.26)*gate,0,pw-1.001),sy=clamp(j-dy*Math.min(1.7,ry*.19)*gate,0,ph-1.001);const x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0,idx00=y0*pw+x0,k00=4*idx00,k01=k00+4,k10=k00+4*pw,k11=k10+4;
   // Only registered iris pixels may contribute, even to a bilinear sample.
   if(!(inside[idx00]&&inside[idx00+1]&&inside[idx00+pw]&&inside[idx00+pw+1]))continue;
   let changed=false;for(let c=0;c<3;c++){o[k+c]=(p[k00+c]*(1-fx)+p[k01+c]*fx)*(1-fy)+(p[k10+c]*(1-fx)+p[k11+c]*fx)*fy;if(o[k+c]!==p[k+c])changed=true}
   if(changed)o[k+3]=255;
  }
  q.c.putImageData(out,0,0);
 }
