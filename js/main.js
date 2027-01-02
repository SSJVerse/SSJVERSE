
"use strict";
const $=id=>document.getElementById(id);
const previewImage=src=>{const path=String(src).match(/assets\/images\/([a-f0-9]+)\.(?:webp|png|jpg)$/);return path?"assets/thumbs/"+path[1]+".webp":src};
const bookCredit="Written and illustrated by Shrinidhi S. J.";
const books=[
{title:"THE TIME TWIRL",year:"2026",subtitle:"Past, Future & Present",description:"A real time machine, one small mistake, and an adventure across the years, full of family, friendship and mystery.",image:"assets/images/ff703902e5de.jpg",url:"https://www.amazon.in/Time-Twirl-Shrinidhi-S-J/dp/9376020251"},
{title:"HE, SHE, “IT”",year:"2025",subtitle:"Extraordinary Friendship",description:"Time is short and emotions run high. A trio must lean on trust, teamwork and hope to make wishes come true.",image:"assets/images/408a635f0385.webp",url:"https://www.amazon.in/HE-SHE-Shrinidhi-S-J/dp/9348518283"},
{title:"SIBS IN ACTION",year:"2024",subtitle:"IT’S Payback Time",description:"Siblings, their schemes and everything that goes on between them.",image:"assets/images/b975ffec3e76.webp",url:"https://amzn.in/d/06QKIjsy"}];
const art=[{"title": "Memes and Memories", "image": "assets/images/333588a2e9f8.webp", "id": "SSJ-ART-001", "alt": "Green comic collage with a blonde character, speech bubbles and little doodled scenes."}, {"title": "Sweet and Sour", "image": "assets/images/68af16e79c9a.webp", "id": "SSJ-ART-002", "alt": "Blonde character surrounded by clasped hands, hearts, a spider and colourful objects."}, {"title": "Untitled artwork", "image": "assets/images/ae2bf1bd0e45.jpg", "id": "SSJ-ART-003", "alt": "Girl in purple and orange surrounded by exaggerated faces, figures and dark clouds."}, {"title": "Crushes and Crazes", "image": "assets/images/57feb8fa18c2.webp", "id": "SSJ-ART-004", "alt": "Blue collage of cartoon faces, red hearts, an open book and tiny everyday objects."}, {"title": "Curls and Curves", "image": "assets/images/af66faa1c027.jpg", "id": "SSJ-ART-005", "alt": "Girl with a rainbow-framed face and elaborate floral curls, surrounded by small figures."}, {"title": "Peach and Purple", "image": "assets/images/6000b6e1cc7e.webp", "id": "SSJ-ART-006", "alt": "Large purple eye surrounded by purple objects and hands against a peach background."}, {"title": "Elegance and Etiquette", "image": "assets/images/2cd8dc7991d7.jpg", "id": "SSJ-ART-007", "alt": "Grey collage with cartoon faces, red handbag, roast dinner, gloves and a top hat."}, {"title": "Stage and Spotlight", "image": "assets/images/5790fafa8f83.jpg", "id": "SSJ-ART-008", "alt": "Blonde performer under a spotlight before an audience, with stage and script motifs."}, {"title": "Turns and Travels", "image": "assets/images/e912d7dc4bcb.webp", "id": "SSJ-ART-009", "alt": "Airplane windows above small scenes of travellers, luggage and gold stars."}, {"title": "Tall and Talk", "image": "assets/images/74cb23445916.webp", "id": "SSJ-ART-010", "alt": "Pink comic collage with stacked figures, a crowd, clothing and a megaphone."}, {"title": "Business and Blast", "image": "assets/images/3b938aa090c9.webp", "id": "SSJ-ART-011", "alt": "Cartoon figure in blue surrounded by yellow stars, explosive shapes and small objects."}, {"title": "Beauty and Brain", "image": "assets/images/f43612770340.webp", "id": "SSJ-ART-012", "alt": "Two cartoon women facing one another, surrounded by clothing, jewellery and accessories."}, {"title": "Loss and Luck", "image": "assets/images/2f6324f90b34.webp", "id": "SSJ-ART-013", "alt": "Orange collage with expressive figures, a house, a blue car and scattered objects."}, {"title": "Death and Dare", "image": "assets/images/874780482be2.webp", "id": "SSJ-ART-014", "alt": "Lilac comic collage of emotional interactions, tears, broken hearts and expressive faces."}, {"title": "Pride and Pain", "image": "assets/images/421d33545ed8.jpg", "id": "SSJ-ART-015", "alt": "Peach-and-green illustration with a helmeted cartoon figure, grass and symbolic objects."}];
let bookIndex=0,artIndex=0;
let catalogue=SSJCatalogue.empty();
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderBooks(){const b=books[bookIndex];$("bookCover").src=b.image;$("bookCover").alt="Cover of "+b.title;$("bookYear").textContent="Published "+b.year;$("bookTitle").textContent=b.title;$("bookSubtitle").textContent=b.subtitle;$("bookSubtitle").hidden=!b.subtitle;$("bookCredit").textContent=bookCredit;$("bookDescription").textContent=b.description;$("bookLink").href=b.url;$("bookCounter").textContent="Book "+(bookIndex+1)+" of "+books.length;$("bookPrev").disabled=bookIndex===0;$("bookNext").disabled=bookIndex===books.length-1}
function turnTo(i){if(i<0||i>=books.length||i===bookIndex)return;bookIndex=i;renderBooks()}
$("bookPrev").onclick=()=>turnTo(bookIndex-1);$("bookNext").onclick=()=>turnTo(bookIndex+1);
$("openbook").addEventListener("keydown",e=>{if(e.key==="ArrowRight")turnTo(bookIndex+1);if(e.key==="ArrowLeft")turnTo(bookIndex-1)});
const selectedCollectables=new Set();
const MAX_COLLECTABLES=10;
let collectableCheckoutItems=[];
let canvasCheckoutItems=[];
function tile(i){const a=art[i];return '<article class="archive-collectable-card"><label class="collectable-check-label"><input type="checkbox" data-collectable-index="'+i+'" aria-label="Select '+escapeHTML(a.title)+'"><span>Select</span></label><button type="button" class="gallery-tile" data-art="'+i+'" aria-label="View '+escapeHTML(a.title)+'"><div class="gallery-photo"><img loading="lazy" data-artwork draggable="false" src="'+a.image+'" alt="'+escapeHTML(a.alt)+'"></div><div class="gallery-label"><span>'+escapeHTML(a.title)+'</span><span aria-hidden="true">↗</span></div></button></article>'}
$("allGallery").innerHTML=art.map((a,i)=>tile(i)).join("");
function syncCollectables(){
 const count=selectedCollectables.size;
 $("collectableCount").textContent=count+" / "+MAX_COLLECTABLES+" selected";
 $("collectableClear").disabled=count===0;
 $("collectableCheckout").disabled=count===0;
 for(const input of document.querySelectorAll("[data-collectable-index]")){
  const i=Number(input.dataset.collectableIndex);input.checked=selectedCollectables.has(i);input.disabled=count>=MAX_COLLECTABLES&&!input.checked;
  input.closest(".archive-collectable-card")?.classList.toggle("selected",input.checked);
 }
 const chosen=selectedCollectables.has(artIndex);
 $("collectableToggle").textContent=chosen?"Remove from selection":"Add to selection";
 $("collectableToggle").setAttribute("aria-pressed",String(chosen));
 $("collectableToggle").disabled=!chosen&&count>=MAX_COLLECTABLES;
 $("collectableEnquire").disabled=!chosen&&count>=MAX_COLLECTABLES;
 $("artSelectionStatus").textContent=count+" / "+MAX_COLLECTABLES+" selected"+(count===MAX_COLLECTABLES?" · Selection limit reached":"");
}
function setCollectable(i,checked){
 if(!Number.isInteger(i)||!art[i])return false;
 if(checked&&!selectedCollectables.has(i)&&selectedCollectables.size>=MAX_COLLECTABLES)return false;
 if(checked)selectedCollectables.add(i);else selectedCollectables.delete(i);
 syncCollectables();return true;
}
function clearCollectables(){selectedCollectables.clear();syncCollectables()}
$("allGallery").addEventListener("change",e=>{const input=e.target;if(input.dataset.collectableIndex!==undefined){if(!setCollectable(Number(input.dataset.collectableIndex),input.checked))input.checked=false;}});
$("collectableClear").onclick=clearCollectables;
$("collectableCheckout").onclick=()=>{if(selectedCollectables.size)openFeature("collectable")};
$("collectableToggle").onclick=()=>setCollectable(artIndex,!selectedCollectables.has(artIndex));
function collectableSummary(){return '<div class="collectable-summary"><strong>'+collectableCheckoutItems.length+' collectable'+(collectableCheckoutItems.length===1?'':'s')+' selected</strong><ol>'+collectableCheckoutItems.map(a=>'<li><img class="collectable-summary-thumb" src="'+escapeHTML(a.image)+'" alt="" width="34" height="40"><span>'+escapeHTML(a.title)+'</span></li>').join("")+'</ol><p class="fine">Close this enquiry to change your selection. Availability, price and delivery will be confirmed before any purchase.</p></div>'}
function openCanvasEnquiry(items){canvasCheckoutItems=items.map(item=>({...item}));openFeature("canvas");}
function canvasSummary(){
 if(!canvasCheckoutItems.length)return '<div class="collectable-summary"><strong>Custom canvas request</strong><p class="fine">Enter your own words below. No existing sample selected.</p></div>';
 return '<div class="collectable-summary"><strong>'+canvasCheckoutItems.length+' canvas design'+(canvasCheckoutItems.length===1?'':'s')+' selected</strong><ol>'+canvasCheckoutItems.map(a=>'<li><img class="collectable-summary-thumb" src="'+escapeHTML(a.image)+'" alt="" width="34" height="40"><span>'+escapeHTML(a.title)+'</span></li>').join("")+'</ol><p class="fine">Close this enquiry to change your selection. Design, size, price and availability will be confirmed before purchase.</p></div>';
}
function openDialog(d){if(!d.open)d.showModal()}
let artZoomed=false;
function setArtZoom(on){artZoomed=on;$("artViewport").classList.toggle("is-zoomed",on);$("artFit").setAttribute("aria-pressed",String(!on));$("artZoom").setAttribute("aria-pressed",String(on));$("artViewport").scrollTop=0;$("artViewport").scrollLeft=0}
function renderArt(){const a=art[artIndex];$("artTitle").textContent=a.title;$("artImage").src=a.image;$("artImage").alt=a.alt;$("artCredit").textContent="© Shrinidhi S. J. · "+a.id+" · Watermarked web preview";$("artCounter").textContent=(artIndex+1)+" / "+art.length;$("artPrev").disabled=artIndex===0;$("artNext").disabled=artIndex===art.length-1;$("artViewport").scrollTop=0;$("artViewport").scrollLeft=0;syncCollectables()}
function openArt(i){if(!art[i])return;artIndex=i;setArtZoom(false);renderArt();openDialog($("artDialog"))}
function turnArt(delta){const n=artIndex+delta;if(n<0||n>=art.length)return;artIndex=n;renderArt()}
$("artPrev").onclick=()=>turnArt(-1);$("artNext").onclick=()=>turnArt(1);
$("artFit").onclick=()=>setArtZoom(false);$("artZoom").onclick=()=>setArtZoom(true);
$("artDialog").addEventListener("keydown",e=>{if(artZoomed&&e.target===$("artViewport"))return;if(e.key==="ArrowLeft"){e.preventDefault();turnArt(-1)}else if(e.key==="ArrowRight"){e.preventDefault();turnArt(1)}});
let artSwipe=null;
$("artViewport").addEventListener("touchstart",e=>{artSwipe=!artZoomed&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
$("artViewport").addEventListener("touchend",e=>{if(!artSwipe||artZoomed)return;const t=e.changedTouches[0],dx=t.clientX-artSwipe.x,dy=t.clientY-artSwipe.y;artSwipe=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)turnArt(dx<0?1:-1)},{passive:true});
$("menu").onclick=()=>{const open=$("nav").classList.toggle("open");$("menu").setAttribute("aria-expanded",String(open))};
const portfolioSeries=[{"title":"Using AI responsibly","publisher":"Psyche & Cyber · Monthly e-letter","credit":"Comic illustration by Shrinidhi S. J.","pages":[{"image":"assets/images/5625485fa62f.webp","caption":"Chloe faces an essay deadline."},{"image":"assets/images/5d3821080305.webp","caption":"Learning why original thinking matters."},{"image":"assets/images/9aacc00e3727.webp","caption":"Using AI as a brainstorming tool."},{"image":"assets/images/3d5fc23a38fa.webp","caption":"Finding her own creative voice."}]},{"title":"The Rabbit Hole","publisher":"Psyche & Cyber · Issue 17 · Feb–Mar 2026","credit":"Comic illustration by Shrinidhi S. J. · Algorithmic awareness and digital self-regulation.","pages":[{"image":"assets/images/c2490a8cb995.webp","caption":"Liam falls into a rabbit hole of algorithmic recommendations.","screen":true},{"image":"assets/images/dd4f610d4005.webp","caption":"Sam explains the recommendation engine.","screen":true},{"image":"assets/images/be75c52b8427.webp","caption":"Liam breaks the loop and reconnects with offline life.","screen":true},{"image":"assets/images/9831a6d93fdb.webp","caption":"A final message about controlling the algorithm.","screen":true}]},{"title":"The Deepfake Dilemma","publisher":"Psyche & Cyber · Issue 18 · May–June 2026","credit":"Comic designed by Shrinidhi S. J. · Story by Dr. Geetanjali Jha (as credited in the publication).","pages":[{"image":"assets/images/77f06be2a5fe.webp","caption":"Published page 8 · Maya discovers a fake video.","screen":true},{"image":"assets/images/01e5d5b4fe0d.webp","caption":"Published page 9 · Maya and Leo examine the evidence.","screen":true},{"image":"assets/images/e01446f24deb.webp","caption":"Published page 10 · Media literacy and the truth.","screen":true},{"image":"assets/images/7a50cdb4e728.webp","caption":"Published page 11 · Responsible digital citizenship.","screen":true}]},{"title":"Inside the Body","publisher":"Integrative Healthcare Magazine · Issue 3 · 14 November 2026","credit":"Comic created and designed by Shrinidhi S. J. · Portfolio sample, not medical advice.","pages":[{"image":"assets/images/b5ee85a98439.webp","caption":"Understanding Type 2 Diabetes Through Comics · opening page."},{"image":"assets/images/2a2afa7d3cf6.webp","caption":"Illustrated organ characters · continuation."},{"image":"assets/images/7757e079b82e.webp","caption":"Closing page and published credit."}]},{"title":"The Hidden World Beneath Our Feet","publisher":"SankalpTaru · Environmental storytelling","credit":"Illustration by Shrinidhi S. J.","pages":[{"image":"assets/images/8c0d836a2542.webp","caption":"An illustration on the living world beneath our feet and restoring landscapes.","screen":false}]},{"title":"Comic Workshop · Off the Shelf","publisher":"August 2026","credit":"Workshop photo archive · Parent review before public sharing.","pages":[{"image":"assets/images/f3af826fd914.webp","caption":"Off the Shelf comic workshop · photograph 1"},{"image":"assets/images/ad1e0efb1625.webp","caption":"Off the Shelf comic workshop · photograph 2"},{"image":"assets/images/c26f9ffff2ba.webp","caption":"Off the Shelf comic workshop · photograph 3"},{"image":"assets/images/ee002462db03.webp","caption":"Off the Shelf comic workshop · photograph 4"},{"image":"assets/images/8e5cc8e7b78a.webp","caption":"Off the Shelf comic workshop · photograph 5"},{"image":"assets/images/5f414f380e6f.webp","caption":"Off the Shelf comic workshop · photograph 6"}]},{"title":"From Roots to Wings","publisher":"Book Illustrations · Gurucool Publishing · 2025","credit":"Illustrations by Shrinidhi S. J. for From Roots to Wings: Three Rustic Rules to Nurture Successful Children, authored by Major General Balraj Mehta, SM. Selected from the supplied publication excerpt.","pages":[{"image":"assets/images/6082b3c107a8.jpg","caption":"Village life and childhood"},{"image":"assets/images/42776e2742e4.jpg","caption":"An illustrated family conversation"},{"image":"assets/images/3d22a5385da7.jpg","caption":"Learning and community"},{"image":"assets/images/c1a300c308f3.jpg","caption":"A school and community scene"},{"image":"assets/images/97a0e2a7cdaf.jpg","caption":"A sequence of everyday experiences"},{"image":"assets/images/fdae5aef2854.jpg","caption":"Then and now: visual storytelling"},{"image":"assets/images/1b78f778fc6f.jpg","caption":"School association and community life"}]},{"title":"HE, SHE, “IT” — Book Illustrations","publisher":"From her own published book · 2025","credit":"Selected illustrations from the supplied book by Shrinidhi S. J. · Gurucool Publishing.","pages":[{"image":"assets/images/fffe1a781456.jpg","caption":"Two characters"},{"image":"assets/images/2e0ace796109.jpg","caption":"Character sketch"},{"image":"assets/images/92dc4f050e3b.jpg","caption":"Character with glasses"},{"image":"assets/images/a6e815bcbcd9.jpg","caption":"Expressive character study"},{"image":"assets/images/f6f405e7408c.jpg","caption":"Long-haired character"},{"image":"assets/images/f34a4ce3b415.jpg","caption":"Selected comic panels"}]},{"title":"Yelling to Connection","publisher":"Additional portfolio samples","credit":"Supplied narrative illustration sample. Publication and production details not specified.","pages":[{"image":"assets/images/28a3f7f3e6d5.webp","caption":"A difficult day and a conversation"},{"image":"assets/images/d9f3c72095cb.webp","caption":"Facing social expectations"},{"image":"assets/images/a8863a5884ff.webp","caption":"Dev’s observations on communication"},{"image":"assets/images/5dd45553c56e.webp","caption":"Comfort and companionship in the rain","credit":"Original supplied image carries an AI-generated content label; retained as supplied."},{"image":"assets/images/8886ed60f885.webp","caption":"A conversation about studying","credit":"Original supplied image carries an AI-generated content label; retained as supplied."}]},{"title":"THE TIME TWIRL","publisher":"Book Illustrations · 2026","credit":"Selected character and visual studies for THE TIME TWIRL, by Shrinidhi S. J.","pages":[{"image":"assets/images/a7dbd707bda1.webp","caption":"Expressive group characters"},{"image":"assets/images/3db190ff97e7.webp","caption":"Characters arranged around a circle"},{"image":"assets/images/948fd384db26.webp","caption":"Light, shadow and expression"},{"image":"assets/images/51c2000ec7b6.webp","caption":"Maze and character design"},{"image":"assets/images/d635aeec4adc.webp","caption":"Robot concept study"}]},{"title":"Certificate of Appreciation","publisher":"Gurucool Publishing · 15 June 2025","credit":"Certificate summary supplied by the family; publisher address omitted.","pages":[{"caption":"Certificate of Appreciation · Gurucool Publishing · 15 June 2025","credit":"Text summary of the original certificate supplied by the family; the publisher’s printed address has been omitted.","summary":"Gurucool Publishing\nCertificate of Appreciation\n15 June 2025\n\nPresented to Shrinidhi S. J. in recognition of her original illustration contribution to From Roots to Wings: Three Rustic Rules to Nurture Successful Children, authored by Major General Balraj Mehta, SM."}]},{"title":"THE TIME TWIRL — INKSPIRE feature","publisher":"INKSPIRE Magazine · September 2026 · pp. 16–19","credit":"Published article by Shrinidhi S. J. · INKSPIRE, September 2026. Original supplied magazine pages.","pages":[{"image":"assets/images/4af66e8a1011.webp","caption":"Page 16 · THE TIME TWIRL"},{"image":"assets/images/d0022ceb6e18.webp","caption":"Page 17 · A journey across time"},{"image":"assets/images/35127b4c83d9.webp","caption":"Page 18 · Family, friendship and imagination"},{"image":"assets/images/75ce0dfe7d1a.webp","caption":"Page 19 · More than a time-travel story"}]},{"title":"Photoshop — Certificate of Completion","publisher":"Little Inventors · February 2025","credit":"Original certificate supplied by the family.","pages":[{"image":"assets/images/5372f5ec361e.png","caption":"Photoshop course completion · Little Inventors · February 2025","credit":"Certificate of Completion issued by Little Inventors."}]},{"title":"SIBS IN ACTION — Book Illustrations","publisher":"Book Illustrations · 2024","credit":"Original illustrations by Shrinidhi S. J. · SIBS IN ACTION","pages":[{"image":"assets/images/5ff0840b2853.webp","caption":"Three expressive characters"},{"image":"assets/images/612328d1aff5.webp","caption":"Tyra’s recipe"},{"image":"assets/images/e65cb176c85f.webp","caption":"Gibson Buck"},{"image":"assets/images/c3deb159ccf0.webp","caption":"LA skyscrapers"},{"image":"assets/images/d40447a155d3.webp","caption":"Tyra’s hair"},{"image":"assets/images/553226dd88cd.webp","caption":"An expressive character scene"}]},{"title":"HE, SHE, “IT” — INKSPIRE feature","publisher":"INKSPIRE Magazine · July 2025 · pp. 31–33","credit":"Published feature in INKSPIRE Magazine · July 2025","pages":[{"image":"assets/images/417896978826.webp","caption":"Page 31 · HE, SHE, “IT”","screen":true},{"image":"assets/images/aad16706b0cb.webp","caption":"Page 32 · HE, SHE, “IT”","screen":true},{"image":"assets/images/fd66aacc80b3.webp","caption":"Page 33 · HE, SHE, “IT”","screen":true}]}];
const features={
general:{title:"General enquiry",intro:"<p>Send a message to the SSJVERSE team.</p>",fields:[{id:"message",label:"Your message",type:"textarea"}]},
signed:{title:"Signed book quotation request",intro:'<p>Select one or more author-signed books. Availability and all charges will be confirmed by the SSJVERSE team before payment.</p>',fields:[{id:"country",label:"Destination country",type:"text",value:"India"},{id:"postal",label:"PIN / postal code",type:"text",placeholder:"Delivery postcode"},{id:"message",label:"Personalised message (optional)",type:"textarea",optional:true}]},
workshop:{title:"New workshop enquiry",intro:'<p>Request a future or customised creative workshop for yourself, your school, library or group. Tell us your preferred topic, format and timing.</p><div class="feature-note">This is an interest or new workshop request, not enrolment in an announced session. No seat is reserved and no payment is requested.</div>',fields:[{id:"topic",label:"Workshop interest",type:"select",options:["Visual storytelling","Comic creation","Illustration","School / group workshop"]},{id:"format",label:"Preferred format",type:"select",options:["Online","In person","Either"]},{id:"month",label:"Preferred month (optional)",type:"month",optional:true},{id:"group",label:"Group size (optional)",type:"number",min:1,max:1000,optional:true},{id:"message",label:"Additional comments (optional)",type:"textarea",optional:true}]},
workshopRegistration:{title:"Workshop enrolment request",intro:"",fields:[{id:"seats",label:"Number of participants",type:"number",min:1,max:20,value:"1"},{id:"book_interest",label:"Signed-book purchase during the workshop",type:"select",options:["Not decided","Interested in purchasing all three signed books during the workshop","Not interested"]},{id:"message",label:"Questions or additional information (optional)",type:"textarea",optional:true}]},
commission:{title:"Commission an illustration",intro:'<p>Share a creative brief with the SSJVERSE studio. Scope, timeline, rights and fees must be agreed before work begins.</p>',fields:[{id:"kind",label:"Project type",type:"select",options:["Book illustration","Comic / editorial","Artwork licence","Poster / digital design","Personalised canvas art","Other"]},{id:"count",label:"Approximate illustrations (optional)",type:"number",min:1,max:1000,optional:true},{id:"timeline",label:"Target timeline (optional)",type:"text",optional:true},{id:"message",label:"Project brief",type:"textarea"}]},
comics:{title:"Enquire about Comics",intro:'<p>Interested in collaborating with Shrinidhi on a comic, editorial feature, educational story or visual storytelling project? Share your idea, intended audience and creative goals with the SSJVERSE team. We can discuss the concept, format, scope, timeline, usage rights and fees before work begins.</p>',fields:[{id:"kind",label:"Collaboration type",type:"select",options:["Comic / editorial","Educational comics","Publication / magazine","Visual storytelling","Other collaboration"]},{id:"timeline",label:"Target timeline (optional)",type:"text",optional:true},{id:"message",label:"Tell us about your idea",type:"textarea"}]},
canvas:{title:"Make it yours — Hand Painted Canvas",intro:'<p>Review your selected canvas designs or request your own custom words. This is an enquiry only; no payment is collected.</p>',fields:[{id:"canvas_words",label:"Your words (optional when selecting a design)",type:"text",optional:true,placeholder:"A name, quote or short message"},{id:"canvas_colour",label:"Preferred colour (optional)",type:"text",optional:true,placeholder:"e.g. pink, yellow or black"},{id:"message",label:"Your enquiry (optional)",type:"textarea",optional:true}]},
collectable:{title:"Make it yours — Collectables",intro:'<p>Review your selected collectables and send your request. This is an enquiry only; no payment is collected.</p>',fields:[{id:"message",label:"Your enquiry (optional)",type:"textarea",optional:true}]},
press:{title:"Press, publishers & partnerships",intro:'<div class="media-facts"><strong>Shrinidhi S. J. · Author & illustrator</strong><p>Based in India. Three published books and three consecutive years of youngest-author recognition (2024–2026).</p><p>Illustration work includes contributions to <em>From Roots to Wings</em> and <em>Psyche & Cyber</em>.</p></div><p>Enquiries for interviews, book events, publishing, rights and school invitations. Media assets and permissions are available on request, subject to approval.</p>',fields:[{id:"kind",label:"Enquiry type",type:"select",options:["Press / interview","Publisher / rights","School or book fair invitation","Creative partnership","Other"]},{id:"organisation",label:"Organisation (optional)",type:"text",optional:true},{id:"timeline",label:"Proposed date or timeline (optional)",type:"text",optional:true},{id:"message",label:"Brief / request",type:"textarea"}]},
digital:{title:"Digital book availability",intro:'<p>Digital availability can help readers in remote locations and overseas. No e-book file is available through this website unless publishing rights and the edition are confirmed.</p><div class="feature-note">This is an enquiry only; no download or payment is offered.</div>',fields:[{id:"book",label:"Book",type:"select",options:books.map(b=>b.title)},{id:"format",label:"Preferred format",type:"select",options:["E-book","Accessible digital edition","Any available digital format"]},{id:"country",label:"Country (optional)",type:"text",optional:true},{id:"message",label:"Additional comments (optional)",type:"textarea",optional:true}]}
};
let selectedWorkshop=null;
let activeFeature="",exhibitIndex=0,featureVersion=0,featureBusy=false,activeEnquiryRef="";
const contactFields=[{id:"name",label:"Your name",type:"text"},{id:"email",label:"Your email address",type:"email"}];
function fieldMarkup(f){const required=f.optional?"":"required",common='id="feature_'+f.id+'" name="'+f.id+'" '+required, label=escapeHTML(f.label);let control;if(f.type==="select")control='<select '+common+'>'+f.options.map(o=>'<option>'+escapeHTML(o)+'</option>').join("")+'</select>';else if(f.type==="textarea")control='<textarea '+common+' maxlength="600" rows="3"></textarea>';else control='<input '+common+' type="'+f.type+'" '+(f.min!==undefined?'min="'+f.min+'" ':'')+(f.max!==undefined?'max="'+f.max+'" ':'')+(f.value!==undefined?'value="'+escapeHTML(f.value)+'" ':'')+(f.placeholder?'placeholder="'+escapeHTML(f.placeholder)+'" ':'')+(f.type==="text"?'maxlength="100"':f.type==="email"?'maxlength="254" autocomplete="email"':'')+'>';return '<label class="'+(f.type==="textarea"?"full":"")+'">'+label+control+'</label>'}
function syncFollowup(clear=false){
 const preference=$("featureContactPreference"),wrap=$("featureWhatsAppFields"),number=$("featureWhatsAppNumber"),consent=$("featureWhatsAppConsent");
 const wantsWhatsApp=preference.value==="whatsapp";
 wrap.hidden=!wantsWhatsApp;number.disabled=!wantsWhatsApp;consent.disabled=!wantsWhatsApp;
 number.required=wantsWhatsApp;consent.required=wantsWhatsApp;
 if(clear||!wantsWhatsApp){number.value="";consent.checked=false}
}
function whatsappNumber(){
 const raw=$("featureWhatsAppNumber").value.trim();
 const normalized=raw.replace(/[\s()-]/g,"");
 return /^\+[1-9][0-9]{7,14}$/.test(normalized)?normalized:"";
}
// The enquiry basket holds quantities only, in memory until submission/reload.
let basketQuantities=books.map(()=>0);
function basketRead(){
 const counts=books.map((_,i)=>{const raw=$("basketQty"+i).value.trim();return /^\d+$/.test(raw)&&Number(raw)<=20?Number(raw):null;});
 return counts.includes(null)?null:counts;
}
function catalogueDisplay(){
 for(let i=0;i<books.length;i++)$("basketProduct"+i).textContent=SSJCatalogue.description(catalogue.products[i]);
 renderBooks();renderCompactBooks();basketUpdate();
}
async function loadCatalogue(){
 try{
  const response=await fetch("catalogue.json",{cache:"no-cache"});
  if(!response.ok)throw Error("Catalogue unavailable.");
  catalogue=SSJCatalogue.validate(await response.json());
  $("catalogueNotice").hidden=true;
 }catch{
  catalogue=SSJCatalogue.empty();
  $("catalogueNotice").textContent="Catalogue information is temporarily unavailable. The team will confirm prices and availability.";
  $("catalogueNotice").hidden=false;
 }
 catalogueDisplay();
}
function basketUpdate(){
 const counts=basketRead(),total=counts?counts.reduce((n,v)=>n+v,0):0;
 if(counts)basketQuantities=counts;
 $("basketSummary").textContent=counts?total+" "+(total===1?"book":"books")+" selected":"Enter whole quantities from 0 to 20.";
 const estimate=SSJCatalogue.subtotal(catalogue,counts);
 const blocked=counts&&counts.some((n,i)=>n>0&&catalogue.products[i].availability==="unavailable");
 $("basketEstimate").textContent=blocked?"Remove currently unavailable books before requesting your quote.":!counts||!total?"":estimate===null?"Book subtotal to be confirmed":"Indicative book subtotal: "+SSJCatalogue.money(estimate)+" (excludes packaging and shipping)";

 const savedCount=basketQuantities.reduce((n,v)=>n+v,0);
 $("basketOpen").textContent="Book enquiry basket ("+savedCount+")";
}
function basketDisplay(active,bookChoice){
 $("bookBasket").hidden=!active;$("bookBasket").disabled=!active;
 if(!active)return;
 if(Number.isInteger(bookChoice)&&books[bookChoice]&&catalogue.products[bookChoice].availability!=="unavailable"&&basketQuantities[bookChoice]===0)basketQuantities[bookChoice]=1;
 basketQuantities.forEach((n,i)=>{$("basketQty"+i).value=String(n)});
 basketUpdate();
}
function basketReset(){basketQuantities=books.map(()=>0);basketDisplay(true);}
$("bookBasket").addEventListener("input",basketUpdate);
$("basketClear").addEventListener("click",basketReset);
function validateFollowup(){
 if(activeFeature==="workshopRegistration"){
  const seats=Number($("feature_seats").value);
  if(!selectedWorkshop||selectedWorkshop.status!=="open"||!Number.isInteger(seats)||seats<1||seats>20){featureStatus("Check your registration","Enter between 1 and 20 participants for an open workshop.");return false;}
 }
 if(activeFeature==="signed"){
  const counts=basketRead();
  if(!counts||!counts.some(n=>n>0)){featureStatus("Choose your books","Select at least one book, with a whole quantity from 0 to 20 for each title.");$("basketQty0").focus();return false;}
  const blocked=counts.findIndex((n,i)=>n>0&&catalogue.products[i].availability==="unavailable");
  if(blocked!==-1){featureStatus("Check availability","Remove currently unavailable titles from your basket, or contact us separately to enquire about availability.");$("basketQty"+blocked).focus();return false;}
 }

 if($("featureContactPreference").value==="whatsapp"){
  if(!whatsappNumber()){
   featureStatus("Check your WhatsApp number","Enter the country code with + and your mobile number, for example +91 followed by ten digits.");
   $("featureWhatsAppNumber").focus();return false;
  }
  if(!$("featureWhatsAppConsent").checked){
   featureStatus("WhatsApp preference","Please agree to WhatsApp follow-up for this enquiry or choose email instead.");
   $("featureWhatsAppConsent").focus();return false;
  }
 }
 if(activeFeature==="signed"&&/^(india|in)$/i.test($("feature_country").value.trim())&&!/^[1-9][0-9]{5}$/.test($("feature_postal").value.trim())){
  featureStatus("Check your delivery PIN","For India, enter a six-digit PIN code. We will verify delivery availability and charges before quoting.");
  $("feature_postal").focus();return false;
 }
 return true;
}
function openWorkshopEnrollment(event){
 if(!event||event.status!=="open")return;
 selectedWorkshop=event;
 features.workshopRegistration.intro='<p><strong>'+escapeHTML(event.title)+'</strong><br>'+escapeHTML(event.date)+' · '+escapeHTML(event.time)+'<br>'+escapeHTML(event.mode==="online"?"Online · Zoom":event.venue)+'</p><p>'+escapeHTML(event.feePaise===null?"Fee to be confirmed":event.feePaise===0?"Free session":SSJCatalogue.money(event.feePaise)+" per participant")+'</p><div class="feature-note">'+(event.demo?"DEMO ONLY: no enquiry will be sent, no payment or seat reservation. ":"")+'Your request does not reserve a seat. SSJVERSE will verify availability, share payment details privately if needed, and confirm your seat after verification.'+(event.mode==="online"?" Your Zoom link will be sent privately with confirmation.":"")+'</div>';
 openFeature("workshopRegistration");
}
function openFeature(key,bookChoice){if(key==="faq"){openDialog($("faqDialog"));return}if(key==="exhibition"){exhibitIndex=0;renderExhibit();openDialog($("exhibitionDialog"));return}const f=features[key];if(!f||key==="workshopRegistration"&&!selectedWorkshop)return;if(key==="collectable"){if(!selectedCollectables.size)return;collectableCheckoutItems=Array.from(selectedCollectables,i=>art[i]);}if(key!=="workshopRegistration")selectedWorkshop=null;activeFeature=key;$("featureDialog").dataset.feature=key;featureVersion++;activeEnquiryRef="";$("featureForm").hidden=false;$("featureSubmit").disabled=featureBusy;$("featureSubmit").textContent=featureBusy?"Sending…":key==="workshopRegistration"?"Request enrolment":"Send enquiry";$("featureBotcheck").checked=false;$("deliveryNotice").hidden=key!=="signed";$("featureTitle").textContent=f.title;$("featureIntro").innerHTML=f.intro+(key==="collectable"?collectableSummary():key==="canvas"?canvasSummary():"");$("featureFields").innerHTML=[...contactFields,...f.fields].map(fieldMarkup).join("");if(key==="canvas"){$("feature_canvas_words").required=!canvasCheckoutItems.length;}$("featureContactPreference").value="email";syncFollowup(true);$("featureOutput").hidden=true;basketDisplay(key==="signed",bookChoice);if(books[bookChoice]&&$("feature_book"))$("feature_book").value=books[bookChoice].title;openDialog($("featureDialog"))}
const enquiryKey="d2879146-0be3-4bca-8dac-e11405320aa2";
function newEnquiryReference(){
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const get=k=>parts.find(p=>p.type===k).value;
 const suffix=Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>n.toString(16).padStart(2,"0")).join("").toUpperCase();
 return "SSJ-ENQ-"+get("year")+get("month")+get("day")+"-"+suffix;
}
function enquiryPayload(){
 const f=features[activeFeature];
 const payload={access_key:enquiryKey,subject:"New Enquiry – SSJVERSE | "+f.title,from_name:"SSJVERSE",enquiry_type:f.title};
 for(const item of [...contactFields,...f.fields]){
  const value=$("feature_"+item.id).value.trim();
  if(value)payload[item.id]=value;
 }
 payload.preferred_contact=$("featureContactPreference").value==="whatsapp"?"WhatsApp":"Email";
 if(payload.preferred_contact==="WhatsApp"&&whatsappNumber()&&$("featureWhatsAppConsent").checked){payload.whatsapp_number=whatsappNumber();payload.whatsapp_enquiry_consent="Yes — enquiry and related order updates only";}
 if(activeFeature==="workshopRegistration"){
  if(!selectedWorkshop||selectedWorkshop.status!=="open")throw Error("Workshop unavailable");
  const w=selectedWorkshop;const seats=Number(payload.seats);
  if(!Number.isInteger(seats)||seats<1||seats>20)throw Error("Invalid seats");
  payload.workshop_reference=w.id;payload.workshop_title=w.title;payload.workshop_date=w.date;payload.workshop_time=w.time;payload.workshop_mode=w.mode==="online"?"Online (Zoom)":"In person";payload.workshop_venue=w.mode==="online"?"Zoom link shared privately after confirmation":w.venue;
  payload.indicative_workshop_fee=w.feePaise===null?"To be confirmed":SSJCatalogue.money(w.feePaise*seats)+" (subject to seat availability and confirmed fee)";
  payload.request_note="Enrolment request only. Confirm available seats and payment details; send seat confirmation after verified payment. 20% book offer applies only to purchase of all three author-signed book titles together during the workshop, subject to attendance and availability.";
 }
 if(activeFeature==="signed"){
  const counts=basketRead();
  if(!counts||!counts.some(n=>n>0))throw new Error("Select at least one book.");
  payload.book_selection=books.map((b,i)=>counts[i]?b.title+" × "+counts[i]:null).filter(Boolean).join("\n");
  payload.total_quantity=counts.reduce((n,v)=>n+v,0);
  payload.edition="Author-signed copies";
  payload.catalogue_selection=books.map((b,i)=>counts[i]?catalogue.products[i].sku+" | "+b.title+" | "+SSJCatalogue.description(catalogue.products[i]):null).filter(Boolean).join("\n");
  const estimate=SSJCatalogue.subtotal(catalogue,counts);
  payload.indicative_book_subtotal=estimate===null?"To be confirmed":SSJCatalogue.money(estimate)+" (book prices only; not a confirmed quote)";
  payload.request_note="Quote required: confirm availability, book price, packaging, delivery service and total before requesting payment or full delivery address.";

 }
 if(activeFeature==="collectable"){
  if(!collectableCheckoutItems.length||collectableCheckoutItems.length>MAX_COLLECTABLES)throw Error("Choose 1 to 10 collectables.");
  payload.collectable=collectableCheckoutItems.map(a=>a.title).join("; ");
  payload.collectable_selection=collectableCheckoutItems.map(a=>a.id+" | "+a.title).join("\n");
  payload.collectable_count=collectableCheckoutItems.length;
  payload.request_note="Collectables enquiry only. Confirm availability, options, price and delivery before requesting payment.";
 }
 if(activeFeature==="canvas"){
  if(!canvasCheckoutItems.length&&!payload.canvas_words)throw Error("Choose a canvas or enter your own words.");
  payload.canvas_selection=canvasCheckoutItems.length?canvasCheckoutItems.map(a=>a.id+" | "+a.title).join("\n"):"Original custom design";
  payload.canvas_count=canvasCheckoutItems.length;
  payload.request_note="Hand-painted canvas enquiry only. Confirm design, size, price, availability and delivery before requesting payment.";
 }
 if($("featureBotcheck").checked)payload.botcheck="on";
 return payload;
}
function featureStatus(title,message){
 $("featureStatusTitle").textContent=title;
 $("featureStatusText").textContent=message;
 $("featureOutput").hidden=false;
}
function returnToWorkshopAfterSuccess(){
 const parent=$("workshopSessions"),child=$("featureDialog");
 if(!parent?.open||!["workshop","workshopRegistration"].includes(activeFeature))return false;
 $("workshopReturnTitle").textContent=$("featureStatusTitle").textContent;
 $("workshopReturnText").textContent=$("featureStatusText").textContent;
 $("workshopReturnStatus").hidden=false;
 if(child.open)child.close();
 $("workshopReturnStatus").focus({preventScroll:true});
 $("workshopReturnStatus").scrollIntoView({block:"nearest"});
 return true;
}
async function sendEnquiry(){
 if(featureBusy||!features[activeFeature]||!$("featureForm").reportValidity())return;
 if($("featureBotcheck").checked||!validateFollowup())return;
 const version=featureVersion;
 let payload;
 try{
  payload=enquiryPayload();
  if(!activeEnquiryRef)activeEnquiryRef=newEnquiryReference();
  payload.enquiry_reference=activeEnquiryRef;
  payload.subject+=" | "+activeEnquiryRef;
 }catch(error){featureStatus("Unable to prepare your enquiry","Please try again or email contact@ssjverse.com directly.");return;}
 if(activeFeature==="workshopRegistration"&&selectedWorkshop?.demo){
  $("featureForm").hidden=true;
  featureStatus("Demo enrolment request prepared","This is a private sample. No email was sent, no payment was collected and no seat was reserved. A real enrolment would receive a reference and be reviewed by SSJVERSE.");
  returnToWorkshopAfterSuccess();
  return;
 }
 const controller=new AbortController();
 featureBusy=true;$("featureSubmit").disabled=true;$("featureSubmit").textContent="Sending…";
 $("featureOutput").hidden=true;
 const timeout=setTimeout(()=>controller.abort(),20000);
 try{
  const response=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload),signal:controller.signal});
  const result=await response.json();
  if(!response.ok||result.success!==true)throw new Error("Submission not confirmed");
  if(version===featureVersion){
   $("featureForm").reset();if(activeFeature==="signed")basketReset();if(activeFeature==="collectable")clearCollectables();if(activeFeature==="canvas")$("canvasStudio").dispatchEvent(new Event("canvas-enquiry-confirmed"));$("featureForm").hidden=true;
   featureStatus(activeFeature==="workshopRegistration"?"Enrolment request received":"Thank you for reaching out!",(payload.preferred_contact==="WhatsApp"?"Your enquiry has been submitted. The SSJVERSE team will review it and contact you on WhatsApp or by email if needed.":"Your enquiry has been submitted. The SSJVERSE team will review it and reply by email.")+" Your enquiry reference: "+payload.enquiry_reference+". Please keep this reference for follow-up. This is not an order, seat reservation or payment confirmation.");
   if(!returnToWorkshopAfterSuccess()&&$("featureDialog").open)$("featureOutput").focus();
  }
 }catch(error){
  if(version===featureVersion){
   featureStatus("We couldn't confirm your enquiry","Please check your connection and try again, or email contact@ssjverse.com directly. If the first attempt succeeded, a retry may send a duplicate. Your enquiry reference for this attempt: "+payload.enquiry_reference+". Retrying in this form uses the same reference.");
   if($("featureDialog").open)$("featureOutput").focus();
  }
 }finally{
  clearTimeout(timeout);featureBusy=false;$("featureSubmit").disabled=false;$("featureSubmit").textContent=activeFeature==="workshopRegistration"?"Request enrolment":"Send enquiry";
 }
}
$("featureContactPreference").addEventListener("change",()=>syncFollowup());
$("featureForm").addEventListener("submit",e=>{e.preventDefault();return sendEnquiry()});
$("featureForm").addEventListener("input",()=>{if(!featureBusy)$("featureOutput").hidden=true});
function renderExhibit(){const a=art[exhibitIndex];$("exhibitionImage").src=a.image;$("exhibitionImage").alt=a.alt;$("exhibitionArtTitle").textContent=a.title;$("exhibitionCredit").textContent="© Shrinidhi S. J. · "+a.id+" · Watermarked preview";$("exhibitionCount").textContent=(exhibitIndex+1)+" / "+art.length;$("exhibitionPrev").disabled=exhibitIndex===0;$("exhibitionNext").disabled=exhibitIndex===art.length-1}
$("exhibitionPrev").onclick=()=>{if(exhibitIndex>0){exhibitIndex--;renderExhibit()}};$("exhibitionNext").onclick=()=>{if(exhibitIndex<art.length-1){exhibitIndex++;renderExhibit()}};$("exhibitionEnquiry").onclick=()=>{const a=art[exhibitIndex];$("exhibitionDialog").close();openFeature("commission");$("feature_kind").value="Artwork licence";$("feature_message").value="I would like to enquire about licensing "+a.title+" ("+a.id+"). "};
function openAwardVideo(){const v=$("awardVideo");if(!v.getAttribute("src"))v.src="assets/video/award-2025.mp4";openDialog($("awardVideoDialog"))}
$("awardVideo").addEventListener("error",()=>{$("awardVideoStatus").textContent="Video unavailable. Please try again later."});
$("awardVideoDialog").addEventListener("close",()=>{$("awardVideo").pause()});
let readerSeries=0,readerPage=0;
function compactProject(item,i){
const first=item.pages[0];
return '<button class="compact-project" data-gallery="'+i+'" aria-label="View '+escapeHTML(item.title)+'"><span class="project-thumb"><span class="comic-page-view '+(first.screen?'screen-crop':'')+'"><img loading="lazy" src="'+previewImage(first.image)+'" alt="'+escapeHTML(first.caption)+'"></span></span><span class="project-label"><strong>'+escapeHTML(item.title)+'</strong><small>'+escapeHTML(item.publisher)+'</small><span class="project-view">View gallery →</span></span></button>';
}
function updateShelfControls(id){
const track=$(id);if(!track)return;
const max=Math.max(0,track.scrollWidth-track.clientWidth);
document.querySelectorAll('[data-scroll-row="'+id+'"]').forEach(b=>{b.disabled=Number(b.dataset.scrollDir)<0?track.scrollLeft<=2:track.scrollLeft>=max-2;});
}
function scrollShelf(id,dir){
const track=$(id);if(!track||!dir||typeof track.scrollBy!=="function")return;
const card=track.querySelector(".compact-project,.compact-recognition,.event-card");const step=card?card.getBoundingClientRect().width+(["illustrationTrack","comicCollection","workshopTrack"].includes(id)?12:10):track.clientWidth*.8;
track.scrollBy({left:dir*step,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}
function initShelves(){
for(const id of ["illustrationTrack","comicCollection","artGalleryTrack","recognitionGrid","workshopTrack"]){
 const track=$(id);if(!track)continue;
 track.addEventListener("scroll",()=>updateShelfControls(id),{passive:true});
 track.addEventListener("keydown",e=>{if(e.target!==track)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();scrollShelf(id,e.key==="ArrowRight"?1:-1)}});
 updateShelfControls(id);
}
window.addEventListener("resize",()=>{updateShelfControls("illustrationTrack");updateShelfControls("comicCollection");updateShelfControls("artGalleryTrack");updateShelfControls("recognitionGrid");updateShelfControls("workshopTrack")});
}
$("compactBooks").addEventListener("error",e=>{const img=e.target;if(!img.dataset||!img.dataset.coverFallback)return;const fallback=img.dataset.coverFallback;delete img.dataset.coverFallback;img.src=fallback;},true);
function renderCompactBooks(){
$("compactBooks").innerHTML='<article class="upcoming-project-card upcoming-book"><h3>Upcoming Book</h3><p>Graphic Novel</p></article>'+books.map((b,i)=>'<button class="compact-book-card" data-book-detail="'+i+'" aria-label="Explore '+escapeHTML(b.title)+'"><span class="mini-book-cover"><img loading="lazy" src="'+previewImage(b.image)+'" data-cover-fallback="'+b.image+'" alt="Cover of '+escapeHTML(b.title)+'"></span><span class="compact-book-copy"><small>'+escapeHTML(b.year)+'</small><strong>'+escapeHTML(b.title)+'</strong>'+(b.subtitle?'<span class="book-subtitle">'+escapeHTML(b.subtitle)+'</span>':'')+'<span class="book-credit">'+escapeHTML(bookCredit)+'</span><span class="book-card-description">'+escapeHTML(b.description)+'</span><span class="compact-link">View details →</span></span></button>').join("");
}
function openShelf(i){if(!books[i])return;bookIndex=i;renderBooks();openDialog($("bookshelfDialog"))}
function renderPortfolio(){$("comicCollection").innerHTML=portfolioSeries.slice(0,5).map((item,i)=>compactProject(item,i)).join("");$("workshopCover").src=previewImage(portfolioSeries[5].pages[0].image)}
function renderIllustrationProjects(){$("illustrationProjects").innerHTML='<article class="upcoming-project-card upcoming-illustration"><h3>Upcoming Illustrations</h3><p>Work in progress</p></article>'+[6,7,8,9,13].map(i=>compactProject(portfolioSeries[i],i)).join("");$("pressCover").src=previewImage(portfolioSeries[11].pages[0].image);$("pressCover2025").src=previewImage(portfolioSeries[14].pages[0].image)}
function renderRecognition(){
const awards='<article class="compact-recognition recognition-awards"><button class="award-pile" data-open="honours" aria-label="View all three Youngest Author awards"><img loading="lazy" src="assets/thumbs/2b2f549668fc.webp" alt="2024 award"><img loading="lazy" src="assets/thumbs/7b2c6550adaf.webp" alt="2025 award"><img loading="lazy" src="assets/thumbs/ce5518af81f0.webp" alt="2026 award"></button><div><p class="kicker">Gurucool · 2024–2026</p><h3>3 consecutive Youngest Author awards</h3><button class="btn text" data-open="honours">View recognitions →</button><button class="btn text" data-open="awardvideo">2025 award video ↗</button></div></article>';
const certificates='<article class="compact-recognition"><div><p class="kicker">Gurucool Publishing · 2025</p><h3>Certificate of Appreciation</h3><p>From Roots to Wings</p><button class="btn text" data-gallery="10">View certificate summary →</button></div></article><article class="compact-recognition"><button class="mini-certificate" data-gallery="12" aria-label="View Photoshop certificate"><img loading="lazy" src="'+previewImage(portfolioSeries[12].pages[0].image)+'" alt="Photoshop certificate"></button><div><p class="kicker">Little Inventors · 2025</p><h3>Photoshop</h3><button class="btn text" data-gallery="12">View certificate →</button></div></article>';
$("recognitionGrid").innerHTML=awards+certificates;
}
let readerZoomed=false;
function setReaderZoom(on){readerZoomed=on;$("readerViewport").classList.toggle("is-zoomed",on);$("readerFit").setAttribute("aria-pressed",String(!on));$("readerZoom").setAttribute("aria-pressed",String(on));$("readerViewport").scrollTop=0;$("readerViewport").scrollLeft=0;}
function renderReader(){
 const item=portfolioSeries[readerSeries],page=item.pages[readerPage],summary=!!page.summary;
 $("readerTitle").textContent=item.title;$("readerPublisher").textContent=item.publisher;
 $("readerImageFrame").classList.toggle("screen-crop",!!page.screen);
 $("readerViewport").hidden=summary;$("readerZoomControls").hidden=summary;$("readerSummary").hidden=!summary;$("readerSummary").textContent=page.summary||"";
 if(page.image){$("readerImage").src=page.image;$("readerImage").alt=page.caption}else{$("readerImage").removeAttribute("src");$("readerImage").alt=""}
 $("readerCaption").textContent=page.caption;$("readerCredit").textContent=page.credit||item.credit;$("readerCount").textContent=(readerPage+1)+" / "+item.pages.length;
 $("readerPrev").disabled=readerPage===0;$("readerNext").disabled=readerPage===item.pages.length-1;
 $("readerViewport").scrollTop=0;$("readerViewport").scrollLeft=0;
}
function openReader(i,page=0){if(!portfolioSeries[i])return;readerSeries=i;readerPage=Math.max(0,Math.min(portfolioSeries[i].pages.length-1,Number(page)||0));setReaderZoom(false);renderReader();openDialog($("portfolioReader"));}
function turnReader(delta){const n=readerPage+delta;if(n<0||n>=portfolioSeries[readerSeries].pages.length)return;readerPage=n;renderReader();}
$("readerPrev").onclick=()=>turnReader(-1);$("readerNext").onclick=()=>turnReader(1);
$("readerFit").onclick=()=>setReaderZoom(false);$("readerZoom").onclick=()=>setReaderZoom(true);
$("portfolioReader").addEventListener("keydown",e=>{if(readerZoomed&&e.target===$("readerViewport"))return;if(e.key==="ArrowLeft"){e.preventDefault();turnReader(-1)}else if(e.key==="ArrowRight"){e.preventDefault();turnReader(1)}});
let swipeStart=null;
$("readerViewport").addEventListener("touchstart",e=>{swipeStart=!readerZoomed&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
$("readerViewport").addEventListener("touchend",e=>{if(!swipeStart||readerZoomed)return;const t=e.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)turnReader(dx<0?1:-1)},{passive:true});
document.addEventListener("click",e=>{const target=e.target.closest("button,a");if(!target)return;const d=target.dataset;if(d.scrollRow){e.preventDefault();scrollShelf(d.scrollRow,Number(d.scrollDir))}else if(d.bookDetail!==undefined){e.preventDefault();openShelf(Number(d.bookDetail))}else if(d.gallery!==undefined){e.preventDefault();const parent=target.closest("dialog");if(parent)parent.close();openReader(Number(d.gallery),d.page)}else if(d.feature){e.preventDefault();if(d.fromFaq!==undefined)$("faqDialog").close();if(target.closest("#bookshelfDialog"))$("bookshelfDialog").close();openFeature(d.feature,d.bookIndex!==undefined?Number(d.bookIndex):d.bookCurrent!==undefined?bookIndex:undefined)}else if(d.open){e.preventDefault();if(d.open==="bio")openDialog($("bioDialog"));else if(d.open==="rights")openDialog($("rightsDialog"));else if(d.open==="privacy")openDialog($("privacyDialog"));else if(d.open==="honours"){const parent=target.closest("dialog");if(parent)parent.close();openDialog($("awardsDialog"))}else if(d.open==="awardvideo"){const parent=target.closest("dialog");if(parent)parent.close();openAwardVideo()}else if(d.open==="instagram")openDialog($("instagramDialog"));else{const parent=target.closest("dialog");if(parent)parent.close();syncCollectables();openDialog($("archiveDialog"))}}else if(d.close!==undefined){target.closest("dialog").close()}else if(d.art!==undefined)openArt(+d.art);;if(target.closest("#nav")){$("nav").classList.remove("open");$("menu").setAttribute("aria-expanded","false")}});
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d&&!["featureDialog","canvasStudio","workshopSessions","archiveDialog"].includes(d.id))d.close()}));
document.addEventListener("contextmenu",e=>{if(e.target.closest("img[data-artwork], .comic-preview img, #readerImage"))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(e.target.closest("img[data-artwork], .comic-preview img, #readerImage"))e.preventDefault()});
$("collectableEnquire").onclick=()=>{if(setCollectable(artIndex,true))openFeature("collectable")};
function renderEditorialHome(){
 $("artGalleryTrack").innerHTML=[0,3,4].map(i=>{const item=art[i];return '<button class="editorial-art-card" type="button" data-art="'+i+'" aria-label="View '+escapeHTML(item.title)+'"><img loading="lazy" data-artwork draggable="false" src="'+previewImage(item.image)+'" alt="'+escapeHTML(item.alt)+'"><span>'+escapeHTML(item.title)+'</span></button>'}).join("");
}
syncCollectables();renderBooks();renderCompactBooks();renderEditorialHome();renderPortfolio();renderIllustrationProjects();renderRecognition();initShelves();loadCatalogue();
