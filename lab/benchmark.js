import {performance} from 'node:perf_hooks';
import {adapt} from './adapters.js';
const rows=Array.from({length:10000},(_,i)=>({seat:'A'+i,status:i%3===0?'OPEN':'CLOSED'}));
for(let i=0;i<20;i++) adapt('melon',rows);
const times=[];
for(let i=0;i<100;i++){const start=performance.now();const result=adapt('melon',rows);times.push(performance.now()-start);if(result.length!==3334)throw Error('Unexpected inventory');}
times.sort((a,b)=>a-b);
const percentile=p=>times[Math.ceil(p*times.length)-1];
console.log(JSON.stringify({fixtureRows:rows.length,runs:times.length,p50Ms:percentile(.5),p95Ms:percentile(.95),node:process.version},null,2));
