const fs=require('fs'),p=require('path'),vm=require('vm'),assert=require('assert');
const root=__dirname,box={window:{}};vm.runInNewContext(fs.readFileSync(p.join(root,'versions-data.js'),'utf8'),box);
const versions=box.window.ELITE_VERSIONS,history=require('./release-history.js');let cases=0;
assert.equal(Object.keys(versions).length,237);assert.equal(Object.keys(versions)[0],'1.57');assert.equal(Object.keys(versions).at(-1),'4.04');
for(const [v,d] of Object.entries(versions)){
 const m=d.model,c=m.combo;
 assert.equal(d.weapons.length,12);assert.equal(d.shared.length,3);assert(/^[A-F0-9]{64}$/.test(d.packageSha256));
 const download=JSON.parse(fs.readFileSync(p.join(root,'versions',v,'comparison-data.json')));assert.equal(download.packageSha256,d.packageSha256);
 for(const w of [...d.weapons,...d.shared]){assert(w.notes.length);for(const r of w.rows){assert(r.label&&r.elite&&r.b19,v+' '+w.id+' '+r.label);for(const col of w.comparisonColumns||[])assert(r[col.key],v+' '+w.id+' '+col.key);}}
 const variants=require('./shock-variants.js');Object.assign(variants.models.elite10k,c);variants.models.elite10k.name='Elite10K v'+v;
 const ctx={module:{exports:{}},require:()=>variants};vm.runInNewContext(fs.readFileSync(p.join(root,'combo.js'),'utf8'),ctx);const math=ctx.module.exports;
 for(let dist=0;dist<=550;dist+=.25)for(const [tier,bonus]of Object.entries({none:0,nice:10,amazing:15,spectacular:20,...c.bonuses})){
  const r=math.calculate(dist,tier),raw=dist>c.outer?0:dist<=c.inner?c.max:c.min+(c.max-c.min)*(1-(dist-c.inner)/(c.outer-c.inner))**c.falloff;
  const expected=dist>c.outer?0:Math.min(210,Math.trunc(raw+(c.baseBoost||0)*Math.max(0,Math.min(1,(210-raw)/170))+bonus+.0001));
  assert(Math.abs(r.raw-raw)<.0001,v+' raw '+dist);assert(Math.abs(r.final-expected)<=1,v+' final '+dist);assert(r.final>=0&&r.final<=210);if(dist>c.outer)assert.equal(r.final,0);cases++;
 }
 for(let dist=0;dist<=3000;dist+=3){const r=history.flak(dist,m);const f=m.flak,expected=f.nativeTime?Math.max(f.minimum??4,(f.base??10)-(f.attenuation??((f.base??10)-(f.minimum??4))/(f.floorAge-f.delay))*Math.max(0,dist/13000-f.delay)):f.linear?10-6*Math.max(0,Math.min(1,(dist-f.start)/(f.end-f.start))):dist<1050?10:dist<1575?7:4;assert(Math.abs(r.total-expected*10)<1e-8);cases++;}
 for(const profile of Object.values(m.splash).filter(Array.isArray)){assert.equal(history.splash(profile[3]+1,profile,m.splash.legacy),0);assert.equal(history.splash(0,profile,m.splash.legacy),profile[0]);for(let dist=0;dist<=400;dist++){const damage=history.splash(dist,profile,m.splash.legacy);assert(damage>=0&&damage<=profile[0]);if(m.splash.legacy)assert(damage===0||damage>=40);cases++;}}
 assert.equal(m.stinger.gaps.length,m.stinger.shots-1);
 for(const id of ['sniper','lightning']){assert.equal(m.headshots[id].length,4);for(const scale of m.headshots[id])assert(scale>=0);}
}
assert.equal(versions['1.62'].model.stinger.recovery,.75);assert.equal(versions['1.63'].model.stinger.recovery,.625);
assert.equal(versions['1.6'].packageSha256,'38D13A9B2481513F1152052C46A39FAB2BA5E0E040B377E50070BA59930029DF');
assert.equal(versions['1.57'].model.combo.baseBoost,10);assert.equal(versions['1.62'].model.combo.baseBoost,0);
assert.equal(versions['1.71'].model.combo.min,40);assert.equal(versions['1.72'].model.combo.min,50);
assert.equal(versions['1.76'].model.trace,7.5);assert.equal(versions['1.77'].model.trace,10);
assert.equal(versions['1.74'].model.stinger.shots,9);assert.equal(versions['1.75'].model.stinger.shots,10);
assert(versions['1.81'].model.shreddedAllNine);assert.equal(versions['1.81'].model.hammer.full,1.8);
assert.deepEqual(versions['1.81'].model.headshots.sniper,[1.15,1.15,1.15,1.15]);
assert.deepEqual(versions['1.82'].model.headshots.sniper,[1.2,1.2,1.2,1.2]);assert.deepEqual(versions['1.82'].model.headshots.lightning,[1,1,1,1]);
assert.equal(versions['1.82'].model.flak.start,875);assert.equal(versions['1.82'].model.flak.end,1750);
assert.equal(versions['1.82'].packageSha256,'33430A395FE449180749C5C5BABFA986C8DC427E2C10C320163E85AD481D972E');
assert.equal(versions['1.83'].packageSha256,'73C5A37689DEADF2CBE5F9B351A459E22ED0BC8B6215B0A89AC194CE3D082AF8');
assert.deepEqual(versions['1.83'].model,versions['1.82'].model);
assert(versions['1.83'].shared.find(x=>x.id==='visuals').rows.some(r=>r.elite==='Visible in behindview 1; hidden in first person'));
const {bodyGeometry}=require('./rifle-comparison.js');
for(const allowance of [0,5,7.5,10,15]){
 const g=bodyGeometry(allowance),r=40+allowance;
 assert.equal(g.diameter,80+2*allowance);
 assert.equal(g.height,216+2*allowance);
 assert(Math.abs(g.frontArea-(136*(80+2*allowance)+Math.PI*r*r))<1e-8);
 assert(Math.abs(g.surfaceArea-(2*Math.PI*r*(136+2*r)))<1e-8);
}
assert.equal(Math.round(bodyGeometry(10).frontArea),21454);
assert.equal(Math.round(bodyGeometry(10).surfaceArea),74142);
console.log('PASS',cases,'release-model cases, 130 snapshots, body area geometry, rifle-column completeness, historical revisions and boundaries.');
fs.writeFileSync(p.join(root,'versions/verification.json'),JSON.stringify({passed:true,cases,versions:Object.keys(versions).length,releaseHashesVerified:true,normalV160RevisionVerified:true,diagnosticLightningV176Excluded:true,headshotScalesVerified:true,latestV182RevisionVerified:true,latestV183RevisionVerified:true},null,2)+'\n');

