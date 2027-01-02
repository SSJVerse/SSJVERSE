"use strict";
(()=>{
 const by=id=>document.getElementById(id),dialog=by("canvasStudio"),gallery=by("canvasSamples");
 if(!dialog||!gallery)return;
 const inputs=Array.from(gallery.querySelectorAll("input[data-canvas-sample]")),selected=new Set();
 function sync(){
  for(const input of inputs){input.checked=selected.has(input.dataset.canvasSample);input.closest(".canvas-choice").classList.toggle("selected",input.checked);}
  by("canvasSelected").textContent=selected.size+" selected";
  by("canvasClear").disabled=selected.size===0;
 }
 function clear(){selected.clear();sync();}
 function open(){if(!dialog.open)dialog.showModal();sync();}
 gallery.addEventListener("change",event=>{
  const input=event.target.closest("input[data-canvas-sample]");
  if(!input||!inputs.includes(input))return;
  if(input.checked)selected.add(input.dataset.canvasSample);else selected.delete(input.dataset.canvasSample);
  sync();
 });
 by("openCanvasStudio").addEventListener("click",open);
 by("featuredCanvasGallery").addEventListener("click",event=>{
  const card=event.target.closest("[data-featured-canvas]");if(!card)return;
  const sample=inputs.find(input=>input.dataset.canvasSample===card.dataset.featuredCanvas);
  if(sample)selected.add(sample.dataset.canvasSample);
  open();
 });
 by("closeCanvasStudio").addEventListener("click",()=>dialog.close());
 by("canvasClear").addEventListener("click",clear);
 dialog.addEventListener("canvas-enquiry-confirmed",clear);
 by("canvasEnquire").addEventListener("click",()=>{
  const items=inputs.filter(input=>selected.has(input.dataset.canvasSample)).map(input=>({
   id:"CANVAS-"+input.dataset.canvasSample.padStart(2,"0"),
   title:input.dataset.canvasTitle,
   image:input.closest(".canvas-choice").querySelector("img").getAttribute("src")
  }));
  openCanvasEnquiry(items);
 });
 sync();
})();
