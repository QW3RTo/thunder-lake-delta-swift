var ne=t=>document.getElementById(t),se=t=>t.toLocaleString("en-US");
function Wo(t,e){
  let n=document.createElement("span");
  n.className="crateSeal",n.innerHTML=`
    <span class="crateHub">
      <svg viewBox="0 0 24 24" class="icon latch">
        <path d="M7 10V7a5 5 0 1 1 10 0v3" stroke-width="2.7"/>
        <path d="M5 9h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2v-9q0-2 2-2Zm7 3a2 2 0 0 0-1 3.73V18h2v-2.27A2 2 0 0 0 12 12Z" fill-rule="evenodd" fill="currentColor" stroke="none"/>
      </svg>
      <svg class="icon basket"><use href="#cartIcon"/></svg>
    </span>
    <span class="crateLabel">
      <span><svg class="icon"><use href="#fameIcon"/></svg>${se(e.fame)}</span>
      <span><svg class="icon"><use href="#pulseIcon"/></svg>${se(e.credits)}</span>
    </span>`,t.querySelector(".jewel").append(n)
}
function ys(t,e){
  let n=ne("crate").children,s=0;
  for(let a of Zn){
    let o=n[a.index],i=Zt(t,a),r=i==="owned";
    let rack=o.querySelector(".trackTrophies");
    if(rack){
      rack.hidden=!r;
      rack.setAttribute("aria-label",`${a.title} trophies`);
      for(let difficulty of["Easy","Normal","Hard"]){
        let trophy=rack.querySelector(`[data-difficulty="${difficulty}"]`);
        if(trophy)trophy.classList.toggle("earned",!!t.trophies?.[a.id]?.[difficulty])
      }
    }
    if(r&&s++,o.dataset.access!==i&&(o.dataset.access=i,!r&&!o.querySelector(".crateSeal")&&Wo(o,a),o.setAttribute("aria-description",r?"Owned":`Requires ${se(a.fame)} fame and ${se(a.credits)} credits. Preview available.`)),a.id!==e)continue;
    ne("practice").hidden=ne("go").hidden=!r;
    let l=ne("buyTrack");
    if(l.hidden=r,l.disabled=i!=="ready",l.dataset.access=i,r)continue;
    let c="";
    i==="locked"&&(c="NEED "+se(a.fame-t.fame)+" MORE FAME"),i==="short"&&(c="NEED "+se(a.credits-t.credits)+" MORE CREDITS");
    let f=se(a.credits)+" CREDITS";
    ne("trackPrice").textContent=(l.disabled?"":"BUY \xB7 ")+f,ne("trackNeed").textContent=c,l.setAttribute("aria-label","Buy "+a.name+" for "+f+(c?". "+c:""))
  }
  ne("crateCount").textContent=s+"/"+Zn.length,ne("crateFame").textContent=se(t.fame),ne("crateCredits").textContent=se(t.credits)
}
var{PI:ye,sin:oe,cos:he}=Math,ze=ye*2,zo={
classic:["#ff221c","#ff5337","#260408","#973327","#ffd6bd","#542018"],
chrome:["#5af5ff","#00a2ff","#092433","#66869d","#fbffff","#9db9ca"],
venom:["#bcff26","#e3ff40","#151911","#63735a","#f7ffe2","#293029"],
lux:["#ffd25c","#ff9221","#3f1707","#b26b27","#ffefac","#d99942"],
plasma:["#fc5bff","#603fff","#200e42","#5528a8","#ffc2ff","#582379"],
nightshift:["#7f8cff","#4d63ff","#090d28","#313b78","#dde2ff","#8e96d1"],
infrared:["#ff4a71","#ff1748","#270510","#71182e","#ffd0da","#d06a82"],
toxic:["#48ffc0","#00d5a1","#082019","#286954","#d5fff1","#75bba5"],
hologram:["#d8b6ff","#8e6cff","#150b26","#50327f","#f2e8ff","#b08bd2"],
titanium:["#b9c8d6","#e8f3f8","#11151a","#59616a","#f7fbff","#94a2ad"],
hellfire:["#ff7200","#ff2600","#260704","#7a2b10","#ffe1bd","#df7840"]
},B0=Object.fromEntries(Object.entries(zo).map(([t,[e,n,s,a,o,i]])=>[t,{id:t,led:e,tint:n,dark:s,mid:a,light:o,face:i}]));