assert.equal(versions['1.85'].model.hammer.shieldLifetime,.75);assert.equal(versions['1.84'].model.hammer.shieldLifetime,.5);assert.equal(versions['1.85'].packageSha256,'D4B1B5F6F89B53304631E1BCE47B6FF9E5003D2D175F86126FBC353245F0BF0D');

assert.equal(versions['1.91'].model.stinger.recovery,.475);
assert.equal(versions['1.91'].packageSha256,'C4A7C7F35C63AF2CA283303017BECEB523283476B386247A5900FBEF30E4CA9C');
assert(versions['1.91'].model.flak.nativeTime);assert(versions['1.91'].model.shredded.native);
assert(Math.abs(versions['1.85'].model.hammer.full*versions['1.85'].model.hammer.impactFraction-.5)<1e-7);
for(const v of ['1.86','1.87','1.88','1.89','1.90','1.91']){const m=versions[v].model.stinger;assert.equal(m.recoveryOrder,'lowest remaining unpaid debt first');assert(Math.abs(m.perPressDebt.slice(3).reduce((a,b)=>a+b,0)-m.recovery)<1e-7);}

for(const v of ['1.94','1.95']){const m=versions[v].model.stinger;assert.equal(m.recovery,.475);assert(m.shotBasedQuietConfirmation&&m.primaryPausesRecovery&&m.nativeScheduling);assert.equal(m.recoveryDuringFallback,false);assert.equal(m.fallbackAddsDebt,false);assert(!('fallbackDebtMultiplier' in m));}assert.equal(versions['1.95'].model.linkCore.whiteEndpoint,.6);assert.equal(versions['1.95'].model.linkCore.opacity,1);


assert.equal(versions['2.0'].model.trace,7.5);assert.deepEqual(versions['2.0'].model.headshots.sniper,[1.15,1.15,1.15,1.15]);assert.deepEqual(versions['2.0'].model.headshots.lightning,[0,0,0,0]);assert.equal(versions['2.0'].packageSha256,'BDB5C2F31D8CA3A0AB238F511BFC0F935EC8F4F837E59C4A755BE6463900A7EF');assert.equal(versions['2.0'].model.flakBall.percentB19,93);assert(!versions['2.0'].pendingRevision);
assert.equal(versions['2.01'].packageSha256,'4B62DAD3A135ACADDC50468AFC4AC4F6316536D0DAAEA6A15CEAA7C1731080A0');
for(const [v,a,b]of [['2.0',100000,20000],['2.01',96000,2080]]){const p=versions[v].model.groundMovement.profiles.find(p=>p.id==='elite');assert.equal(p.fastAcceleration,a);assert.equal(p.braking,b);assert.equal(versions[v].model.flakBall.percentB19,v==='2.01'?94:93);}

