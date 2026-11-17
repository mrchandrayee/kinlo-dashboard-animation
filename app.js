(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const app=$("#app");let current="dashboard",month=9,calYear=2026;
function toast(s){let t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),1600)}
function setTheme(mode,from){
 const d=document.documentElement,apply=()=>{d.dataset.theme=mode;document.body.classList.toggle("dark",mode==="dark");$("#themeBtn").textContent=mode==="dark"?"☀":"☾"};
 const vt=document.startViewTransition;
 if(!vt||matchMedia("(prefers-reduced-motion: reduce)").matches){apply();return}
 const r=from?.getBoundingClientRect(),x=r?r.left+r.width/2:innerWidth-40,y=r?r.top+r.height/2:40,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 vt.call(document,apply).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:450,easing:"ease-in",pseudoElement:"::view-transition-new(root)"}));
}
function go(page,from){
 if(!$("#"+page)){toast(page[0].toUpperCase()+page.slice(1)+" · preview");return}
 const change=()=>{$$(".view").forEach(v=>v.classList.toggle("hidden",v.id!==page));current=page;$("#crumb").textContent=page==="dashboard"?"Office　›　Dashboard":page==="calendar"?"Office　›　Calendar　›　Month":"Money　›　Finance　›　"+(page==="cards"?"Cards":"Cash flow");$$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.page===page||(page==="cards"&&n.dataset.page==="finance")||(page==="finance"&&n.dataset.page==="finance")));};
 const vt=document.startViewTransition;if(vt&&!matchMedia("(prefers-reduced-motion: reduce)").matches)vt.call(document,change);else change();
}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page,b)));
$("#collapse").onclick=()=>app.classList.toggle("collapsed");
$("#themeBtn").onclick=e=>setTheme(document.body.classList.contains("dark")?"light":"dark",e.currentTarget);
$("#calendarTool").onclick=()=>go("calendar");
$("#notify").onclick=()=>modal("Notifications",`<p><b>3 unread updates</b></p><p>New invoice paid · £1,240</p><p>Licence renewal due 12 November.</p><p>Payroll approval is waiting.</p>`);
function chart(id,variant="takings"){
 const svg=$(id);if(!svg)return;
 if(variant==="takings"){
 let bars="",line="",months=["Nov","Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"];
 for(let i=0;i<12;i++){let x=22+i*43,h=48+Math.sin(i*.75)*18+i*4, h2=h*.23,h3=h*.15;bars+=`<rect x="${x}" y="${180-h}" width="12" height="${h}" rx="2" fill="#087f91"/><rect x="${x}" y="${180-h-h2}" width="12" height="${h2}" rx="2" fill="#e69b7e"/><rect x="${x}" y="${180-h-h2-h3}" width="12" height="${h3}" rx="2" fill="#e3c978"/>`;let y=52+Math.sin(i*.7)*12+i*1.4;line+=(i?"L":"M")+`${x+6} ${y} `;}
 svg.innerHTML=`<g stroke="#e9efed" stroke-dasharray="2 5">${[30,65,100,135,170].map(y=>`<path d="M0 ${y}H550"/>`).join("")}</g>${bars}<path d="${line}" fill="none" stroke="#394d4f" stroke-width="1.8" stroke-dasharray="3 4"/>`;
 }else{
 let path="",area="";for(let i=0;i<=50;i++){let x=25+i*16,y=120-Math.sin(i*.23)*18-Math.cos(i*.11)*18-i*.35;path+=(i?"L":"M")+`${x} ${y} `;area+=(i?"L":"M")+`${x} ${y} `;}
 svg.innerHTML=`<g stroke="#d4e6e3" stroke-dasharray="3 5">${[40,90,140,190,240].map(y=>`<path d="M20 ${y}H840"/>`).join("")}</g><path d="${area} L825 270 L25 270Z" fill="#75b9b2" opacity=".16"/><path d="${path}" fill="none" stroke="#347f85" stroke-width="2.3"/><path d="M25 40 Q190 170 350 130 T650 180 T825 95" fill="none" stroke="#9cb9b5" stroke-dasharray="3 5" stroke-width="2"/>`;
 }
}
function modal(title,body){$("#modalContent").innerHTML=`<h2>${title}</h2>${body}`;$("#modal").classList.add("open")}
function close(){ $("#modal").classList.remove("open") }
$("#closeModal").onclick=close;$("#modal").onclick=e=>{if(e.target.id==="modal")close()};
$("#moveMoney").onclick=$("#moveMoney2").onclick=$("#moveMoney3").onclick=()=>modal("Move money",`<p>Move money between your Halcyon accounts.</p><label>From</label><select><option>Operating · £84,216.43</option><option>Reserve · £41,500</option></select><label>To</label><select><option>Reserve · £41,500</option><option>Operating · £84,216.43</option></select><label>Amount (£)</label><input id="amount" type="number" placeholder="e.g. 2500"><button class="primary" id="transfer">REVIEW TRANSFER</button>`);
$("#newInvoice").onclick=()=>modal("New invoice",`<label>Customer</label><input placeholder="Customer or company"><label>Amount (£)</label><input type="number" placeholder="0.00"><label>Due date</label><input type="date"><button class="primary" id="saveInvoice">CREATE INVOICE</button>`);
$("#newBtn").onclick=()=>modal("Create new",`<p>What would you like to create?</p><button class="primary" id="newInvoiceAction">＋ Invoice</button> <button class="outline" id="eventAction">＋ Calendar event</button>`);
$("#newEvent").onclick=$("#agendaAdd").onclick=()=>modal("New calendar event",`<label>Event title</label><input id="eventTitle" placeholder="e.g. Team meeting"><label>Date</label><input type="date" value="2026-10-26"><label>Time</label><input type="time" value="10:00"><button class="primary" id="saveEvent">SAVE EVENT</button>`);
$("#search").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.value.trim())toast("Search: "+e.target.value)});
document.addEventListener("click",e=>{
 if(e.target.id==="transfer"){let a=+$("#amount").value;if(!a){toast("Enter an amount");return}close();toast("Transfer review created · demo")}
 if(e.target.id==="saveInvoice"){close();toast("Invoice created · demo")}
 if(e.target.id==="newInvoiceAction"){close();$("#newInvoice").click()}
 if(e.target.id==="eventAction"){close();$("#newEvent").click()}
 if(e.target.id==="saveEvent"){let name=$("#eventTitle").value.trim();if(!name){toast("Add an event title");return}close();toast(name+" added to calendar · demo")}
});
$$(".ranges button").forEach(b=>b.onclick=()=>{let parent=b.parentElement;parent.querySelectorAll("button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");toast("Chart range: "+b.textContent)});
$("#flowChart").addEventListener("click",()=>toast("Finance chart selected"));
$$(".freeze").forEach(b=>b.onclick=()=>{let frozen=b.dataset.frozen==="yes";b.dataset.frozen=frozen?"no":"yes";b.textContent=frozen?"❄ Freeze":"✓ Frozen";toast(frozen?"Card unfrozen":"Card frozen · demo")});
$$(".limit").forEach(b=>b.onclick=()=>modal("Change card limit",`<p>Set a rolling 7-day spending limit.</p><label>New limit (£)</label><input type="number" placeholder="2500"><button class="primary" id="saveLimit">SAVE LIMIT</button>`));
$("#saveLimit")?.addEventListener("click",()=>{close();toast("Card limit updated · demo")});
let calEvents={14:["VAT return"],20:["Board meet"],23:["Heron Seas"],24:["St Werburgh"]};
function renderCalendar(){
 const grid=$("#calendarGrid");let first=new Date(calYear,month,1).getDay(),days=new Date(calYear,month+1,0).getDate(),prev=new Date(calYear,month,0).getDate(),names=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let h=names.map(n=>`<div class="day-name">${n}</div>`).join("");
 for(let i=0;i<42;i++){let num=i-first+1,muted=num<1||num>days,day=muted?(num<1?prev+num:num-days):num,events=calEvents[day]||[];h+=`<div class="day ${muted?"muted":""} ${!muted&&day===26&&month===9?"today":""}" data-day="${day}" data-muted="${muted}">${day}${events.map(()=>`<i class="event-mark"></i>`).join("")}</div>`}
 grid.innerHTML=h;$("#calendarGrid").querySelectorAll(".day").forEach(el=>el.onclick=()=>{if(el.dataset.muted==="true")return;modal("Calendar · "+el.dataset.day+" "+new Date(calYear,month,1).toLocaleString("en",{month:"long"}),`<p>Events scheduled: ${(calEvents[+el.dataset.day]||[]).join(", ")||"No events yet"}.</p><button class="primary" id="addDayEvent">＋ Add event</button>`);});
}
$("#prevMonth").onclick=()=>{month--;if(month<0){month=11;calYear--}$("#calendarGrid").closest(".panel").querySelector(".panelhead b").textContent=new Date(calYear,month,1).toLocaleString("en",{month:"long",year:"numeric"});renderCalendar()};
$("#nextMonth").onclick=()=>{month++;if(month>11){month=0;calYear++}$("#calendarGrid").closest(".panel").querySelector(".panelhead b").textContent=new Date(calYear,month,1).toLocaleString("en",{month:"long",year:"numeric"});renderCalendar()};
$("#todayBtn").onclick=()=>{month=9;calYear=2026;$("#calendarGrid").closest(".panel").querySelector(".panelhead b").textContent="October 2026";renderCalendar()};
document.addEventListener("click",e=>{if(e.target.id==="addDayEvent"){close();$("#newEvent").click()}});
chart("#takingsChart");chart("#flowChart","flow");renderCalendar();
})();