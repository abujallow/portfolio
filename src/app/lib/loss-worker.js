import {simulateLoss} from "./risk.mjs";
self.onmessage=({data})=>{
 try{self.postMessage({result:simulateLoss(data)});}
 catch(error){self.postMessage({error:error.message});}
};