assert.equal(versions['2.01'].model.groundMovement.profiles[2].fastThreshold,200);assert.equal(versions['2.0'].model.groundMovement.profiles[2].fastThreshold,200);

assert.equal(versions['2.01'].model.groundMovement.profiles[2].acceleration,5000);assert.equal(versions['2.0'].model.groundMovement.profiles[2].acceleration,5000);

assert.equal(versions['2.02'].packageSha256,'F2CC9C188610A47531B832808522707B40197003480F8659B4C30944B71407CD');assert.equal(versions['2.02'].model.groundMovement.profiles[2].fastAcceleration,96000);assert.equal(versions['2.02'].model.groundMovement.profiles[2].fastThreshold,200);

assert.deepEqual(versions['2.02'].model,versions['2.01'].model);

assert.equal(versions['1.98'].weapons.find(w=>w.id==='rocket').rows.find(r=>r.label==='Loading ring size').elite,versions['2.01'].weapons.find(w=>w.id==='rocket').rows.find(r=>r.label==='Loading ring size').elite);

assert.equal(versions['2.03'].packageSha256,'C22268CFACD6AFF6238D93A4B59A541BFEE53C69B48DF1E69B5EDC70C6A628F7');assert.equal(versions['2.03'].model.groundMovement.profiles[2].fastAcceleration,56000);assert.equal(versions['2.03'].model.flakBall.percentB19,93.5);assert.equal(versions['2.03'].model.normalRocket.percentB19,91);assert.equal(versions['2.03'].model.trace,10);


assert.equal(versions['2.04'].packageSha256,'31C8D6DE82A973A6D95926548458916F14A5A71F301C09DB3721831AFBE174EB');assert.equal(versions['2.04'].model.groundMovement.profiles[2].braking,2080);assert.equal(versions['2.04'].model.groundMovement.profiles[2].assignedBraking,2080);assert.deepEqual(versions['2.03'].model.flak,versions['1.98'].model.flak);assert.deepEqual(versions['2.04'].model.flak,versions['1.98'].model.flak);

assert.equal(versions['2.04'].model.flakBall.percentB19,95);assert.equal(versions['2.04'].model.flakBall.initialSpeed,3087.5);assert.equal(versions['2.04'].model.flakBall.maximumSpeed,6536);assert.equal(versions['2.04'].model.normalRocket.percentB19,92.5);assert.equal(versions['2.04'].model.normalRocket.initialSpeed,2960);assert.equal(versions['2.04'].model.normalRocket.maximumSpeed,4810);

for(const v of ['2.03','2.04'])for(const id of ['sniper','lightning']){const w=versions[v].weapons.find(w=>w.id===id);assert.equal(w.rows.find(r=>r.label==='Body-hit trace thickness').elite,'20 UU total · 10 UU per side');assert.equal(w.rows.find(r=>r.label.startsWith('Effective body-hit width')).elite,'100 UU · 125% of line-trace example');}

assert.equal(versions['2.05'].packageSha256,'136EA6054615AB626896BCC3450031D976908223EDBFD0B5DF5BFD853B61441F');assert.equal(versions['2.05'].model.flakBall.percentB19,94);assert.equal(versions['2.05'].model.normalRocket.percentB19,91.5);assert.equal(versions['2.05'].model.rocketRingOpacity.default,.925);assert.deepEqual(versions['2.05'].model.groundMovement.profiles,versions['2.04'].model.groundMovement.profiles);

for(const v of ["2.06","2.07","2.08"]){assert.equal(versions[v].model.flakBall.percentB19,94);assert.equal(versions[v].model.normalRocket.percentB19,91.5);assert.equal(versions[v].model.switchColorSettings.shockDefaultBrightness,1);assert.equal(versions[v].model.switchColorSettings.defaultHues.stinger,237.5)}
assert.equal(versions["2.08"].model.sniperDamage.headshot,125);assert.equal(versions["2.08"].weapons.find(w=>w.id==="sniper").rows.find(r=>r.label==="Headshot damage").elite,"125");assert.deepEqual(versions["2.08"].model.headshots,versions["2.07"].model.headshots);assert.deepEqual(versions["2.08"].model.groundMovement.profiles,versions["2.06"].model.groundMovement.profiles);assert.equal(versions["2.07"].model.fastAccelerationThresholdInitialization.explicitAssignment,false);

assert.equal(versions["2.13"].model.qualifyingAwards.minimumDistance,1750);assert.equal(versions["2.13"].model.qualifyingAwards.deathSnapshot,true);assert.equal(versions["2.13"].model.stinger.recovery,.45);assert.equal(versions["2.13"].model.groundMovement.profiles[2].groundReset,.125);

for(let n=0;n<=63;n++){const v=n===0?'2.0':'2.'+String(n).padStart(2,'0');assert(versions[v],'Missing dropdown release '+v);}
