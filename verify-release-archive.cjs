const fs=require('fs'),p=require('path'),vm=require('vm'),assert=require('assert'),crypto=require('crypto'),{execFileSync}=require('child_process');
const load=file=>JSON.parse(fs.readFileSync(p.join(__dirname,file),'utf8')),context={window:{}};
vm.runInNewContext(fs.readFileSync(p.join(__dirname,'versions-data.js'),'utf8'),context);const versions=context.window.ELITE_VERSIONS;
const original={window:{}};vm.runInNewContext(execFileSync('git',['show','a364dcc:versions-data.js'],{cwd:__dirname,encoding:'utf8',maxBuffer:32*1024*1024}),original);
for(const [v,d]of Object.entries(original.window.ELITE_VERSIONS))assert.equal(JSON.stringify(versions[v]),JSON.stringify(d),'Historical model changed '+v);
assert.equal(Object.keys(original.window.ELITE_VERSIONS).length,106);assert.equal(Object.keys(versions).length,130);assert(!versions['2.83']);
const evidence=load('release-v264-v284-evidence.json'),current=load('current-release.json');
for(const [v,sha]of Object.entries(evidence.historicalSnapshotsUnchanged)){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(p.join(__dirname,'versions',v,'comparison-data.json'))).digest('hex').toUpperCase(),sha);}
for(let n=64;n<=84;n++){if(n===83)continue;const d=versions['2.'+n],r=evidence.versions.find(x=>x.version===d.version);assert(d&&r);assert.equal(d.packageSha256,r.selected);assert.equal(d.releaseSource.status,'Installed server only');assert.equal(d.model.comboRelease.bonuses.spectacular,n>=76?30:20);assert.equal(d.model.comboEligibility.scores.amazing,n>=82?15:n>=75||n<68?20:n<=69?.6:1);}
assert.equal(current.components.weapons.version,'3.48');assert.equal(current.latestDocumented.version,'3.48');assert.equal(current.components.weapons.sha256,current.latestDocumented.sha256);assert.equal(current.releaseReady,false);
const rules=require('./combo-rules.js'),modern=versions['2.84'].model.comboEligibility;
// Independent reference values exercise angle/speed caps, separate history inputs and tier edges.
assert.equal(rules.movement(0,0,3,modern,1),0);
const base=(100*(1-Math.sqrt(3)/2)+3)*2.5;
assert(Math.abs(rules.movement(90,1500,3,modern,0)-base)<1e-12);
assert(Math.abs(rules.movement(90,1500,3,modern,.5)-2*base)<1e-12);
assert(Math.abs(rules.movement(90,1500,3,modern,1)-3*base)<1e-12);
for(const [score,tier]of [[7.999,'none'],[8,'nice'],[14.999,'nice'],[15,'amazing'],[37.999,'amazing'],[38,'spectacular']])assert.equal(rules.tier(score,0,modern),tier);
console.log(JSON.stringify({passed:true,historicalModelsPreserved:106,historicalSnapshotHashes:Object.keys(evidence.historicalSnapshotsUnchanged).length,addedVersions:20,latest:'3.48',installed:'3.48',skippedVersion:'2.83',formulaBoundaries:true}));
