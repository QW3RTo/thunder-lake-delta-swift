// Exercise transport continuity at 60 Hz without a renderer or a sound device.
const fs=require('node:fs'),assert=require('node:assert/strict');
const modules=['02-tracks-rhythm','03-audio','09-show','09a-director','09b-atmosphere'];
const code=modules.map(file=>fs.readFileSync('src/'+file+'.js','utf8')).join('\n');
const check=new Function('assert',code+`
let frames=0;
for(const record of Mt){
 const chart=ss(record),player=new qe(chart),miss=new qe(chart);
 const replay=new cn(Qs(chart,0,chart.duration)),director=new LightingDirector();
 const rig=Object.create(Atmosphere.prototype);
 rig.data=new Float32Array(160*12);rig.width=844;rig.height=195;
 const phases=new Set();
 for(let frame=0;frame<chart.duration*chart.beat*60;frame++){
   const t=frame/60,b=t/chart.beat;
   replay.animate(t,()=>{},player);
   const show=Xs(player,t,0,Et);
   const state=director.update(show,player,1);
   phases.add(state.phase);
   rig.plot(show,state,3);
   assert(rig.count*12<=rig.data.length);
   for(let j=0;j<rig.count*12;j++)assert(Number.isFinite(rig.data[j]));
   if(b>chart.drop+.5&&b<chart.drop+1)assert(state.perfect>.99&&state.jet<1);
   frames++;
 }
 assert.equal(phases.size,6);
 assert.equal(player.dropped,3);
 const t=(record.intro+8)*chart.beat;
 miss.update(t);
 const weak=new LightingDirector().update(Xs(miss,t),miss,0);
 const strong=new LightingDirector().update(Xs(player,t),player,1);
 assert(weak.power<strong.power&&weak.chain<strong.chain);
}
return frames;`);
console.log('Finite light instances across',check(assert),'frames');
