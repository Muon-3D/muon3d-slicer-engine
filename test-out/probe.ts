import { runSlice } from '../host/src/bridge.ts';
import { startEngine, m1Presets, sliceJob, box, cylinder } from '../test/fixtures.ts';
const {engine} = await startEngine();
const p = await m1Presets();
const lift=(a,z)=>{const b=new Float32Array(a); for(let i=2;i<b.length;i+=3)b[i]+=z; return b;};
const join=(...a)=>{const b=new Float32Array(a.reduce((n,a)=>n+a.length,0));let i=0;for(const p of a){b.set(p,i);i+=p.length;}return b;};
for(const [name,positions] of [
 ['thin-wall',box([0.6,20,4],[100,90])],
 ['weak-neck',join(box([30,30,3],[100,90]),lift(cylinder([100,90],0.5,40,32),2.8),lift(box([12,12,3],[100,90]),42.5))],
]){
 const result=runSlice(engine,{...sliceJob(p,[{name:name+'.stl',positions}],false),printChecks:true},()=>{},()=>{});
 console.log(name,JSON.stringify(result.printChecks));
}
