const KEY="bolga-manager-save-v1";
const initial={
 club:"Bolga United",season:1,week:2,played:1,w:1,d:0,l:0,gf:2,ga:1,points:3,budget:0,wages:42000,
 formation:"4-3-3",mentality:"Balanced",style:"Possession",press:"Medium",line:"Standard",
 players:[
 ["Daniel Abubakar","GK",75,88],["Samuel Atanga","RB",70,82],["Isaac Badu","CB",83,91],["Joseph Asare","CB",74,86],["Ibrahim Fuseini","LB",69,80],
 ["Michael Sarpong","CM",85,90],["Emmanuel Ayariga","CAM",78,85],["Francis Nartey","CM",71,62],["Yaw Asante","RW",82,88],["Kwame Boateng","ST",86,92],["Nana Yeboah","LW",72,78],
 ["Peter Adongo","CM",74,94],["David Owusu","CM",73,83],["Kofi Mensah","GK",66,95],["Kojo Anane","CB",68,91],["Rashid Issah","LW",70,89]
 ].map((p,i)=>({id:i+1,name:p[0],pos:p[1],ovr:p[2],fit:p[3],morale:75,age:i===9?24:20+i%9,starter:i<11})),
 fixtures:[{op:"Kumasi Warriors",result:"2–1",status:"FT",gf:2,ga:1},{op:"Accra Athletic",result:"—",status:"Next",gf:null,ga:null},{op:"Tamale Stars",result:"—",status:"Upcoming",gf:null,ga:null},{op:"Cape Coast FC",result:"—",status:"Upcoming",gf:null,ga:null}],
 log:["Season 1 opened. Board expectation: finish in the top half.","Matchday 1: defeated Kumasi Warriors 2–1."]
};
let state=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||structuredClone(initial)}catch{return structuredClone(initial)}}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function toast(t){let el=document.querySelector("#toast");el.textContent=t;el.style.display="block";setTimeout(()=>el.style.display="none",2100)}
function avg(arr){return Math.round(arr.reduce((a,b)=>a+b,0)/Math.max(1,arr.length))}
function starters(){return state.players.filter(p=>p.starter)}
function render(){
 const tab=document.querySelector(".tabs button.active")?.dataset.tab||"home";
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 const pages={home:home,squad:squad,tactics:tactics,fixtures:fixtures,club:club,match:matchCenter};document.querySelector("#app").innerHTML=pages[tab]();
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderTab(b.dataset.tab)});
 document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>action(b.dataset.action,b.dataset.id));
}
function renderTab(t){document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x.dataset.tab===t));document.querySelector("#app").innerHTML=({home,squad,tactics,fixtures,club,match:matchCenter})[t]();bind()}
function bind(){document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>renderTab(b.dataset.tab));document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>action(b.dataset.action,b.dataset.id))}
function shellStats(){return `<div class="topline"><div class="metric"><span>LEAGUE POINTS</span><strong>${state.points}</strong></div><div class="metric"><span>RECORD</span><strong>${state.w}-${state.d}-${state.l}</strong></div><div class="metric"><span>TRANSFER BUDGET</span><strong>GH₵${state.budget.toFixed(1)}m</strong></div><div class="metric"><span>SQUAD AVG.</span><strong>${avg(starters().map(p=>p.ovr))}</strong></div></div>`}
function home(){return shellStats()+`<section class="panel hero"><div class="tag">SEASON ${state.season} · WEEK ${state.week}</div><h2>Build a club. Make history.</h2><p>Your next fixture is against Accra Athletic. Review your squad, set your tactics and prepare the team for matchday.</p><div class="hero-actions"><button class="primary" data-action="match">▶ Play next match</button><button data-tab="tactics">Set tactics</button></div></section><div class="grid"><section><div class="sectionhead"><h2>Next fixture</h2><span class="tag">LEAGUE</span></div><div class="panel"><div class="fixture"><div><div class="team">BOLGA UNITED</div><div class="small">Home · Bolga Sports Stadium</div></div><div class="score">VS</div><div style="text-align:right"><div class="team">ACCRA ATHLETIC</div><div class="small">Matchday 2</div></div></div><div class="listrow"><span class="muted">Last result</span><b class="green">Bolga United 2–1 Kumasi Warriors</b></div></div><div class="sectionhead"><h2>Club news</h2></div><div class="panel">${state.log.slice(-3).reverse().map(x=>`<div class="listrow"><span>${x}</span></div>`).join("")}</div></section><section><div class="sectionhead"><h2>Team condition</h2></div><div class="panel"><h3>Squad fitness</h3><div class="score">${avg(state.players.map(p=>p.fit))}%</div><div class="bar"><i style="width:${avg(state.players.map(p=>p.fit))}%"></i></div><p class="small">Average player fitness across the squad.</p><div class="listrow"><span class="muted">Team morale</span><b>${avg(state.players.map(p=>p.morale))}/100</b></div><div class="listrow"><span class="muted">Weekly wages</span><b>GH₵${state.wages.toLocaleString()}</b></div></div></section></div>`}
function squad(){return shellStats()+`<div class="sectionhead"><h2>First-team squad</h2><span class="tag">${state.players.length} PLAYERS</span></div><div class="panel"><table><thead><tr><th>PLAYER</th><th>POS</th><th>OVR</th><th>FIT</th><th>STATUS</th></tr></thead><tbody>${state.players.map(p=>`<tr><td><b>${p.name}</b><div class="small">${p.age} years · Morale ${p.morale}</div></td><td>${p.pos}</td><td class="rating">${p.ovr}</td><td>${p.fit}%</td><td>${p.starter?'<span class="green">Starter</span>':'Bench'}</td></tr>`).join("")}</tbody></table><p class="small">Tap a player below to rotate them into the starting XI. Keep 11 starters.</p><div class="actions">${state.players.filter(p=>!p.starter).map(p=>`<button data-action="promote" data-id="${p.id}">↑ ${p.name}</button>`).join("")}</div></div>`}
function tactics(){let positions=state.formation==="4-2-3-1"?[[50,91],[15,70],[38,76],[62,76],[85,70],[37,55],[63,55],[15,35],[50,30],[85,35],[50,10]]:[[50,91],[15,70],[38,76],[62,76],[85,70],[25,48],[50,57],[75,48],[15,20],[50,12],[85,20]];let XI=starters().slice(0,11);return shellStats()+`<div class="sectionhead"><h2>Match tactics</h2><span class="tag">TACTICAL BOARD</span></div><div class="grid"><section class="panel"><h3>${state.formation} · ${state.mentality}</h3><div class="pitch">${XI.map((p,i)=>`<div class="playerdot" style="left:${positions[i][0]}%;top:${positions[i][1]}%"><b>${p.ovr}</b><em>${p.name.split(" ").slice(-1)[0]}</em></div>`).join("")}</div></section><section class="panel"><h3>Team instructions</h3><label class="small">Formation</label><select id="formation"><option ${state.formation==="4-3-3"?"selected":""}>4-3-3</option><option ${state.formation==="4-2-3-1"?"selected":""}>4-2-3-1</option></select><label class="small">Mentality</label><select id="mentality"><option>Balanced</option><option>Attacking</option><option>Positive</option><option>Defensive</option><option>Very Defensive</option></select><label class="small">Playing style</label><select id="style"><option>Possession</option><option>Counter Attack</option><option>Direct</option><option>Wing Play</option></select><label class="small">Pressing</label><select id="press"><option>Low</option><option>Medium</option><option>High</option></select><label class="small">Defensive line</label><select id="line"><option>Deep</option><option>Standard</option><option>High</option></select><p><button class="primary" id="saveTactics">Save tactics</button></p></section></div>`}
function matchCenter(){
 const m=state.liveMatch;
 if(!m)return shellStats()+`<section class="panel"><h2>Match centre</h2><p class="muted">No match is currently in progress.</p><button class="primary" data-action="match">Start next match</button></section>`;
 const events=m.events.slice().reverse().map(e=>`<div class="listrow"><span><b>${e.minute}'</b> · ${e.text}</span></div>`).join("");
 const subsOut=starters().filter(p=>p.pos!=="GK").map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
 const subsIn=state.players.filter(p=>!p.starter&&p.pos!=="GK").map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
 return `<div class="sectionhead"><h2>Live match centre</h2><span class="tag">${m.status==="FT"?"FULL TIME":m.minute<45?"FIRST HALF":m.minute===45?"HALF TIME":"SECOND HALF"}</span></div>
 <section class="panel hero"><div class="small">GHANA PREMIER LEAGUE · MATCHDAY ${state.played+1}</div><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:18px 0"><div style="text-align:center;flex:1"><div class="crest" style="margin:auto">BU</div><b>BOLGA UNITED</b></div><div style="text-align:center"><div style="font-size:38px;font-weight:900">${m.homeScore} – ${m.awayScore}</div><div class="tag">${m.status==="FT"?"90'":m.minute+"'"}</div></div><div style="text-align:center;flex:1"><div class="crest" style="margin:auto;background:linear-gradient(145deg,#8bb9f4,#315c9b)">AA</div><b>ACCRA ATHLETIC</b></div></div>
 <div class="bar"><i style="width:${Math.min(100,m.minute/90*100)}%"></i></div><p class="small">Match clock · ${m.minute} / 90 minutes</p>
 ${m.status==="FT"?`<h3>Full-time result</h3><p>${m.homeScore>m.awayScore?"A big three points for Bolga United!":m.homeScore===m.awayScore?"The points are shared.":"A tough afternoon for Bolga United."}</p><button class="primary" data-action="finishMatch">Return to overview</button>`:`<div class="actions"><button class="primary" data-action="advance">▶ Advance 5 minutes</button></div>`}</section>
 <div class="grid"><section class="panel"><h3>Match commentary</h3><div style="max-height:330px;overflow:auto">${events||'<p class="muted">The referee blows the whistle. The match is underway.</p>'}</div></section><section class="panel"><h3>Manager decisions</h3><label class="small">Change mentality</label><select id="liveMentality"><option>Balanced</option><option>Attacking</option><option>Positive</option><option>Defensive</option><option>Very Defensive</option></select><p><button data-action="applyLiveTactic">Apply mentality</button></p><h3 style="margin-top:18px">Make a substitution</h3><label class="small">Take off</label><select id="subOut">${subsOut}</select><label class="small">Bring on</label><select id="subIn">${subsIn}</select><p><button data-action="substitute">Confirm substitution</button></p><p class="small">Maximum five substitutions per match.</p></section></div>`;
}
function fixtures(){return shellStats()+`<div class="sectionhead"><h2>League fixtures</h2><span class="tag">SEASON ${state.season}</span></div><div class="panel">${state.fixtures.map((f,i)=>`<div class="fixture"><div><b>Matchday ${i+1}</b><div class="small">Bolga United vs ${f.op}</div></div><div style="text-align:right"><b>${f.result}</b><div class="small">${f.status}</div></div></div>`).join("")}</div>`}
function club(){return shellStats()+`<div class="sectionhead"><h2>Club finances & board</h2></div><div class="grid"><section class="panel"><h3>Financial overview</h3><div class="listrow"><span class="muted">Transfer budget</span><b>GH₵${state.budget.toFixed(1)}m</b></div><div class="listrow"><span class="muted">Weekly wages</span><b>GH₵${state.wages.toLocaleString()}</b></div><div class="listrow"><span class="muted">Stadium</span><b>Bolga Sports Stadium</b></div><div class="listrow"><span class="muted">Reputation</span><b>Local contender</b></div></section><section class="panel"><h3>Board objectives</h3><div class="listrow"><span>Finish in the top half</span><span class="green">In progress</span></div><div class="listrow"><span>Develop young players</span><span class="green">In progress</span></div><div class="listrow"><span>Maintain finances</span><span class="green">On track</span></div><button data-action="reset">Reset career save</button></section></div>`}
function action(a,id){if(a==="promote"){let p=state.players.find(x=>x.id==id),old=state.players.find(x=>x.starter&&x.pos===p.pos);if(!old)old=state.players.find(x=>x.starter&&x.pos!=="GK");p.starter=true;if(old)old.starter=false;toast(`${p.name} promoted to the XI`);save();renderTab("squad")}if(a==="match")startMatch();if(a==="reset"&&confirm("Reset your Bolga United career? This cannot be undone.")){state=structuredClone(initial);save();renderTab("home");toast("Career reset")}}
function startMatch(){
 if(state.liveMatch){renderTab("match");return}
 state.liveMatch={minute:0,homeScore:0,awayScore:0,status:"LIVE",events:[{minute:0,text:"Kick-off! Bolga United get the match underway at Bolga Sports Stadium."}],subs:0};
 save();renderTab("match");
}
function stepMatch(){
 const m=state.liveMatch;if(!m||m.status==="FT")return;
 const from=m.minute,to=Math.min(90,from+5),team=avg(starters().map(p=>p.ovr));
 for(let minute=from+1;minute<=to;minute++){
  const pressure=state.mentality==="Attacking"?0.035:state.mentality==="Positive"?0.018:state.mentality==="Defensive"?-0.018:0;
  if(Math.random()<0.105+Math.max(-0.025,Math.min(0.04,(team-75)*0.004))+pressure){
   const pool=starters().filter(p=>["ST","LW","RW","CAM"].includes(p.pos));
   const scorer=pool[Math.floor(Math.random()*Math.max(1,pool.length))]||starters()[0];
   if(Math.random()<(0.25+Math.max(-0.08,Math.min(0.12,(team-75)*0.008)))){m.homeScore++;m.events.push({minute,text:`GOAL! ${scorer.name} finds the net for Bolga United! The home crowd erupts.`})}
   else m.events.push({minute,text:`${scorer.name} gets a sight of goal, but the goalkeeper makes the save.`});
  }else if(Math.random()<0.065){m.awayScore++;m.events.push({minute,text:"GOAL for Accra Athletic. Bolga United are caught out at the back."})}
  else if(Math.random()<0.12){const notes=["Bolga United build patiently through midfield.","A dangerous cross flashes across the Accra Athletic box.","The referee awards a free kick to Bolga United.","Accra Athletic try to break on the counter.","A strong tackle wins possession for Bolga United.","The home supporters urge their team forward."];m.events.push({minute,text:notes[Math.floor(Math.random()*notes.length)]})}
 }
 m.minute=to;
 if(to===45)m.events.push({minute:45,text:`HALF-TIME. Bolga United ${m.homeScore}–${m.awayScore} Accra Athletic. Time for the manager's team talk.`});
 if(to===90){m.status="FT";m.events.push({minute:90,text:`FULL TIME: Bolga United ${m.homeScore}–${m.awayScore} Accra Athletic.`})}
 save();renderTab("match");
}
function finishMatch(){
 const m=state.liveMatch;if(!m||m.status!=="FT")return;
 const gf=m.homeScore,ga=m.awayScore;state.played++;state.week++;state.gf+=gf;state.ga+=ga;
 if(gf>ga){state.w++;state.points+=3;state.log.push(`Matchday ${state.played}: beat Accra Athletic ${gf}–${ga}.`)}
 else if(gf===ga){state.d++;state.points++;state.log.push(`Matchday ${state.played}: drew with Accra Athletic ${gf}–${ga}.`)}
 else{state.l++;state.log.push(`Matchday ${state.played}: lost to Accra Athletic ${gf}–${ga}.`)}
 state.fixtures[1]={op:"Accra Athletic",result:`${gf}–${ga}`,status:"FT",gf,ga};state.fixtures[2]={...state.fixtures[2],status:"Next"};
 state.players.forEach(p=>{p.fit=Math.max(42,p.fit-(p.starter?12:5)+Math.round(Math.random()*4));p.morale=Math.max(45,Math.min(98,p.morale+(gf>ga?5:gf===ga?1:-3)))});
 state.lastMatch={gf,ga,opponent:"Accra Athletic"};state.liveMatch=null;save();renderTab("home");toast("Match result saved to your career");
}
document.addEventListener("change",e=>{if(["formation","mentality","style","press","line"].includes(e.target.id)){state[e.target.id]=e.target.value}});
document.addEventListener("click",e=>{if(e.target.id==="saveTactics"){save();toast("Tactics saved");renderTab("tactics")}});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-action]");if(!b)return;const a=b.dataset.action;
 if(a==="advance")stepMatch();
 if(a==="finishMatch")finishMatch();
 if(a==="applyLiveTactic"){const v=document.querySelector("#liveMentality")?.value;if(v){state.mentality=v;save();toast("Match mentality updated");renderTab("match")}}
 if(a==="substitute"){
  const out=state.players.find(p=>p.id===Number(document.querySelector("#subOut")?.value));
  const inn=state.players.find(p=>p.id===Number(document.querySelector("#subIn")?.value));const m=state.liveMatch;
  if(!out||!inn||!m||m.subs>=5||!out.starter||inn.starter){toast("Choose a valid substitution");return}
  out.starter=false;inn.starter=true;m.subs++;m.events.push({minute:m.minute,text:`SUBSTITUTION (${m.subs}/5): ${inn.name} replaces ${out.name} for Bolga United.`});save();renderTab("match");toast("Substitution made");
 }
});
renderTab("home");
let deferredPrompt;const installBtn=document.querySelector("#installBtn");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});installBtn.onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true}else toast("Use your browser menu and choose Install app")};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
