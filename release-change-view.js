'use strict';
(()=>{
 const history=window.ELITE_RELEASE_CHANGE_HISTORY||[],versions=window.ELITE_VERSIONS;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const q=new URLSearchParams(location.search),selected=window.ELITE_VERSION,other=q.get('compare'),compare=other&&versions[other]&&other!==selected?other:null;
 for(const a of document.querySelectorAll('[data-read-version],[data-compare-version]')){
  const d=versions[a.dataset.readVersion||a.dataset.compareVersion];if(!d)continue;
  const status=d.releaseSource?.recordOnly?'Record only':d.releaseStatus?.startsWith('Staged')?'Staged':null;
  if(status){let badge=a.querySelector('small');if(!badge){badge=document.createElement('small');a.append(badge);}badge.textContent=status;}
 }
 const original=window.renderVersionComparison;
 window.renderVersionComparison=id=>{
  original(id);
  const current=Number(selected),lower=compare?Math.min(current,Number(compare)):0,upper=compare?Math.max(current,Number(compare)):current;
  const all=id==='overview',sections=id==='combo'?['combo','shock']:id==='weapon-interactions'?['weapon-interactions']: [id];
  const changes=history.filter(x=>Number(x.version)>lower&&Number(x.version)<=upper&&(all||x.sections.some(s=>sections.includes(s))));
  if(!changes.length)return;
  const host=document.getElementById('content'),name=all?'Global':id==='combo'?'Shock and combo':id==='visuals'?'HUD and visual':id==='foundation'?'Shared-rule':id.charAt(0).toUpperCase()+id.slice(1);
  if(all)for(const old of host.querySelectorAll('[id^="changes-through-december-"]'))old.remove();
  const panel=document.createElement('details');panel.className='panel release-changes';panel.open=!!compare;panel.dataset.releaseSection=id;
  const title=compare?`${name} release changes · v${compare} ↔ v${selected}`:`${name} release changes through v${selected}`;
  panel.innerHTML=`<summary><strong>${esc(title)}</strong><span class="release-change-count">${changes.length} ${changes.length===1?'entry':'entries'}</span></summary><p>${compare?'Changes between these versions, listed from earliest to latest.':'Release history for this section. Choose Compare versions above to isolate an interval.'} ${all?'Individual tabs show only their relevant changes.':'Global settings and unrelated weapons are listed on Overview.'}</p><div class="release-change-list">${changes.map(x=>`<details data-release-change="${esc(x.id)}" data-change-version="${esc(x.version)}"><summary><span class="release-change-version">v${esc(x.version)}</span> ${esc(x.sectionTitles?.[id]||x.title)}</summary><p>${esc(x.sectionDescriptions?.[id]||x.description)}</p></details>`).join('')}</div><p class="hint">Staged entries and experimental branches describe their own revisions; a later release may revert them. Optional HUD history is separate from weapons numbering. <a href="./release-intermediate-archive-evidence.json">Archive identities and same-version revisions</a></p>`;
  host.prepend(panel);
  if(compare){
   const button=document.querySelector('.navbar-quick-summary'),count=host.querySelectorAll('.version-diffs article').length;
   if(!count){const label=host.querySelector('.version-changes .change-count');if(label)label.textContent='No table differences';}
   button.textContent=`v${compare} → v${selected} · ${changes.length} release changes · ${count} table differences`;
   button.setAttribute('aria-label','Show scoped release changes');button.disabled=false;button.setAttribute('aria-expanded','true');
   if(!button.dataset.releaseHistoryHandler){button.dataset.releaseHistoryHandler='true';button.addEventListener('click',e=>{const p=document.querySelector('.release-changes');if(p){e.stopImmediatePropagation();p.open=!p.open;button.setAttribute('aria-expanded',String(p.open));}},true);}
  }
 };
})();
