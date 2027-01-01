"use strict";
const SSJCatalogue=(()=>{
 const skus=["SSJ-BK-001","SSJ-BK-002","SSJ-BK-003"];
 const availability=["on_request","available","unavailable"];
 function empty(){return {version:1,currency:"INR",products:skus.map(sku=>({sku,pricePaise:null,availability:"on_request"}))};}
 function validate(data){
  if(!data||data.version!==1||data.currency!=="INR"||!Array.isArray(data.products)||data.products.length!==skus.length)throw Error("Invalid catalogue format.");
  const products=skus.map(sku=>{
   const matches=data.products.filter(p=>p&&p.sku===sku);
   if(matches.length!==1)throw Error("Missing or duplicate catalogue product.");
   const {pricePaise,availability:state}=matches[0];
   if(pricePaise!==null&&(!Number.isSafeInteger(pricePaise)||pricePaise<1||pricePaise>999999999))throw Error("Invalid price for "+sku+".");
   if(!availability.includes(state))throw Error("Invalid availability for "+sku+".");
   return {sku,pricePaise,availability:state};
  });
  return {version:1,currency:"INR",products};
 }
 function money(p){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(p/100);}
 function description(p){return (p.pricePaise===null?"Price on request":money(p.pricePaise)+" indicative")+" · "+({on_request:"Availability on request",available:"Available, subject to confirmation",unavailable:"Currently unavailable"}[p.availability]);}
 function subtotal(data,counts){
  if(!Array.isArray(counts)||counts.length!==skus.length||counts.some(n=>!Number.isInteger(n)||n<0||n>20)||!counts.some(n=>n>0))return null;
  let total=0;
  for(let i=0;i<counts.length;i++)if(counts[i]){
   const p=data.products[i];if(p.pricePaise===null||p.availability==="unavailable")return null;total+=p.pricePaise*counts[i];
  }
  return total;
 }
 return {skus:Object.freeze(skus),empty,validate,money,description,subtotal};
})();
