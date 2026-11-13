import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const icons=path.join(root,'icons');
const store=path.join(root,'store-assets');
fs.mkdirSync(icons,{recursive:true});fs.mkdirSync(store,{recursive:true});

const colors={bg:[244,231,211,255],red:[201,76,63,255],green:[22,132,90,255],purple:[118,80,201,255],orange:[184,106,30,255],blue:[38,137,216,255],navy:[23,59,94,255],white:[255,255,255,255],pale:[238,243,248,255]};
function image(w,h,color){const data=Buffer.alloc(w*h*4);for(let i=0;i<w*h;i++)data.set(color,i*4);return{w,h,data};}
function pixel(img,x,y,color){if(x<0||y<0||x>=img.w||y>=img.h)return;img.data.set(color,(y*img.w+x)*4);}
function rounded(img,x,y,w,h,r,color){for(let py=y;py<y+h;py++)for(let px=x;px<x+w;px++){const cx=Math.max(x+r,Math.min(px,x+w-r-1)),cy=Math.max(y+r,Math.min(py,y+h-r-1));if((px-cx)**2+(py-cy)**2<=r*r)pixel(img,px,py,color);}}
function line(img,x0,y0,x1,y1,width,color){const steps=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=steps;i++){const x=Math.round(x0+(x1-x0)*i/steps),y=Math.round(y0+(y1-y0)*i/steps);for(let oy=-width;oy<=width;oy++)for(let ox=-width;ox<=width;ox++)if(ox*ox+oy*oy<=width*width)pixel(img,x+ox,y+oy,color);}}
function icon(size){const img=image(size,size,colors.bg),card=Math.round(size*.3),r=Math.max(2,Math.round(size*.08));const a=[Math.round(size*.13),Math.round(size*.16)],b=[Math.round(size*.57),Math.round(size*.16)],c=[Math.round(size*.35),Math.round(size*.57)];rounded(img,...a,card,card,r,colors.red);rounded(img,...b,card,card,r,colors.green);rounded(img,...c,card,card,r,colors.purple);line(img,a[0]+card,a[1]+card/2,b[0],b[1]+card/2,Math.max(1,Math.round(size*.017)),colors.orange);line(img,b[0]+card/2,b[1]+card,b[0]+card/2,Math.round(size*.52),Math.max(1,Math.round(size*.013)),colors.blue);line(img,b[0]+card/2,Math.round(size*.52),c[0]+card/2,Math.round(size*.52),Math.max(1,Math.round(size*.013)),colors.blue);line(img,c[0]+card/2,Math.round(size*.52),c[0]+card/2,c[1],Math.max(1,Math.round(size*.013)),colors.blue);return img;}
function crc32(buf){let c=0xffffffff;for(const byte of buf){c^=byte;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),out=Buffer.alloc(12+data.length);out.writeUInt32BE(data.length,0);t.copy(out,4);data.copy(out,8);out.writeUInt32BE(crc32(Buffer.concat([t,data])),8+data.length);return out;}
function png(img,file){const raw=Buffer.alloc((img.w*4+1)*img.h);for(let y=0;y<img.h;y++){raw[y*(img.w*4+1)]=0;img.data.copy(raw,y*(img.w*4+1)+1,y*img.w*4,(y+1)*img.w*4);}const hdr=Buffer.alloc(13);hdr.writeUInt32BE(img.w,0);hdr.writeUInt32BE(img.h,4);hdr[8]=8;hdr[9]=6;fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));}
function paste(dest,src,x,y){for(let py=0;py<src.h;py++)for(let px=0;px<src.w;px++){const i=(py*src.w+px)*4;pixel(dest,x+px,y+py,[src.data[i],src.data[i+1],src.data[i+2],src.data[i+3]]);}}
for(const size of [16,32,48,96,128,256,512])png(icon(size),path.join(icons,`icon-${size}.png`));
png(icon(300),path.join(store,'edge-logo-300.png'));
const promo=image(440,280,colors.bg);paste(promo,icon(150),28,65);rounded(promo,205,58,190,34,10,colors.navy);rounded(promo,205,108,155,26,8,colors.green);for(let row=0;row<3;row++){rounded(promo,205,158+row*30,82,22,6,row===0?colors.green:colors.pale);rounded(promo,299,158+row*30,96,22,6,row===1?colors.blue:colors.pale);}line(promo,287,169,299,199,3,colors.orange);line(promo,287,229,299,199,2,colors.blue);png(promo,path.join(store,'promo-440x280.png'));
