for(let variant=0; variant<2; variant++){
 const cols=[Array.from({length:22},(_,i)=>[i,0]),[],[],[]], gates=[];
 let next=22;
 function adder(j,k,t){
  const a=cols[j].filter(x=>x[1]).slice(0,t)
    .concat(cols[j].filter(x=>!x[1]).slice(0,k-t));
  if(a.length!==k)throw Error('wrong schedule');
  cols[j]=cols[j].filter(x=>!a.includes(x));
  gates.push(a.map(x=>x[0]));
  cols[j].push([next++,k===2||!!t]);
  cols[j+1].push([next++,k===2||!!t]);
 }
 adder(0,2,0);
 for(let i=0;i<9;i++)adder(0,3,0);
 adder(0,3,1);
 for(let i=0;i<4;i++)adder(1,3,0);
 adder(1,3,2);
 adder(2,3,variant);
 adder(2,3,1);
 if(gates.length!==18)throw Error('wrong count');
 const ids=cols.flatMap(c=>c.sort((x,y)=>Number(y[1])-Number(x[1])).map(x=>x[0]));
 const wire=new Uint8Array(next), counts=new Uint32Array(32);
 for(let x=0;x<(1<<22);x++){
  let wt=0;
  for(let i=0;i<22;i++)wt+=wire[i]=(x>>i)&1;
  for(let j=0;j<gates.length;j++){
   const [i,k,l]=gates[j];
   const z=wire[i]+wire[k]+(l===undefined?0:wire[l]);
   wire[22+2*j]=z&1;wire[23+2*j]=z>>1;
  }
  const [ia,ib,ic,id,ie]=ids;
  const a=wire[ia],b=wire[ib],c=wire[ic],d=wire[id],e=wire[ie];
  if(a+2*b+4*c+8*d+8*e!==wt)throw Error('wrong represented weight');
  counts[a|(b<<1)|(c<<2)|(d<<3)|(e<<4)]++;
  if(!variant){
   const g1=b&d,g2=(a^b^c)&(a^e),g3=(a^c^g1)&(a^b^c^d^e^g2);
   if((a^c^g1^g2^g3)!==((5832>>wt)&1))throw Error('wrong target output');
  }
 }
 const omitted=[...counts.keys()].filter(i=>counts[i]===0);
 if(omitted.join()!==(variant?'31':'15,31'))throw Error('wrong reachable code set');
 console.log({variant,omitted,counts:[...counts]});
}
