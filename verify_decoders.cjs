const pairs=k=>{let a=[];for(let i=1;i<1<<k;i++)for(let j=i+1;j<1<<k;j++)if((i^j)>j)a.push(i,j);return a};
let [p5,p6,p7]=[5,6,7].map(pairs),lin=new Int32Array(128);
const bm=[-1,0xaaaaaaaa,0xcccccccc,0xf0f0f0f0,0xff00ff00,0xffff0000];
for(let i=1;i<32;i++)for(let j=0;j<5;j++)if(i>>j&1)lin[i]^=bm[j+1];
const norms=new Int32Array(1<<17);
for(let i=0;i<64;i++){
 let s=(i&1)?0x10117:0,v=0;
 for(let j=0;j<6;j++)if(i>>j&1)v^=bm[j];
 for(let j=0;j<5;j++)if(i>>(j+1)&1)s^=1<<(1<<j);
 norms[s]=v;
}
const seen1=new Uint8Array(1<<23),seen2=new Uint8Array(1<<23);
let t=1;
function mark(f){
 const d=((f>>>8)^(f>>>16))&255;
 if((d&127)!==0&&(d&127)!==127)return;
 const g=f^norms[f&0x10117];
 const code=(g&32767)|((g>>>8)&0x7F8000);
 if(!seen2[code]||seen2[code]>t)seen2[code]=t;
 if((d===0||d===255)&&(!seen1[code]||seen1[code]>t))seen1[code]=t;
}
mark(0);
for(let i=0;i<p5.length;i+=2){
 const g1=lin[p5[i]]&lin[p5[i+1]];
 t=2;mark(g1);
 for(let v=0;v<32;v++)lin[v|32]=lin[v]^g1;
 for(let j=0;j<p6.length;j+=2){
  const g2=lin[p6[j]]&lin[p6[j+1]],g12=g1^g2;
  t=3;mark(g2);mark(g12);
  for(let v=0;v<64;v++)lin[v|64]=lin[v]^g2;
  t=4;
  for(let k=0;k<p7.length;k+=2){
   const g3=lin[p7[k]]&lin[p7[k+1]];
   mark(g3);mark(g3^g1);mark(g3^g2);mark(g3^g12);
  }
 }
}
let counts=[seen1,seen2].map(seen=>{
 const cnt=[0,0,0,0,0];for(const v of seen)if(v)cnt[v-1]+=32;
 cnt[4]=(1<<23)-cnt.reduce((a,b)=>a+b,0);return cnt;
});
require('node:assert/strict').deepEqual(counts,[[32,1376,72832,5411328,2903040],[32,1376,72832,6099456,2214912]]);
require('node:assert/strict').equal(seen1[5832], 0);
require('node:assert/strict').equal(seen2[5832], 4);
console.log('Decoder distributions (cost 0 to 4):', JSON.stringify(counts));
