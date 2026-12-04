'use strict';
(function(root){
 const api={tier(score,dodges=Infinity,rules=root.ELITE_GUIDE?.model?.comboEligibility){
  return score>=32&&dodges>=(rules?.spectacularMinDodges||0)?'spectacular':score>=20?'amazing':score>=8?'nice':'none';
 }};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ComboRules=api;
})(typeof window!=='undefined'?window:{});
