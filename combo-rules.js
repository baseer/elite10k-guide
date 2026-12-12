'use strict';
(function(root){
 const selected=()=>root.ELITE_GUIDE?.model?.comboEligibility;
 const thresholds=(rules=selected())=>({nice:8,amazing:20,spectacular:32,...rules?.scores});
 const distanceFactor=(dodges,rules=selected())=>Math.max(rules?.movementDistanceMinDodges??1,Math.min(rules?.movementDistanceMaxDodges??2,dodges));
 const api={thresholds,distanceFactor,
  movement(angle,speed,dodges,rules=selected(),hidden=0){
   const a=Math.min(angle,rules?.angleCap??180),v=rules?.speedCap>0?Math.min(speed,rules.speedCap):speed;
   const h=rules?.obstructionHiddenMax>rules?.obstructionHiddenMin?Math.max(0,Math.min(1,(hidden*100-rules.obstructionHiddenMin)/(rules.obstructionHiddenMax-rules.obstructionHiddenMin))):Math.max(0,Math.min(1,hidden));
   return (rules?.scale??1)*((rules?.angleWeight??100)*(1-Math.cos(a*Math.PI/180))+(rules?.sideWeight??.003)*v)*distanceFactor(dodges,rules)*(1+(rules?.obstructionBonus??0)/100*h);
  },
  tier(score,dodges=Infinity,rules=selected()){
   const scores=thresholds(rules);
   return score>=scores.spectacular&&dodges>=(rules?.spectacularMinDodges??0)?'spectacular':score>=scores.amazing?'amazing':score>=scores.nice?'nice':'none';
  }
 };
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ComboRules=api;
})(typeof window!=='undefined'?window:{});
