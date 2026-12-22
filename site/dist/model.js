export function randomGenerator(seed){let state=seed>>>0;return()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};}
export function simulate(probability,seed,count){const random=randomGenerator(seed);return Array.from({length:count},()=>random()<probability);}
export function availableAt(featureTime,predictionTime){return featureTime<=predictionTime;}
export function logLoss(probability,won){if(probability<=0||probability>=1)throw new RangeError('Probability must be between zero and one');return -Math.log(won?probability:1-probability);}
