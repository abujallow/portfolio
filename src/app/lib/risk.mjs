// Pure calculations shared by the lab and the project demonstrations.
// All monetary values are USD; probabilities are fractions unless specified.
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const finite = (n, lo, hi, name) => {
  if (!Number.isFinite(n) || n < lo || n > hi) throw new RangeError(name + " outside supported range");
  return n;
};
export function riskScore(likelihood, impact) {
  for (const n of [likelihood, impact]) if (!Number.isInteger(n) || n < 1 || n > 5) throw new RangeError("Ratings must be integers 1–5");
  const score = likelihood * impact;
  return {score, level: score >= 20 ? "Critical" : score >= 12 ? "High" : score >= 6 ? "Moderate" : "Low"};
}
export function residualRisk(likelihood, impact, likelihoodSteps, impactSteps) {
  riskScore(likelihood, impact);
  for (const n of [likelihoodSteps, impactSteps]) if (!Number.isInteger(n) || n < 0 || n > 4) throw new RangeError("Control reductions must be 0–4 steps");
  const l = Math.max(1, likelihood - likelihoodSteps), i = Math.max(1, impact - impactSteps);
  return {likelihood:l, impact:i, ...riskScore(l,i)};
}
export function kriStatus(value, amber, red, direction="higher") {
  if (![value, amber, red].every(Number.isFinite)) throw new RangeError("Invalid threshold");
  if (direction === "higher" && amber <= red) return value >= red ? "Red" : value >= amber ? "Amber" : "Green";
  if (direction === "lower" && amber >= red) return value <= red ? "Red" : value <= amber ? "Amber" : "Green";
  throw new RangeError("Thresholds are out of order");
}
export function seededRandom(seed=42) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) | 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export function normal(random) {
  return Math.sqrt(-2 * Math.log(Math.max(Number.MIN_VALUE, random()))) * Math.cos(2*Math.PI*random());
}
export function poisson(lambda, random) {
  finite(lambda,0,25,"Annual frequency");
  if (!lambda) return 0;
  const limit = Math.exp(-lambda);
  let p=1,k=0;
  do {k++;p*=random();} while(p>limit);
  return k-1;
}
export function lognormalParams(mean, cv) {
  finite(mean,1,1e7,"Mean severity"); finite(cv,0,3,"Severity CV");
  const sigma = Math.sqrt(Math.log1p(cv*cv));
  return {mu: Math.log(mean)-sigma*sigma/2,sigma};
}
// Empirical inverse CDF; ES averages exactly the worst (1-c) mass,
// including a fractional boundary observation when necessary.
export function tailStats(sorted, confidence) {
  if (!sorted.length || !sorted.every(Number.isFinite)) throw new RangeError("Empty or invalid sample");
  finite(confidence,0.5,0.999,"Confidence");
  const n=sorted.length, tail=(1-confidence)*n, whole=Math.floor(tail);
  const fractional=tail-whole;
  let sum=0;
  for(let j=0;j<whole;j++) sum+=sorted[n-1-j];
  if(fractional>0)sum+=fractional*sorted[n-1-whole];
  return {var:sorted[Math.max(0,Math.ceil(confidence*n)-1)],es:sum/tail};
}
export function simulateLoss({frequency, severity, cv, trials, confidence, seed=42}) {
  finite(frequency,0,25,"Annual frequency");
  finite(trials,100,20000,"Trials");
  if(!Number.isInteger(trials))throw new RangeError("Trials must be an integer");
  const {mu,sigma}=lognormalParams(severity,cv),random=seededRandom(seed);
  const losses=Array.from({length:trials},()=>{
    let total=0; const events=poisson(frequency,random);
    for(let i=0;i<events;i++)total+=Math.exp(mu+sigma*normal(random));
    return total;
  }).sort((a,b)=>a-b);
  const mean=losses.reduce((a,b)=>a+b,0)/trials;
  return {losses,mean,expected:frequency*severity,...tailStats(losses,confidence),p50:losses[Math.ceil(trials*.5)-1],p90:losses[Math.ceil(trials*.9)-1]};
}
export function scenarioCost({hours, volume, lossPerTransaction, recovery, responsePerHour}) {
  finite(hours,0,720,"Hours");finite(volume,0,1e6,"Volume");finite(lossPerTransaction,0,1e5,"Loss per transaction");finite(recovery,0,1,"Recovery fraction");finite(responsePerHour,0,1e6,"Response cost");
  const disrupted=hours*volume, unrecovered=disrupted*(1-recovery);
  const direct=hours*responsePerHour, secondary=unrecovered*lossPerTransaction;
  return {disrupted,unrecovered,direct,secondary,total:direct+secondary};
}
export function auditRate(tested, exceptions) {
  if(!Number.isInteger(tested)||!Number.isInteger(exceptions)||tested<1||exceptions<0||exceptions>tested)throw new RangeError("Invalid sample");
  return exceptions/tested;
}
export function monthlyPayment(principal, annualRate, months) {
  finite(principal,0,1e6,"Principal");finite(annualRate,0,100,"Annual interest rate");finite(months,1,360,"Term");
  const r=annualRate/1200;
  return r===0?principal/months:principal*r/(-Math.expm1(-months*Math.log1p(r)));
}
// This is the source repository's synthetic data-generation rule, NOT
// the fitted logistic regression pipeline or a real credit scoring model.
export function syntheticCredit({loan,term,rate,fico,dti,income}) {
  finite(loan,1000,40000,"Loan");finite(rate,5,30,"Interest");finite(fico,540,850,"FICO");finite(dti,0,45,"DTI");finite(income,10000,250000,"Income");
  if(term!==36&&term!==60)throw new RangeError("Term");
  const terms=[.00008*loan,.015*(term===60),.10*(rate-10),-.01*(fico-680),.02*(dti-18),-.000002*(income-60000)];
  return {probability:1/(1+Math.exp(-terms.reduce((a,b)=>a+b,0))),terms};
}
export const mean = values=>values.reduce((a,b)=>a+b,0)/values.length;
export function sampleStd(values) {
  if(values.length<2)return 0;
  const m=mean(values);
  return Math.sqrt(values.reduce((a,v)=>a+(v-m)**2,0)/(values.length-1));
}
export function dailyReturns(prices) {
  if(prices.some(v=>!Number.isFinite(v)||v<=0))throw new RangeError("Prices must be positive");
  return prices.slice(1).map((p,i)=>p/prices[i]-1);
}
export function drawdowns(prices){
  let peak=0;
  return prices.map(p=>{peak=Math.max(peak,p);return p/peak-1;});
}
export function simulatedPrices(seed=42,n=60,vol=.015) {
  const rng=seededRandom(seed),p=[100];
  for(let i=1;i<n;i++)p.push(p[i-1]*Math.exp(.0004+vol*normal(rng)));
  return p;
}
export function cardProbability(trials,seed=42) {
  finite(trials,100,20000,"Trials");
  const rng=seededRandom(seed),theory=1-(48*47*46*45*44)/(52*51*50*49*48);
  let hits=0;
  const samples=[];
  for(let i=1;i<=trials;i++){
    const drawn=new Set();
    while(drawn.size<5)drawn.add(Math.floor(rng()*52));
    if([...drawn].some(c=>c<4))hits++;
    if(i===1||i%Math.max(1,Math.floor(trials/40))===0||i===trials)samples.push({n:i,p:hits/i});
  }
  return {theory,observed:hits/trials,hits,samples};
}
export function csv(rows, fields) {
  const escape=v=>{const s=String(v??"");return '"'+s.replaceAll('"','""')+'"';};
  return [fields.map(escape).join(","),...rows.map(row=>fields.map(f=>escape(row[f])).join(","))].join("\r\n")+"\r\n";
}