// ============================================================================
// DJ CAREER SYSTEM — 10 Ranks from Bedroom DJ to VOLTAGE Legend
// ============================================================================
var CAREER_RANKS=[
  {
    id:1,key:"bedroom",name:"Bedroom DJ",short:"BEDROOM",
    color:"#9aa7b8",glow:"rgba(154,167,184,0.45)",
    title:"Bedroom Producer",
    flavor:"Two decks, cheap headphones, and a dream.",
    reqs:[],
    rewards:{credits:0,gems:0,title:"Bedroom Producer"},
    perk:{creditPct:0,famePct:0,xpPct:0,label:"Starter Rank"}
  },
  {
    id:2,key:"rookie",name:"Underground Rookie",short:"ROOKIE",
    color:"#4cc9f0",glow:"rgba(76,201,240,0.48)",
    title:"Basement Selector",
    flavor:"Your first late-night sets are making noise.",
    reqs:[
      {stat:"setsCompleted",target:2,label:"Sets Completed"},
      {stat:"fame",target:60,label:"Fame"},
      {stat:"level",target:2,label:"Player Level"}
    ],
    rewards:{credits:150,gems:2,title:"Basement Selector"},
    perk:{creditPct:4,famePct:0,xpPct:5,label:"+4% Credits · +5% XP"}
  },
  {
    id:3,key:"local",name:"Local DJ",short:"LOCAL DJ",
    color:"#00f5a0",glow:"rgba(0,245,160,0.48)",
    title:"Warm-Up Specialist",
    flavor:"Promoters around town have your number on speed dial.",
    reqs:[
      {stat:"tracksCleared",target:4,label:"Tracks Cleared"},
      {stat:"fame",target:250,label:"Fame"},
      {stat:"level",target:3,label:"Player Level"},
      {stat:"normalOrHardClears",target:2,label:"Normal/Hard Sets"}
    ],
    rewards:{credits:300,gems:3,title:"Warm-Up Specialist"},
    perk:{creditPct:8,famePct:5,xpPct:8,label:"+8% Credits · +5% Fame · +8% XP"}
  },
  {
    id:4,key:"resident",name:"Club Resident",short:"RESIDENT",
    color:"#ff595e",glow:"rgba(255,89,94,0.52)",
    title:"Afterhours Resident",
    flavor:"Every Friday night, the booth belongs to you.",
    reqs:[
      {stat:"tracksCleared",target:8,label:"Tracks Cleared"},
      {stat:"fame",target:700,label:"Fame"},
      {stat:"fullCombos",target:1,label:"Full Combos"},
      {stat:"highAccSets",target:4,label:"85%+ Acc Sets"},
      {stat:"totalCreditsEarned",target:1500,label:"Total CR Earned"}
    ],
    rewards:{credits:550,gems:5,title:"Afterhours Resident",cosmetic:{kind:"tap",id:"fire",label:"Fire Burst Tap FX"}},
    perk:{creditPct:12,famePct:10,xpPct:10,label:"+12% Credits · +10% Fame · +10% XP"}
  },
  {
    id:5,key:"rising",name:"Rising Star",short:"RISING STAR",
    color:"#ff9f1c",glow:"rgba(255,159,28,0.54)",
    title:"Peak-Time Breaker",
    flavor:"Your mixes are blowing up across the underground scene.",
    reqs:[
      {stat:"tracksCleared",target:14,label:"Tracks Cleared"},
      {stat:"tier2PlusClears",target:3,label:"Tier 2+ Tracks"},
      {stat:"fame",target:1600,label:"Fame"},
      {stat:"level",target:6,label:"Player Level"},
      {stat:"fullCombos",target:3,label:"Full Combos"}
    ],
    rewards:{credits:900,gems:7,title:"Peak-Time Breaker",cosmetic:{kind:"hand",id:"purple",label:"Purple Glow Hands"}},
    perk:{creditPct:16,famePct:15,xpPct:14,label:"+16% Credits · +15% Fame · +14% XP"}
  },
  {
    id:6,key:"pro",name:"Professional DJ",short:"PRO DJ",
    color:"#c77dff",glow:"rgba(199,125,255,0.54)",
    title:"Touring Pro",
    flavor:"Packed clubs, rider lists, and zero missed transitions.",
    reqs:[
      {stat:"tracksCleared",target:20,label:"Tracks Cleared"},
      {stat:"hardClears",target:4,label:"Hard Sets"},
      {stat:"fame",target:3200,label:"Fame"},
      {stat:"level",target:8,label:"Player Level"},
      {stat:"totalCreditsEarned",target:8000,label:"Total CR Earned"}
    ],
    rewards:{credits:1400,gems:10,title:"Touring Pro",booster:{id:"double_cr",count:1,label:"1× 2× Credits Pass"}},
    perk:{creditPct:20,famePct:20,xpPct:18,label:"+20% Credits · +20% Fame · +18% XP"}
  },
  {
    id:7,key:"headliner",name:"Festival Headliner",short:"HEADLINER",
    color:"#ff4dc4",glow:"rgba(255,77,196,0.56)",
    title:"Mainstage Commander",
    flavor:"Fifty thousand hands in the air on your drop.",
    reqs:[
      {stat:"tracksCleared",target:28,label:"Tracks Cleared"},
      {stat:"tier3PlusClears",target:5,label:"Tier 3+ Tracks"},
      {stat:"fullCombos",target:6,label:"Full Combos"},
      {stat:"fame",target:5800,label:"Fame"},
      {stat:"level",target:11,label:"Player Level"}
    ],
    rewards:{credits:2200,gems:14,title:"Mainstage Commander",booster:{id:"double_cr",count:2,label:"2× 2× Credits Pass"}},
    perk:{creditPct:25,famePct:25,xpPct:22,label:"+25% Credits · +25% Fame · +22% XP"}
  },
  {
    id:8,key:"superstar",name:"International Superstar",short:"SUPERSTAR",
    color:"#00e5ff",glow:"rgba(0,229,255,0.58)",
    title:"World Tour Icon",
    flavor:"Private jets between Berlin, Tokyo, and Ibiza.",
    reqs:[
      {stat:"tracksCleared",target:35,label:"Tracks Cleared"},
      {stat:"hardClears",target:12,label:"Hard Sets"},
      {stat:"highAccSets",target:25,label:"85%+ Acc Sets"},
      {stat:"fame",target:9500,label:"Fame"},
      {stat:"totalCreditsEarned",target:25000,label:"Total CR Earned"}
    ],
    rewards:{credits:3500,gems:20,title:"World Tour Icon",booster:{id:"lucky_tip",count:2,label:"2× Lucky Tip Jar"}},
    perk:{creditPct:30,famePct:30,xpPct:25,label:"+30% Credits · +30% Fame · +25% XP"}
  },
  {
    id:9,key:"icon",name:"Global Icon",short:"GLOBAL ICON",
    color:"#ffd166",glow:"rgba(255,209,102,0.62)",
    title:"Hall of Fame DJ",
    flavor:"A generation of DJs learned the craft watching your sets.",
    reqs:[
      {stat:"tracksCleared",target:42,label:"Tracks Cleared"},
      {stat:"tier4Clears",target:3,label:"Tier 4 Tracks"},
      {stat:"fullCombos",target:12,label:"Full Combos"},
      {stat:"fame",target:14500,label:"Fame"},
      {stat:"level",target:15,label:"Player Level"}
    ],
    rewards:{credits:5500,gems:30,title:"Hall of Fame DJ",cosmetic:{kind:"hand",id:"gold",label:"Gold Chrome Hands"}},
    perk:{creditPct:36,famePct:35,xpPct:30,label:"+36% Credits · +35% Fame · +30% XP"}
  },
  {
    id:10,key:"legend",name:"VOLTAGE Legend",short:"LEGEND",
    color:"#ffe66d",glow:"rgba(255,230,109,0.75)",
    title:"VOLTAGE LEGEND",
    flavor:"Immortalized in neon, bass, and underground history.",
    reqs:[
      {stat:"tracksCleared",target:48,label:"Tracks Cleared"},
      {stat:"tier4Clears",target:6,label:"All 6 Tier 4 Tracks"},
      {stat:"hardClears",target:25,label:"Hard Sets"},
      {stat:"fullCombos",target:20,label:"Full Combos"},
      {stat:"fame",target:22000,label:"Fame"},
      {stat:"totalCreditsEarned",target:65000,label:"Total CR Earned"}
    ],
    rewards:{credits:10000,gems:50,title:"VOLTAGE LEGEND",cosmetic:{kind:"tap",id:"rainbow",label:"Rainbow Neon Tap FX"}},
    perk:{creditPct:45,famePct:45,xpPct:35,label:"+45% Credits · +45% Fame · +35% XP"}
  }
];

