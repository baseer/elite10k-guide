const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const load=f=>JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8')),box={window:{}};
vm.runInNewContext(fs.readFileSync(__dirname+'/versions-data.js','utf8'),box);
const versions=box.window.ELITE_VERSIONS,e=load('release-intermediate-archive-evidence.json'),history=load('release-change-history.json');
for(const [v,sha]of Object.entries(e.historicalSnapshotsUnchanged))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(__dirname+`/versions/${v}/comparison-data.json`)).digest('hex').toUpperCase(),sha,v);
assert.equal(Object.keys(versions).length,237);assert.equal(e.addedVersions.length,106);assert.equal(Object.keys(e.historicalSnapshotsUnchanged).length,131);
for(const r of e.addedVersions){const d=load(`versions/${r.version}/comparison-data.json`);assert.equal(d.packageSha256,r.sha256);assert.deepStrictEqual(d,JSON.parse(JSON.stringify(versions[r.version])));assert.equal(d.weapons.length,12);assert.equal(d.releaseSource.recordOnly,r.recordOnly);assert.equal(d.releaseSource.packageVerified,!r.recordOnly);assert(d.modelProvenance.inheritedCalculatorSnapshot);}
for(const v of ['2.85','2.89','2.90','2.91','3.07','3.10','3.25','3.31','3.32','3.38','3.39','3.83','3.92','3.93','3.97','4.00','4.01','4.02','4.04'])assert(versions[v],v);
for(const v of e.diagnosticOnlyBuilds)assert(!versions[v]);
assert(versions['3.07'].releaseSource.recordOnly);assert(versions['3.10'].releaseSource.recordOnly);assert(versions['2.88'].releaseStatus.startsWith('Staged'));
assert.equal(load('current-release.json').defaultGuideVersion,'4.04');assert.equal(load('comparison-data.json').version,'4.04');assert.equal(load('comparison-data.json').hudVersion,'2.26');
const changes=(section,a,b)=>history.filter(x=>Number(x.version)>Number(a)&&Number(x.version)<=Number(b)&&(section==='overview'||x.sections.includes(section)));
assert.equal(changes('overview','3.23','3.25').length,2);assert.equal(changes('link','3.23','3.25').length,2);assert.equal(changes('rocket','3.23','3.25').length,0);
assert(changes('sniper','3.83','3.92').every(x=>!x.title.includes('Flak')));
assert(!changes('sniper','3.99','4.00')[0].sectionDescriptions.sniper.includes('Link'));
for(const v of ['3.32','3.33','3.38','3.44','3.46']){const d=versions[v];assert.equal(d.model.shockCore.initialSpeed,2660);assert.equal(d.model.normalRocket.initialSpeed,3040);assert.equal(d.weapons.find(x=>x.id==='rocket').rows.find(r=>r.label==='Grenade initial / maximum speed').elite,'1,900 / 3,000 UU/s · 100% of B19');}
assert.equal(versions['2.88'].model.comboEligibility.obstructionBonus,300);assert.equal(versions['2.90'].model.comboEligibility.obstructionHiddenMin,10);assert.equal(versions['2.91'].model.comboEligibility.obstructionBonus,400);
console.log(JSON.stringify({passed:true,addedVersions:106,selectableVersions:237,preservedSnapshots:131,sectionIsolation:true,recordOnly:['3.07','3.10'],defaultVersion:'4.04'}));
