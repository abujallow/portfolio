import {seededRandom} from "./risk.mjs";
export const modules=[
  {id:"heat-map",title:"Risk heat map",group:"Assess",description:"Prioritize operational exposures using likelihood, impact and appetite."},
  {id:"rcsa",title:"Risk & control assessment",group:"Assess",description:"Compare inherent and residual risk with explicit control assumptions."},
  {id:"kri",title:"Key risk indicators",group:"Monitor",description:"Tune breach thresholds and understand operational escalation."},
  {id:"monte-carlo",title:"Monte Carlo loss model",group:"Quantify",description:"Estimate annual loss distributions using a compound frequency-severity model."},
  {id:"loss-events",title:"Loss event database",group:"Monitor",description:"Explore historical-style synthetic loss events and export filtered records."},
  {id:"scenarios",title:"Scenario analysis",group:"Quantify",description:"Compare the cost of operational disruptions across severity levels."},
  {id:"controls",title:"Controls & internal audit",group:"Assess",description:"Evaluate illustrative control design and operation with sample exceptions."},
];
export const risks=[
  {name:"Vendor outage",category:"Third-party risk",owner:"Technology",likelihood:4,impact:4,control:"Failover and recovery testing",description:"A critical external provider becomes unavailable."},
  {name:"Reconciliation errors",category:"Processing risk",owner:"Finance operations",likelihood:3,impact:4,control:"Daily independent reconciliation",description:"Unmatched transactions cause inaccurate balances."},
  {name:"Reporting delay",category:"Compliance risk",owner:"Regulatory reporting",likelihood:3,impact:5,control:"Deadline monitoring and review",description:"A required report misses its submission deadline."},
  {name:"Access violation",category:"Information security",owner:"IT security",likelihood:2,impact:5,control:"Access review and least privilege",description:"Unauthorized access exposes sensitive records."},
  {name:"Processing backlog",category:"Execution risk",owner:"Service operations",likelihood:4,impact:2,control:"Queue monitoring and work allocation",description:"Backlogs exceed service-level commitments."},
];
export const kriData=[
  {name:"Transaction exceptions",unit:"%",values:[1.2,1.5,1.4,1.9,2.3,2.7],amber:2,red:3,direction:"higher",owner:"Operations",response:"Review exception causes and assign remediation."},
  {name:"Reconciliation failures",unit:"count",values:[4,5,3,8,9,12],amber:8,red:12,direction:"higher",owner:"Finance",response:"Investigate unmatched items and escalate aged breaks."},
  {name:"Processing backlog",unit:"items",values:[80,90,100,85,125,150],amber:120,red:180,direction:"higher",owner:"Service operations",response:"Rebalance capacity and inspect queue bottlenecks."},
  {name:"System downtime",unit:"hours",values:[.2,.5,.1,1.4,1.1,2.5],amber:1,red:2,direction:"higher",owner:"Technology",response:"Activate incident review and recovery plan."},
  {name:"Employee turnover",unit:"%",values:[3,3.5,4,4.3,4.6,5],amber:5,red:8,direction:"higher",owner:"People operations",response:"Review staffing continuity and retention risk."},
  {name:"Control test failures",unit:"%",values:[2,3,5,6,5,8],amber:5,red:10,direction:"higher",owner:"Control assurance",response:"Retest failed controls and initiate remediation."},
  {name:"Customer complaints",unit:"count",values:[22,26,30,25,33,40],amber:35,red:50,direction:"higher",owner:"Customer service",response:"Identify root causes and review service outcomes."},
  {name:"On-time reporting",unit:"%",values:[100,100,98,96,98,94],amber:97,red:95,direction:"lower",owner:"Compliance",response:"Review missed deadlines and reporting ownership."},
];
const rng=seededRandom(2026);
export const lossEvents=Array.from({length:36},(_,i)=>{
  const r=risks[i%risks.length],gross=Math.round((1000+39000*rng()**2)/100)*100, recovery=Math.round(gross*rng()*.6/100)*100;
  return {id:"L-"+String(i+1).padStart(3,"0"),date:"2026-"+String(1+Math.floor(i/3)).padStart(2,"0")+"-"+String(5+7*(i%3)).padStart(2,"0"),unit:r.owner,category:r.category,event:r.name,gross,recovery,net:gross-recovery,cause:["Process error","Capacity issue","System disruption"][i%3],deficiency:r.control,status:i%4===0?"Open":i%4===1?"In progress":"Closed"};
});
export const scenarioExamples=[
  {name:"Third-party outage",hours:4,volume:200,cost:5,recovery:80,response:450},
  {name:"Payment disruption",hours:8,volume:500,cost:3,recovery:70,response:700},
  {name:"Reporting errors",hours:6,volume:30,cost:30,recovery:50,response:500},
  {name:"Data quality failure",hours:12,volume:100,cost:8,recovery:65,response:300},
  {name:"Vendor concentration",hours:10,volume:150,cost:12,recovery:40,response:600},
  {name:"Continuity interruption",hours:24,volume:50,cost:20,recovery:50,response:700},
];