function careerTrackTier(trackId){
  let tr=Mt.find(m=>m.id===trackId);
  return tr?.tier||1;
}

function careerClearedTrackIds(profile){
  let ids=new Set();
  if(profile?.trophies&&typeof profile.trophies==="object"){
    for(let[id,tr]of Object.entries(profile.trophies)){
      if(tr&&(tr.Easy||tr.Normal||tr.Hard))ids.add(id);
    }
  }
  if(Array.isArray(profile?.runs)){
    for(let r of profile.runs)if(r?.mode)ids.add(r.mode);
  }
  return ids;
}

function careerStats(profile){
  let c=profile?.career||{};
  let clearedIds=careerClearedTrackIds(profile);
  let tier2Plus=0,tier3Plus=0,tier4=0;
  for(let id of clearedIds){
    let t=careerTrackTier(id);
    if(t>=2)tier2Plus++;
    if(t>=3)tier3Plus++;
    if(t>=4)tier4++;
  }
  return{
    setsCompleted:ue(c.setsCompleted),
    normalOrHardClears:ue(c.normalOrHardClears),
    hardClears:ue(c.hardClears),
    highAccSets:ue(c.highAccSets),
    totalCreditsEarned:ue(c.totalCreditsEarned),
    fullCombos:ue(profile?.challenges?.fullCombos),
    perfectHits:ue(profile?.challenges?.perfectHits),
    fame:ue(profile?.fame),
    level:profile?.level??xpState(ue(profile?.xp)).level,
    tracksCleared:clearedIds.size,
    tier2PlusClears:tier2Plus,
    tier3PlusClears:tier3Plus,
    tier4Clears:tier4
  };
}

