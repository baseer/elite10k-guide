'use strict';
(function(root){
 const selected=()=>root.ELITE_GUIDE?.model?.comboEligibility;
 const thresholds=(rules=selected())=>({nice:8,amazing:20,spectacular:32,...rules?.scores});
 const distanceFactor=(dodges,rules=selected())=>Math.max(rules?.movementDistanceMinDodges??1,Math.min(rules?.movementDistanceMaxDodges??2,dodges));
 const api={thresholds,distanceFactor,
  movement(angle,speed,dodges,rules=selected()){
   return (100*(1-Math.cos(angle*Math.PI/180))+3*speed/1000)*distanceFactor(dodges,rules);
  },
  tier(score,dodges=Infinity,rules=selected()){
   const scores=thresholds(rules);
   return score>=scores.spectacular&&dodges>=(rules?.spectacularMinDodges??0)?'spectacular':score>=scores.amazing?'amazing':score>=scores.nice?'nice':'none';
  }
 };
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ComboRules=api;
})(typeof window!=='undefined'?window:{});
