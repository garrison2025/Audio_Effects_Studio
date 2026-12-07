// Piecewise mapping of source-frame boundaries to actual rendered-frame boundaries.
// Tempo mapping uses the measured duration ratio; WSOLA internals are approximate.
// Tails have no source coordinates. Removed intervals are not silently stretched.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const initialMap=n=>[{s0:0,s1:n,o0:0,o1:n}];
const interp=(x,a,b,c,d)=>a===b?c:c+(x-a)*(d-c)/(b-a);
function crop(s,lo,hi,fn){const a=Math.max(lo,Math.min(s.o0,s.o1)),b=Math.min(hi,Math.max(s.o0,s.o1));if(b<=a)return null;const u=interp(a,s.o0,s.o1,s.s0,s.s1),v=interp(b,s.o0,s.o1,s.s0,s.s1);return u<v?{s0:u,s1:v,o0:fn(a),o1:fn(b)}:{s0:v,s1:u,o0:fn(b),o1:fn(a)};}
export function advanceMap(map,node,before,after){if(!node.enabled||before<=0)return map;let p=node.params||{},parts;switch(node.type){
case 'tempoPitch':return map.map(s=>({...s,o0:s.o0*after/before,o1:s.o1*after/before}));
case 'trim':{const a=clamp(Math.round(p.start),0,before),b=clamp(Math.round(p.end),a,before);parts=p.remove?[[0,a,x=>x],[b,before,x=>x-(b-a)]]:[[a,b,x=>x-a]];break;}
case 'reverse':{const a=clamp(Math.round(p.start||0),0,before),b=clamp(Math.round(p.end??before),a,before);parts=[[0,a,x=>x],[a,b,x=>a+b-x],[b,before,x=>x]];break;}
default:return map;
}return map.flatMap(s=>parts.map(([a,b,fn])=>crop(s,a,b,fn)).filter(Boolean));}
export function sourceToOutput(map,x){if(!map.length)return 0;let best=null,d=Infinity;for(const s of map){let u=clamp(x,s.s0,s.s1),dist=Math.abs(x-u);if(dist<d){d=dist;best=interp(u,s.s0,s.s1,s.o0,s.o1);}}return best;}
export function outputToSource(map,x){if(!map.length)return 0;let best=null,d=Infinity;for(const s of map){let u=clamp(x,Math.min(s.o0,s.o1),Math.max(s.o0,s.o1)),dist=Math.abs(x-u);if(dist<d){d=dist;best=interp(u,s.o0,s.o1,s.s0,s.s1);}}return best;}
export function selectionRanges(map,start,end){let spans=[];for(const s of map){let lo=Math.max(start,s.s0),hi=Math.min(end,s.s1);if(hi<=lo)continue;let a=interp(lo,s.s0,s.s1,s.o0,s.o1),b=interp(hi,s.s0,s.s1,s.o0,s.o1);spans.push([Math.min(a,b),Math.max(a,b)]);}spans.sort((a,b)=>a[0]-b[0]);let merged=[];for(const span of spans){let last=merged.at(-1);if(last&&span[0]<=last[1]+1e-6)last[1]=Math.max(last[1],span[1]);else merged.push(span);}return merged;}
