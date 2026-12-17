/* A flat-shaded 3D renderer for the dig. All coordinates are in metres.
   Use the same depth-tested image on school devices with or without WebGL. */
(function (g) {
"use strict";
const mix=(a,b,t)=>{
 const s=1-t;
 return ((a>>16)*s+(b>>16)*t<<16)|(((a>>8&255)*s+(b>>8&255)*t)<<8)|((a&255)*s+(b&255)*t);
};
const pixel=c=>0xff000000 | (c&255)<<16 | c&0xff00 | c>>16;
const near=.09;
function renderer(w,h,pixels){
 const depth=new Float32Array(w*h);
 const cols=new Uint32Array(pixels.buffer,pixels.byteOffset,w*h);
 let mist,focus,middle,cx,cy,cz,sy,co,sp,cp;
 function project(x,y,z){
  const side=(x-cx)*co+(z-cz)*sy, forward=(x-cx)*sy-(z-cz)*co;
  const d=forward*cp-(y-cy)*sp;
  return [w*.5+side*focus/d,middle-((y-cy)*cp+forward*sp)*focus/d,d];
 }
 // Scan horizontal spans. Reciprocal depth is linear in screen coordinates.
 function triangle(ax,ay,az,bx,by,bz,cx,cy,cz,c){
  if(ay>by){let x=ax,y=ay,z=az;ax=bx;ay=by;az=bz;bx=x;by=y;bz=z}
  if(by>cy){let x=cx,y=cy,z=cz;cx=bx;cy=by;cz=bz;bx=x;by=y;bz=z}
  if(ay>by){let x=ax,y=ay,z=az;ax=bx;ay=by;az=bz;bx=x;by=y;bz=z}
  const start=Math.max(0,Math.ceil(ay)),end=Math.min(h,Math.ceil(cy));
  if(start>=end)return;
  const dx=(cx-ax)/(cy-ay),dz=(cz-az)/(cy-ay);
  const width=bx-ax-dx*(by-ay);
  if(Math.abs(width)<1e-5)return;
  const step=(bz-az-dz*(by-ay))/width;
  const top=(bx-ax)/(by-ay),bottom=(cx-bx)/(cy-by);
  for(let y=start;y<end;y++){
   const edge=ax+(y-ay)*dx,b=y<by?ax+(y-ay)*top:bx+(y-by)*bottom;
   const first=Math.max(0,Math.ceil(Math.min(edge,b))),last=Math.min(w,Math.ceil(Math.max(edge,b)));
   let d=az+(y-ay)*dz+(first-edge)*step;
   for(let i=y*w+first,n=y*w+last;i<n;i++,d+=step){
    if(d>depth[i]){depth[i]=d;cols[i]=c}
   }
  }
 }
 const xyz=new Float64Array(9),screen=new Float64Array(12);
 function draw(mesh){
  for(let i=0;i<mesh.length;i+=10){
   let max=-Infinity,min=Infinity;
   for(let j=0;j<9;j+=3){
    const x=mesh[i+j]-cx,y=mesh[i+j+1]-cy,z=mesh[i+j+2]-cz;
    const f=x*sy-z*co,d=f*cp-y*sp;
    xyz[j]=x*co+z*sy;xyz[j+1]=-y*cp-f*sp;xyz[j+2]=d;
    if(d>max)max=d;if(d<min)min=d;
   }
   if(max<near)continue;
   let n=0,mask=15;
   for(let j=0;j<9;j+=3){
    let k=(j+6)%9,d=xyz[j+2],e=xyz[k+2];
    // Clip the edge at the camera. Walls should fill the screen as we approach.
    if(min<near&&(d>=near)!==(e>=near)){
     const t=(near-d)/(e-d);
     screen[n++]=w/2+(xyz[j]+t*(xyz[k]-xyz[j]))*focus/near;
     screen[n++]=middle+(xyz[j+1]+t*(xyz[k+1]-xyz[j+1]))*focus/near;
     screen[n++]=1/near;mask=0;
    }
    if(d>=near){
     const x=w/2+xyz[j]*focus/d,y=middle+xyz[j+1]*focus/d;
     mask&=(x<0?1:x>w?2:0)|(y<0?4:y>h?8:0);
     screen[n++]=x;screen[n++]=y;screen[n++]=1/d;
    }
   }
   if(mask||n<9)continue;
   const fog=mist!=null?Math.min(1,Math.max(0,((min+max)*.5-6)/27)):mesh[i+1]<.15&&mesh[i+4]<.15&&mesh[i+7]<.15?0:Math.max(0,Math.min(.84,((min+max)*.5-5)*.011));
   const c=pixel(mix(mesh[i+9],mist??0xffdfb9,fog));
   triangle(screen[0],screen[1],screen[2],screen[3],screen[4],screen[5],screen[6],screen[7],screen[8],c);
   if(n===12)triangle(screen[0],screen[1],screen[2],screen[6],screen[7],screen[8],screen[9],screen[10],screen[11],c);
  }
 }
 function paint(cam,land,actors){
  cx=cam.x;cy=cam.y;cz=cam.z;co=Math.cos(cam.yaw);sy=Math.sin(cam.yaw);sp=Math.sin(cam.pitch);cp=Math.cos(cam.pitch);
  focus=cam.scale?w*cam.scale:Math.max(h*.77,w*.42);middle=h*(cam.center??.5);
  depth.fill(0);
  mist=cam.mist;
  if(mist!=null){cols.fill(pixel(mist));draw(land);draw(actors);return}
  const horizon=middle-focus*sp/cp;
  const [sx,sunY,d]=project(cx+39,cy+24,cz-75);
  const sun=focus*.049;
  for(let y=0;y<h;y++){
   const t=Math.max(0,Math.min(1,(horizon-y)/focus*1.32));
   const sky=t<.25?mix(0xffe2af,0x92d8e4,t*4):mix(0x92d8e4,0x308abe,(t-.25)/.75);
   cols.fill(pixel(sky),y*w,(y+1)*w);
   if(d>0&&Math.abs(y-sunY)<sun*8){
    for(let x=Math.max(0,Math.floor(sx-8*sun));x<Math.min(w,sx+sun*8);x++){
     const r=Math.sqrt((x-sx)**2+(y-sunY)**2)/sun;
     if(r<8)cols[y*w+x]=pixel(r<1?0xfffee2:mix(sky,0xffedb1,.85*(1-r/8)**3));
    }
   }
  }
  draw(land);draw(actors);
 }
 return {paint,project};
}
g.TroyRender=renderer;
})(globalThis);