function careerRankProgress(profile,rankId){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  let st=careerStats(profile);
  if(!rk.reqs.length)return{rank:rk,met:true,overallPct:100,items:[]};
  let items=rk.reqs.map(r=>{
    let cur=st[r.stat]||0;
    let met=cur>=r.target;
    let pct=Math.min(100,Math.round((cur/Math.max(1,r.target))*100));
    return{stat:r.stat,label:r.label,cur,target:r.target,pct,met};
  });
  let overallPct=Math.round(items.reduce((acc,it)=>acc+it.pct,0)/items.length);
  let met=items.every(it=>it.met);
  return{rank:rk,met,overallPct,items};
}

function careerComputeEarnedRank(profile){
  let earned=1;
  for(let i=2;i<=CAREER_RANKS.length;i++){
    if(careerRankProgress(profile,i).met)earned=i;
    else break;
  }
  return earned;
}

function careerPerk(rankId){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  return rk.perk;
}

function careerMigrate(profile,raw){
  let hasSaved=raw&&typeof raw==="object"&&!Array.isArray(raw)&&Number.isFinite(Number(raw.rank));
  let trophyTotal=0,nhCount=0,hardCount=0;
  if(profile?.trophies){
    for(let tr of Object.values(profile.trophies)){
      if(!tr)continue;
      if(tr.Easy)trophyTotal++;
      if(tr.Normal){trophyTotal++;nhCount++;}
      if(tr.Hard){trophyTotal++;nhCount++;hardCount++;}
    }
  }
  let runs=Array.isArray(profile?.runs)?profile.runs:[];
  let highAccFromRuns=runs.filter(r=>Number(r.precision)>=0.85).length;
  // Estimate historical credits spent for old saves
  let spentEst=0;
  if(Array.isArray(profile?.owned)){
    for(let id of profile.owned){
      let item=Rn.find(x=>x.id===id);
      if(item?.credits)spentEst+=item.credits;
    }
  }
  if(profile?.booth){
    for(let part of boothParts){
      let lv=boothLevel(profile.booth,part.id);
      for(let i=0;i<lv;i++)spentEst+=(part.costs[i]||0);
    }
  }
  let estCreditsEarned=Math.max(ue(profile?.credits)+spentEst,ue(profile?.fame)*2);
  let state={
    rank:hasSaved?Math.max(1,Math.min(CAREER_RANKS.length,Math.floor(Number(raw.rank)))):1,
    setsCompleted:hasSaved?ue(raw.setsCompleted):Math.max(runs.length,trophyTotal),
    normalOrHardClears:hasSaved?ue(raw.normalOrHardClears):nhCount,
    hardClears:hasSaved?ue(raw.hardClears):hardCount,
    highAccSets:hasSaved?ue(raw.highAccSets):highAccFromRuns,
    totalCreditsEarned:hasSaved?Math.max(ue(raw.totalCreditsEarned),ue(profile?.credits)):estCreditsEarned,
    unlockedTitles:Array.isArray(raw?.unlockedTitles)?raw.unlockedTitles.filter(x=>typeof x==="string"):["Bedroom Producer"],
    activeTitle:typeof raw?.activeTitle==="string"&&raw.activeTitle?raw.activeTitle:"Bedroom Producer"
  };
  // Retroactively grant earned ranks on migration or if stats already qualify
  let tmp={...profile,level:profile?.level??xpState(ue(profile?.xp)).level,career:state};
  let earned=careerComputeEarnedRank(tmp);
  if(earned>state.rank){
    state.rank=earned;
    for(let i=1;i<=earned;i++){
      let title=CAREER_RANKS[i-1].rewards.title;
      if(title&&!state.unlockedTitles.includes(title))state.unlockedTitles.push(title);
    }
    state.activeTitle=CAREER_RANKS[earned-1].rewards.title||state.activeTitle;
  }
  if(!state.unlockedTitles.includes("Bedroom Producer"))state.unlockedTitles.unshift("Bedroom Producer");
  return state;
}

