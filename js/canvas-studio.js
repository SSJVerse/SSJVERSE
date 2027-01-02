"use strict";
(()=>{
 const by=id=>document.getElementById(id),dialog=by("canvasStudio"),gallery=by("canvasSamples");
 if(!dialog||!gallery)return;
 let selected=null;
 gallery.addEventListener("click",event=>{
  const button=event.target.closest("button[data-canvas-sample]");
  if(!button)return;
  const wasSelected=button.getAttribute("aria-pressed")==="true";
  for(const item of gallery.querySelectorAll("[data-canvas-sample]"))item.setAttribute("aria-pressed","false");
  selected=wasSelected?null:{id:button.dataset.canvasSample,title:button.dataset.canvasTitle};
  if(selected)button.setAttribute("aria-pressed","true");
  by("canvasSelected").textContent=selected?"Selected: "+selected.title:"No sample selected · you can still request a custom canvas.";
  by("canvasStatus").textContent="";
 });
 by("openCanvasStudio").addEventListener("click",()=>{if(!dialog.open)dialog.showModal();});
 by("closeCanvasStudio").addEventListener("click",()=>dialog.close());
 by("canvasEnquire").addEventListener("click",()=>{
  const words=by("canvasWords").value.trim(),colour=by("canvasColour").value.trim();
  if(!selected&&!words){by("canvasStatus").textContent="Choose a sample or enter your own words.";by("canvasWords").focus();return;}
  dialog.close();openFeature("commission");by("feature_kind").value="Personalised canvas art";
  by("feature_message").value=["Hand-painted quote canvas",selected?"Reference: CANVAS-"+selected.id.padStart(2,"0")+" · "+selected.title:"Reference: Original custom design",words?"Words: "+words:"Words: As in selected sample",colour?"Preferred colour: "+colour:"Preferred colour: Artist's suggestion"].join("\n");
  by("feature_message").focus();
 });
})();
