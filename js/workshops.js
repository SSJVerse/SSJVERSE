"use strict";
(()=>{
 const by=id=>document.getElementById(id),dialog=by("workshopSessions"),list=by("workshopSessionList");
 if(!dialog||!list)return;
 const clean=(v,max)=>typeof v==="string"&&v.trim().length<=max?v.trim():"";
 const money=v=>SSJCatalogue.money(v);
 function normalize(config){
  if(!config||config.version!==1||!Array.isArray(config.events))return [];
  const seen=new Set();
  return config.events.slice(0,20).map(e=>{
   if(!e||e.enabled!==true)return null;
   const flyer=clean(e.flyer,180);
   const id=clean(e.id,40),title=clean(e.title,120),date=clean(e.date,100),time=clean(e.time,100),mode=e.mode,status=e.status,venue=clean(e.venue,150),address=clean(e.address,300),placeId=clean(e.placeId,160),description=clean(e.description,400);
   if(!/^[A-Z0-9-]{3,40}$/.test(id)||seen.has(id)||!title||!date||!time||!["in_person","online"].includes(mode)||!["open","closed","announced"].includes(status)||mode==="in_person"&&(!venue||!address)||placeId&&!/^[A-Za-z0-9_-]+$/.test(placeId))return null;
   const feePaise=e.feePaise===null?null:Number.isSafeInteger(e.feePaise)&&e.feePaise>=0&&e.feePaise<=10000000?e.feePaise:null;
   seen.add(id);
   return {id,title,date,time,mode,status,venue,address,placeId,description,feePaise,flyer:/^assets\/workshops\/[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g)$/i.test(flyer)?flyer:"",demo:config.demo===true};
  }).filter(Boolean);
 }
 const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
 const maps=(e,dir=false)=>{const url=new URL(dir?"https://www.google.com/maps/dir/":"https://www.google.com/maps/search/");url.searchParams.set("api","1");url.searchParams.set(dir?"destination":"query",e.venue+", "+e.address);if(e.placeId)url.searchParams.set(dir?"destination_place_id":"query_place_id",e.placeId);return url.toString();};
 function link(label,href,external=true){const a=node("a",label,"btn light");a.href=href;if(external){a.target="_blank";a.rel="noopener noreferrer";}return a;}
 const open=()=>{if(!dialog.open){by("workshopReturnStatus").hidden=true;dialog.showModal()}};
 by("workshopAlertLink").addEventListener("click",e=>{e.preventDefault();open()});
 by("workshopOpen").addEventListener("click",open);
 by("closeWorkshopSessions").addEventListener("click",()=>dialog.close());
 
 by("workshopViewSessions").addEventListener("click",()=>{const target=by("workshopAnnouncedTitle");target.focus({preventScroll:true});target.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});});
 const pause=by("workshopTickerPause"),strip=pause.closest(".workshop-ticker");
 pause.addEventListener("click",()=>{const paused=pause.getAttribute("aria-pressed")!=="true";pause.setAttribute("aria-pressed",String(paused));pause.setAttribute("aria-label",paused?"Resume scrolling announcement":"Pause scrolling announcement");pause.textContent=paused?"▶":"Ⅱ";strip.classList.toggle("is-paused",paused);});
 function render(config){
  const sessions=normalize(config);list.replaceChildren();by("workshopEmpty").hidden=sessions.length>0;
  const openCount=sessions.filter(e=>e.status==="open").length;
  const routeStatus=by("workshopRouteStatus"),viewSessions=by("workshopViewSessions");
  routeStatus.hidden=!sessions.length;
  routeStatus.textContent=openCount?openCount+(openCount===1?" session open for enrolment":" sessions open for enrolment"):"Sessions announced · enrolment unavailable";
  viewSessions.disabled=!sessions.length;
  viewSessions.textContent=openCount?"View sessions & enrol →":sessions.length?"View session details →":"Enrolment not open";
  by("workshopAnnouncedDetails").hidden=!sessions.length;
  by("workshopDemoNotice").hidden=!sessions.some(e=>e.demo);
  by("workshopProcessTitle").hidden=!sessions.length;by("workshopProcess").hidden=!sessions.length;
  by("workshopOpen").textContent="View for details →";
  const announcement=sessions.length?sessions.map(e=>(e.demo?"DEMO: ":"")+e.title+" · "+e.date+" · "+e.time+" · "+(e.mode==="online"?"Online":e.venue)).join("  •  ")+"  •  20% off when purchasing all 3 signed books during a workshop":"Dates to be announced · Comics, character design & visual storytelling · 20% off when purchasing all 3 signed books during a workshop";
  by("workshopAlertText").textContent=announcement;by("workshopAlertDuplicate").textContent=announcement;
  if(sessions.length){by("upcomingWorkshopStatus").textContent=sessions.length===1?sessions[0].date:sessions.length+" announced sessions";by("upcomingWorkshopVenue").textContent=sessions.length===1?(sessions[0].mode==="online"?"Online · Zoom":sessions[0].venue):"In-person / online session details";}
  else{by("upcomingWorkshopStatus").textContent="Dates to be announced";by("upcomingWorkshopVenue").textContent="Comics · Character design · Visual storytelling";}
  const flyers=by("workshopFlyerList");flyers.replaceChildren();
  for(const e of sessions.filter(e=>e.flyer)){const img=node("img");img.src=e.flyer;img.alt=e.title+" workshop flyer";img.loading="lazy";flyers.append(img);}
  if(!sessions.some(e=>e.flyer))flyers.append(node("p","The workshop flyer will be available here once details are announced.","workshop-flyer-placeholder"));
  for(const e of sessions){
   const card=node("article","","workshop-session-card");
   card.append(node("p",e.mode==="online"?"Online · Zoom":"In-person workshop","workshop-mode"),node("h3",e.title),node("p",e.date+" · "+e.time,"workshop-session-date"));
   if(e.description)card.append(node("p",e.description));
   if(e.mode==="in_person"){card.append(node("p",e.venue,"workshop-venue"),node("p",e.address,"fine"));}else{card.append(node("p","Zoom access shared privately after seat confirmation.","fine"));}
   card.append(node("p",e.feePaise===null?"Fee to be confirmed":e.feePaise===0?"Free session":money(e.feePaise)+" / participant","workshop-session-fee"));
   const actions=node("div","","workshop-session-actions");
   if(e.mode==="in_person"){actions.append(link("View location",maps(e)),link("Get directions",maps(e,true)));const share=[e.demo?"DEMO ONLY":"",e.title,e.date,e.time,e.venue,e.address,maps(e)].filter(Boolean).join("\n");actions.append(link("WhatsApp", "https://wa.me/?text="+encodeURIComponent(share)),link("Email","mailto:?subject="+encodeURIComponent(e.title)+"&body="+encodeURIComponent(share),false));}
   card.append(actions);
   const enroll=node("button",e.status==="open"?(e.demo?"Try demo enrolment":"Request enrolment"):e.status==="closed"?"Registration closed":"Registration not open","btn workshop-enroll");enroll.type="button";enroll.disabled=e.status!=="open";enroll.addEventListener("click",()=>{by("workshopReturnStatus").hidden=true;openWorkshopEnrollment(e)});card.append(enroll);list.append(card);
  }
 }
 window.SSJWorkshops={render,normalize};
 fetch("workshops.json",{cache:"no-store",credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(render).catch(()=>render(null));
})();