function careerDeltaSummary(beforeSt,afterSt,nextRank){
  if(!nextRank)return"MAX RANK ACHIEVED · VOLTAGE LEGEND";
  let parts=[];
  const shortLabels={
    setsCompleted:"SET",
    normalOrHardClears:"NORM/HARD",
    hardClears:"HARD SET",
    highAccSets:"85%+ ACC",
    totalCreditsEarned:"CR",
    fullCombos:"FC",
    fame:"FAME",
    level:"LVL",
    tracksCleared:"TRACK",
    tier2PlusClears:"T2+ TRACK",
    tier3PlusClears:"T3+ TRACK",
    tier4Clears:"T4 TRACK"
  };
  for(let req of nextRank.reqs){
    let diff=(afterSt[req.stat]||0)-(beforeSt[req.stat]||0);
    if(diff>0){
      parts.push("+"+se(diff)+" "+(shortLabels[req.stat]||req.label.toUpperCase()));
    }
  }
  if(!parts.length)return"PROGRESS TOWARD "+nextRank.name.toUpperCase();
  return parts.slice(0,3).join(" · ")+" TOWARD "+nextRank.name.toUpperCase();
}

function careerEmblemSvg(rankId,extraClass=""){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  let c=rk.color;
  let glyph="";
  switch(rk.id){
    case 1:glyph='<circle cx="24" cy="24" r="10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="24" cy="24" r="3" fill="currentColor"/>';break;
    case 2:glyph='<path d="M13 28v-4a11 11 0 0 1 22 0v4" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="11" y="25" width="5" height="9" rx="2" fill="currentColor"/><rect x="32" y="25" width="5" height="9" rx="2" fill="currentColor"/>';break;
    case 3:glyph='<path d="M14 31l5-14 5 9 5-12 5 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';break;
    case 4:glyph='<polygon points="24,11 28,19 37,20 30,26 32,35 24,30 16,35 18,26 11,20 20,19" fill="none" stroke="currentColor" stroke-width="2.3"/>';break;
    case 5:glyph='<polygon points="24,9 28.5,18.5 39,20 31.2,27.2 33.2,37.5 24,32.4 14.8,37.5 16.8,27.2 9,20 19.5,18.5" fill="currentColor" opacity=".9"/>';break;
    case 6:glyph='<path d="M13 33l3-17 8 7 8-7 3 17z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="13" y1="36" x2="35" y2="36" stroke="currentColor" stroke-width="2.5"/>';break;
    case 7:glyph='<path d="M26 9L14 26h9l-2 13 13-18h-9z" fill="currentColor"/>';break;
    case 8:glyph='<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="2.2"/><ellipse cx="24" cy="24" rx="5.5" ry="12" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="12" y1="24" x2="36" y2="24" stroke="currentColor" stroke-width="1.8"/>';break;
    case 9:glyph='<path d="M11 31l4-16 9 8 9-8 4 16z" fill="currentColor"/><circle cx="24" cy="11" r="2.6" fill="currentColor"/><circle cx="13" cy="13" r="2" fill="currentColor"/><circle cx="35" cy="13" r="2" fill="currentColor"/>';break;
    default:glyph='<path d="M10 31l4-16 10 8 10-8 4 16z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M25.5 12L18 25h6l-1.5 10L30 22h-6z" fill="currentColor"/>';break;
  }
  return `<svg class="careerEmblem ${extraClass}" viewBox="0 0 48 48" style="--rk-col:${c};--rk-glow:${rk.glow}" aria-hidden="true">
    <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="rgba(12,8,16,0.88)" stroke="currentColor" stroke-width="2.2"/>
    <polygon points="24,6 39,15 39,33 24,42 9,33 9,15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35"/>
    ${glyph}
  </svg>`;
}

