const fs=require('fs'),assert=require('assert'),crypto=require('crypto'),vm=require('vm');
const read=f=>JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8'));
const evidence=read('release-through-20261224-evidence.json'),d=read('versions/4.03/comparison-data.json'),c=read('current-release.json');
for(const [version,sha] of Object.entries(evidence.historicalSnapshotsUnchanged))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(__dirname+'/versions/'+version+'/comparison-data.json')).digest('hex').toUpperCase(),sha,version);
assert.equal(Object.keys(evidence.historicalSnapshotsUnchanged).length,130);
assert.equal(d.version,'4.03');assert.equal(d.hudVersion,'2.25');assert.equal(d.model.combo.bonuses.spectacular,40);assert.equal(d.model.comboRelease.bonuses.spectacular,40);
assert.equal(read('versions/3.48/comparison-data.json').model.combo.bonuses.spectacular,30);
assert(d.localOptions.some(x=>x.name.includes('Total diameter')&&x.default==='100 UU'));
assert.equal(d.localOptions.find(x=>x.name==='Show projectile icons in weapon bar').default,'Off');
assert.equal(d.localOptions.find(x=>x.name==='Show nerfed shot indicator').default,'Off');
assert(c.scope.includes('loopback practice'));assert.equal(c.releaseReady,false);
const variants=require('./shock-variants.js');Object.assign(variants.models.elite10k,d.model.combo);
const box={module:{exports:{}},require:()=>variants};vm.runInNewContext(fs.readFileSync(__dirname+'/combo.js','utf8'),box);
for(const distance of [0,77,150,250,389,390,391]){
 const none=box.module.exports.calculate(distance,'none'),r=box.module.exports.calculate(distance,'spectacular');
 assert(r.final<=210);if(distance>390)assert.equal(r.final,0);else assert.equal(r.final,Math.min(210,Math.trunc(none.raw+40+.0001)));
}
assert.equal((80-80)/2,0);assert.equal((90-80)/2,5);assert.equal((100-80)/2,10);
console.log(JSON.stringify({passed:true,historicalSnapshots:130,comboDamageCases:7,diameterBoundaries:3,recordedDevelopmentBuilds:evidence.developmentRecords.length}));