function renderCareerPanel(profile){
  let root=ne("careerPanel");
  if(!root)return;
  let curId=profile.careerRank;
  let cur=CAREER_RANKS[curId-1];
  let next=CAREER_RANKS[curId]||null;
  let nextProg=next?careerRankProgress(profile,next.id):null;
  let stats=careerStats(profile);
  let overallCareerPct=Math.round(((curId-1)+(nextProg?nextProg.overallPct/100:1))/CAREER_RANKS.length*100);

  const rewardChipsHtml=(rk)=>{
    let chips=[];
    if(rk.rewards.credits>0)chips.push(`<span class="crChip crCredits">+${se(rk.rewards.credits)} CR</span>`);
    if(rk.rewards.gems>0)chips.push(`<span class="crChip crGems">+${se(rk.rewards.gems)} GEMS</span>`);
    if(rk.rewards.title)chips.push(`<span class="crChip crTitle">TITLE: ${rk.rewards.title}</span>`);
    if(rk.rewards.cosmetic)chips.push(`<span class="crChip crCosm">★ ${rk.rewards.cosmetic.label}</span>`);
    if(rk.rewards.booster)chips.push(`<span class="crChip crBoost">⚡ ${rk.rewards.booster.label}</span>`);
    return chips.join("");
  };

  let nextHtml="";
  if(next&&nextProg){
    let reqRows=nextProg.items.map(it=>`
      <div class="crReqRow ${it.met?"met":""}">
        <div class="crReqTop">
          <span class="crReqLabel">${it.met?"✓ ":""}${it.label}</span>
          <strong class="crReqVal">${se(Math.min(it.cur,it.target))} / ${se(it.target)}</strong>
        </div>
        <div class="crReqBar"><i style="width:${it.pct}%"></i></div>
      </div>`).join("");
    nextHtml=`
      <div class="careerNext" style="--rk-col:${next.color};--rk-glow:${next.glow}">
        <div class="crNextHead">
          <div class="crNextTitle">
            <span class="crTag">NEXT RANK · ${next.id} / 10</span>
            <h3>${next.name}</h3>
            <p class="crFlavor">${next.flavor}</p>
          </div>
          <div class="crNextPct"><strong>${nextProg.overallPct}%</strong><small>COMPLETE</small></div>
        </div>
        <div class="crReqList">${reqRows}</div>
        <div class="crNextRewards">
          <span class="crSubLabel">RANK-UP REWARDS</span>
          <div class="crChips">${rewardChipsHtml(next)}<span class="crChip crPerk">PERK: ${next.perk.label}</span></div>
        </div>
      </div>`;
  }else{
    nextHtml=`
      <div class="careerNext maxRank" style="--rk-col:${cur.color};--rk-glow:${cur.glow}">
        <div class="crNextHead">
          <div class="crNextTitle">
            <span class="crTag">MAX RANK ACHIEVED · 10 / 10</span>
            <h3>VOLTAGE LEGEND</h3>
            <p class="crFlavor">You conquered the underground and reached the pinnacle of DJ history.</p>
          </div>
          <div class="crNextPct"><strong>100%</strong><small>LEGEND</small></div>
        </div>
      </div>`;
  }

  let ladderHtml=CAREER_RANKS.map(rk=>{
    let state=rk.id<curId?"unlocked":rk.id===curId?"current":"locked";
    let prog=careerRankProgress(profile,rk.id);
    let badgeText=state==="current"?"CURRENT RANK":state==="unlocked"?"UNLOCKED":"LOCKED · "+prog.overallPct+"%";
    let reqSummary=rk.reqs.length
      ?rk.reqs.map(r=>{
        let curV=stats[r.stat]||0;
        let met=rk.id<=curId||curV>=r.target;
        return `<span class="crMiniReq ${met?"met":""}">${met?"✓ ":""}${se(r.target)} ${r.label}</span>`;
      }).join("")
      :'<span class="crMiniReq met">✓ Starting Rank</span>';
    return `
      <div class="crCard ${state}" style="--rk-col:${rk.color};--rk-glow:${rk.glow}">
        <div class="crCardLeft">
          ${careerEmblemSvg(rk.id,"sm")}
          <span class="crNum">#${rk.id}</span>
        </div>
        <div class="crCardBody">
          <div class="crCardTop">
            <h4>${rk.name}</h4>
            <span class="crStateBadge ${state}">${badgeText}</span>
          </div>
          <p class="crCardFlavor">${rk.flavor}</p>
          <div class="crMiniReqs">${reqSummary}</div>
          <div class="crChips">
            ${rewardChipsHtml(rk)}
            <span class="crChip crPerk">${rk.perk.label}</span>
          </div>
        </div>
      </div>`;
  }).join("");

  root.innerHTML=`
    <div class="careerHero" style="--rk-col:${cur.color};--rk-glow:${cur.glow}">
      <div class="crHeroEmblem">${careerEmblemSvg(cur.id,"lg")}</div>
      <div class="crHeroInfo">
        <span class="crTag">RANK ${cur.id} OF 10 · CAREER PROGRESS ${overallCareerPct}%</span>
        <h3 class="crHeroName">${cur.name}</h3>
        <div class="crHeroTitle">TITLE: <b>${profile.career.activeTitle||cur.title}</b></div>
        <div class="crHeroPerk">ACTIVE PERK: <strong>${cur.perk.label}</strong></div>
        <div class="crHeroStats">
          <span><b>${stats.tracksCleared}</b>/50 TRACKS</span>
          <span><b>${stats.setsCompleted}</b> SETS</span>
          <span><b>${stats.fullCombos}</b> FC</span>
          <span><b>${se(stats.fame)}</b> FAME</span>
        </div>
      </div>
    </div>
    ${nextHtml}
    <div class="careerLadderHead">
      <span>CAREER LADDER</span>
      <small>${curId} / 10 UNLOCKED</small>
    </div>
    <div class="careerLadder">${ladderHtml}</div>
  `;
}
