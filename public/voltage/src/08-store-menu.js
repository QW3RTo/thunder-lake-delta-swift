// ============================================================================
// FUTURISTIC DJ EQUIPMENT SHOP HELPERS (Rarity, Gear Power, Multiplier, VFX)
// ============================================================================
var RARITIES=[
  {id:"common",label:"COMMON",rank:0,color:"#9fb4c7"},
  {id:"rare",label:"RARE",rank:1,color:"#38d9ff"},
  {id:"epic",label:"EPIC",rank:2,color:"#c77dff"},
  {id:"legendary",label:"LEGENDARY",rank:3,color:"#ffbe3b"},
  {id:"mythic",label:"MYTHIC",rank:4,color:"#ff3b9a"}
];
function gearRarity(item){
  if(!item)return RARITIES[0];
  if(item.gems>0)return RARITIES[4];
  let cr=Number(item.credits||0);
  if(cr>1500)return RARITIES[4];
  if(cr>900)return RARITIES[3];
  if(cr>420)return RARITIES[2];
  if(cr>110)return RARITIES[1];
  return RARITIES[0];
}
function boothRarity(lvl){
  if(lvl>=5)return RARITIES[4];
  if(lvl>=4)return RARITIES[3];
  if(lvl>=3)return RARITIES[2];
  if(lvl>=2)return RARITIES[1];
  return RARITIES[0];
}
function itemPower(item){
  if(!item)return 0;
  let r=gearRarity(item).rank,b=Number(item.creditBonus||0);
  if(item.kind==="deck")return 100+r*65+b*18;
  if(item.kind==="hand")return 70+r*50+b*15;
  if(item.kind==="light")return 60+r*45+b*14;
  return 0;
}
function calcGearPower(profile,override){
  let dkId=override?.deck??profile.deck;
  let hdId=override?.hand??profile.hand;
  let ltId=override?.equipped??profile.equipped;
  let dk=Ut.deck.find(x=>x.id===dkId)||Ut.deck[0];
  let hd=Ut.hand.find(x=>x.id===hdId)||Ut.hand[0];
  let lt=Ut.light.find(x=>x.id===ltId)||Ut.light[0];
  let pwr=itemPower(dk)+itemPower(hd)+itemPower(lt);
  let booth=profile.booth||{};
  for(let part of boothParts){
    let lv=boothLevel(booth,part.id)+(override?.boothUp===part.id?1:0);
    lv=Math.min(boothMaxLevel,lv);
    pwr+=lv*45+(lv>=boothMaxLevel?25:0);
  }
  let tfId=override?.tapFx??profile.tapFx;
  let tf=tapFxList.find(x=>x.id===tfId);
  if(tf&&tf.id!=="default")pwr+=55+gearRarity(tf).rank*45;
  let hfId=override?.handFx??profile.handFx;
  let hf=handFxList.find(x=>x.id===hfId);
  if(hf&&hf.id!=="none")pwr+=55+gearRarity(hf).rank*45;
  return pwr;
}
function totalCreditMult(profile,override){
  let boothPct=boothBonusPct(profile.booth||{});
  if(override?.boothUp){
    let bp=boothParts.find(x=>x.id===override.boothUp);
    if(bp&&boothLevel(profile.booth,bp.id)<boothMaxLevel)boothPct+=bp.bonus;
  }
  let owned=profile.owned||[];
  if(override?.addOwnedId&&!owned.includes(override.addOwnedId))owned=[...owned,override.addOwnedId];
  let stylePct=typeof styleBonusPct==="function"?styleBonusPct(owned):0;
  let careerPct=profile.careerPerk?.creditPct||0;
  return 1+(boothPct+stylePct+careerPct)/100;
}
function spawnEquipFx(host,kind,label,rar,reduced){
  if(!host)return;
  host.querySelectorAll(".eqFxBurst").forEach(n=>n.remove());
  let fx=document.createElement("div");
  fx.className="eqFxBurst eqFx-"+kind;
  fx.dataset.rarity=rar?.id||"rare";
  fx.innerHTML=(reduced?"":'<div class="eqLaser"></div><div class="eqRing"></div>')+'<div class="eqBanner">'+label+'</div>';
  host.append(fx);
  setTimeout(()=>fx.remove(),reduced?650:1050);
}
function Us({profile:t,library:e,discs:n,sync:s,bought:a}){
  let o,i,r,l=_("products"),c=_("sampleArt").getContext("2d"),f=[..._("categories").children],d={},u=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>u.matches||_("stage").hasAttribute("data-reduce"),S=new WeakMap;
  function b(h,g,v,K=0){
    S.get(h)?.cancel(),!p()&&h.animate&&S.set(h,h.animate(g,{duration:v,delay:K,fill:"backwards",easing:"cubic-bezier(.16,.76,.22,1)"}))
  }
  function m(h,g){
    let v=h*13+"%";
    b(c.canvas,[{opacity:.46,transform:g?"scale(1.09)":"translateX("+v+") scale(1.12)"},{opacity:1,transform:"none"}],340),b(_("caseShine"),[{transform:"translateX(-84%) skewX(-17deg)",opacity:0},{opacity:.78,offset:.19},{transform:"translateX(185%) skewX(-17deg)",opacity:0}],770,36),b(_("productStatus"),[{opacity:.3,transform:"scale(1.12)"},{opacity:1,transform:"none"}],370),g?g==="purchase"&&(b(_("stockCount"),[{color:"#ffdc95",transform:"scale(1.17)"},{transform:"none"}],510),b(_("shopCredits"),[{color:"#ffdc95",transform:"translateY(-28%)"},{transform:"none"}],420)):(b(_("productTitle"),[{opacity:.32,transform:"translateX("+v+") skewX(-10deg)"},{opacity:1,transform:"skewX(-5deg)"}],260),b(_("progressBar").firstChild,[{transform:"scaleX(0)"},{transform:"scaleX(1)"}],400))
  }
  function y(h,g,v){
    if(h.clearRect(0,0,440,260),g.kind==="deck")return C0(h,g.id,v);
    if(g.kind==="hand")return As(h,g.id,v);
    if(g.kind==="light")return ka(h,g.color,v,h===c);
    h.save(),h.translate(220,130),h.rotate(v*.75),h.drawImage(n[g.index],-122,-122,244,244),h.restore()
  }
  let rotYaw=0,rotPitch=6,draggingRot=!1,dragStartX=0,dragStartY=0,dragStartYaw=0,dragAxis=null,dragPointer=null,lastPwr=0,manualRotUntil=0;
  const previewEl=_("preview");
  const mobileStore=matchMedia("(max-aspect-ratio: 11/10), (max-width: 1000px) and (max-height: 500px)");
  if(previewEl){
    // Independent listeners survive later bindings on the preview element.
    previewEl.addEventListener("pointerdown",ev=>{
      if(!ev.isPrimary||ev.button!==0||ev.target.closest("button"))return;
      draggingRot=!0;dragAxis=null;dragPointer=ev.pointerId;dragStartX=ev.clientX;dragStartY=ev.clientY;dragStartYaw=rotYaw;
    });
    previewEl.addEventListener("pointermove",ev=>{
      if(!draggingRot||ev.pointerId!==dragPointer)return;
      let dx=ev.clientX-dragStartX,dy=ev.clientY-dragStartY;
      if(!dragAxis){
        if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)){draggingRot=!1;return;}
        if(Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)*1.2){
          dragAxis="x";
          if(ev.pointerType!=="touch"){try{previewEl.setPointerCapture(ev.pointerId)}catch{}}
        }
      }
      if(dragAxis==="x"){
        rotYaw=dragStartYaw+dx*.55;
        manualRotUntil=performance.now()+1800;
        c.canvas.style.transform="perspective(860px) rotateY("+(rotYaw%360).toFixed(1)+"deg) rotateX("+rotPitch+"deg)";
      }
    });
    const endRotation=ev=>{
      if(ev.pointerId!==dragPointer)return;
      if(ev.type==="lostpointercapture"&&ev.target!==previewEl)return;
      if(draggingRot)manualRotUntil=performance.now()+1800;
      draggingRot=!1;dragAxis=null;dragPointer=null;
    };
    previewEl.addEventListener("pointerup",endRotation);
    previewEl.addEventListener("pointercancel",endRotation);
    previewEl.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")endRotation(ev)});
    previewEl.addEventListener("lostpointercapture",endRotation);
  }
  function updatePowerHeader(pulse=!1){
    let pwr=calcGearPower(t),mult=totalCreditMult(t);
    let pEl=_("shopPowerVal"),mEl=_("shopMultVal"),lEl=_("loadoutCount"),badge=_("shopPowerBadge");
    if(pEl)pEl.textContent=jt(pwr);
    if(mEl)mEl.textContent="CR ×"+mult.toFixed(2);
    if(lEl)lEl.textContent=String(t.loadouts?.length||0);
    if(badge&&(pulse||pwr!==lastPwr&&lastPwr>0)&&!p()){
      badge.classList.remove("pulse");void badge.offsetWidth;badge.classList.add("pulse");
    }
    lastPwr=pwr;
  }
  function renderLoadouts(){
    let listEl=_("loadoutsList"),cntEl=_("loadoutCount");
    if(!listEl)return;
    let lds=t.loadouts||[];
    if(cntEl)cntEl.textContent=String(lds.length);
    if(!lds.length){
      listEl.innerHTML='<div class="ldEmpty">No saved DJ setups yet. Name your current rig and click SAVE RIG!</div>';
      return;
    }
    listEl.replaceChildren(...lds.map(ld=>{
      let row=document.createElement("div");
      row.className="ldCard";row.dataset.loadoutId=ld.id;
      let dkN=(Ut.deck.find(x=>x.id===ld.deck)?.name||ld.deck);
      let hdN=(Ut.hand.find(x=>x.id===ld.hand)?.name||ld.hand);
      let ltN=(Ut.light.find(x=>x.id===ld.equipped)?.name||ld.equipped);
      let ldPwr=calcGearPower(t,{deck:ld.deck,hand:ld.hand,equipped:ld.equipped,tapFx:ld.tapFx,handFx:ld.handFx});
      row.innerHTML='<div class="ldMeta"><b>'+ld.name+' · ⚡'+jt(ldPwr)+'</b><small>'+dkN+' · '+hdN+' · '+ltN+'</small></div><div class="ldBtns"><button type="button" class="ldLoad">LOAD</button><button type="button" class="ldDel" aria-label="Delete setup">✕</button></div>';
      row.querySelector(".ldLoad").onclick=()=>{
        if(t.loadLoadout(ld.id)){
          s();T(0,"equip");updatePowerHeader(!0);renderLoadouts();
          spawnEquipFx(_("preview"),"equip","RIG LOADED!",RARITIES[1],p());
        }
      };
      row.querySelector(".ldDel").onclick=()=>{
        if(t.deleteLoadout(ld.id)){renderLoadouts();updatePowerHeader(!1);}
      };
      return row;
    }));
  }
  let ldBtn=_("openLoadoutsBtn"),ldDrawer=_("loadoutsDrawer"),ldForm=_("loadoutForm");
  if(ldBtn&&ldDrawer){
    ldBtn.onclick=()=>{
      let open=ldDrawer.hidden;
      ldDrawer.hidden=!open;
      ldBtn.setAttribute("aria-expanded",String(open));
      if(open)renderLoadouts();
    };
  }
  if(ldForm){
    ldForm.onsubmit=ev=>{
      ev.preventDefault();
      let inp=_("loadoutName");
      let saved=t.saveLoadout(inp?.value||"");
      if(saved){
        if(inp)inp.value="";
        renderLoadouts();updatePowerHeader(!0);
        spawnEquipFx(_("preview"),"purchase","RIG SAVED!",RARITIES[2],p());
      }
    };
  }
  function x(h,g){
    g||=u.matches;
    if(cosmOpen&&!g&&h-i>=45){i=h;let tm=h/1e3;for(let q of cosmPreviewCanvases)drawCosmPreview(q.cv,q.kind,q.item,tm);return}
    if(boothOpen&&!g&&h-i>=55){
      i=h;let tm=h/1e3;
      for(let card of _("boothParts").querySelectorAll(".boothPart")){
        let cv=card.querySelector("canvas");
        if(cv)cv.style.transform="perspective(520px) rotateY("+(Math.sin(tm*1.4+Number(card.dataset.idx||0))*14).toFixed(1)+"deg) rotateX(6deg)";
      }
      return;
    }
    if(!(!o||g&&r===g||h-i<40&&r===g)){
      i=h;r=g;y(c,o,g?0:h/1e3);
      if(!g&&!draggingRot&&performance.now()>=manualRotUntil){
        rotYaw=Math.sin(h/1400)*16;
        c.canvas.style.transform="perspective(860px) rotateY("+rotYaw.toFixed(1)+"deg) rotateX("+rotPitch+"deg)";
      }else if(g){
        c.canvas.style.transform="none";
      }
    }
  }
  function k(h,g=0,v=!1){
    o=d[h.kind]=h;
    for(let A of l.querySelectorAll("button.shopCard"))A.setAttribute("aria-pressed",String(A.dataset.product===h.id));
    let K=Zt(t,h),rar=gearRarity(h);
    _("display").style.setProperty("--tone",h.color),_("display").dataset.state=K,_("display").dataset.rarity=rar.id,r=void 0,y(c,h,0);
    let rBadge=_("rarityBadge");if(rBadge)rBadge.textContent=rar.label;
    if((K==="ready"||K==="short")&&Array.isArray(t.seenUnlocked)&&!t.seenUnlocked.includes(h.id)){
      t.markUnlockedSeen(h.id);
      spawnEquipFx(_("preview"),"unlock","UNLOCKED!",rar,p());
    }
    updatePowerHeader(!1);
    let B=Ut[h.kind].indexOf(h)+1;
    _("serial").textContent="VLT / "+String(B).padStart(2,"0"),_("productTitle").textContent=h.name.toUpperCase(),_("productInfo").textContent=h.info,_("productStatus").textContent={equipped:"IN USE",owned:"OWNED",locked:"LOCKED",ready:"AVAILABLE",short:"UNLOCKED"}[K];
    let $=t.owns(h.id);
    let bonusPill=h.creditBonus?'<span class="storeBonusTag">+'+h.creditBonus+'% CREDITS</span>':(h.creditMult>1?'<span class="storeBonusTag">'+h.creditMult.toFixed(2).replace(/0$/,"")+'x CREDITS</span>':"");
    let lvlReq=h.reqLevel&&h.reqLevel>1&&t.level<h.reqLevel?'<span>LVL '+t.level+' / '+h.reqLevel+'</span>':"";
    _("productStats").innerHTML=($?(h.credits?"COLLECTION":"STARTER")+"  /  "+ws[h.kind]:"<span>"+Ue("fameIcon")+jt(Math.min(t.fame,h.fame))+" / "+jt(h.fame)+" FAME</span>"+lvlReq+"<span>"+Ue("pulseIcon")+jt(h.credits)+" CREDITS</span>")+(bonusPill?" "+bonusPill:""),_("progressBar").hidden=$,_("progressBar").firstChild.style.width=(h.fame?Math.min(1,t.fame/h.fame)*100:100)+"%";
    let gc=_("gearCompare"),mp=_("multPreview");
    let isEquipKind=h.kind==="deck"||h.kind==="hand"||h.kind==="light";
    if(gc&&mp){
      if(isEquipKind){
        let eqId=t[wn[h.kind]],curItem=Ut[h.kind].find(x=>x.id===eqId)||Ut[h.kind][0];
        let curRar=gearRarity(curItem),newRar=rar;
        let curP=itemPower(curItem),newP=itemPower(h),dP=newP-curP;
        gc.hidden=!1;
        gc.innerHTML='<div class="gcCol" data-rarity="'+curRar.id+'"><small>CURRENT EQUIPPED</small><b>'+curItem.name.toUpperCase()+'</b><span>'+curRar.label+' · +'+(curItem.creditBonus||0)+'% CR · ⚡'+curP+'</span></div><div class="gcArrow">→</div><div class="gcCol" data-rarity="'+newRar.id+'"><small>SELECTED GEAR</small><b>'+h.name.toUpperCase()+'</b><span>'+newRar.label+' · +'+(h.creditBonus||0)+'% CR · ⚡'+newP+(dP!==0?' ('+(dP>0?'+':'')+dP+')':'')+'</span></div>';
        let multNow=totalCreditMult(t),multAfter=$?multNow:totalCreditMult(t,{addOwnedId:h.id});
        let pwrNow=calcGearPower(t),pwrAfter=calcGearPower(t,{[wn[h.kind]]:h.id});
        let dMult=multAfter-multNow,dPwrTot=pwrAfter-pwrNow;
        let mCls=dMult>0.001?"mpUp":dMult<-0.001?"mpDown":"mpSame";
        let pCls=dPwrTot>0?"mpUp":dPwrTot<0?"mpDown":"mpSame";
        mp.hidden=!1;
        mp.innerHTML='<span>EARNINGS: <b class="'+mCls+'">CR ×'+multNow.toFixed(2)+' → ×'+multAfter.toFixed(2)+'</b></span><span>RIG POWER: <b class="'+pCls+'">⚡'+jt(pwrNow)+' → ⚡'+jt(pwrAfter)+(dPwrTot!==0?' ('+(dPwrTot>0?'+':'')+dPwrTot+')':'')+'</b></span>';
      }else{
        gc.hidden=!0;mp.hidden=!0;
      }
    }
    let C=_("shopAction");
    C.disabled=["locked","short","equipped"].includes(K);
    let lockMsg=h.reqLevel&&t.level<h.reqLevel?(t.fame<h.fame?"LVL "+h.reqLevel+" & "+jt(h.fame-t.fame)+" FAME NEEDED":"REACH LEVEL "+h.reqLevel+" TO UNLOCK"):jt(h.fame-t.fame)+" MORE FAME NEEDED";
    let E={locked:Ue("storeLock")+lockMsg,short:jt(h.credits-t.credits)+" MORE CREDITS NEEDED",ready:Ue("cartIcon")+(h.kind==="track"?"BUY":"BUY & EQUIP")+" · "+jt(h.credits)+" CREDITS",equipped:"✓ EQUIPPED",owned:h.kind==="track"?"OPEN IN LIBRARY":"EQUIP"};
    C.innerHTML=E[K],(g||v)&&m(g,v)
  }
  let filterByKind={track:"all",deck:"all",hand:"all",light:"all"};
  function T(h=0,g=!1){
    if(boothOpen){
      renderBooth();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="booth"));
      return
    }
    if(cosmOpen){
      renderCosmetics();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="cosmetics"));
      return
    }
    if(boostOpen){
      renderBoosters();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="boosters"));
      return
    }
    let v=o.kind;
    l.dataset.kind=v,_("preview").dataset.kind=v;
    let K=Ut[v];
    _("shopCredits").textContent=jt(t.credits),_("shopFame").textContent=jt(t.fame),_("stockTitle").textContent=ws[v];
    let sbChip=_("styleBonusChip");
    if(sbChip){
      let sb=typeof styleBonusPct==="function"?styleBonusPct(t.owned):0;
      sbChip.textContent=v==="track"?"CREDITS MULT":"STYLE BONUS +"+sb+"%";
      sbChip.hidden=false;
    }
    _("stockCount").textContent=K.filter($=>t.owns($.id)).length+" / "+K.length+" OWNED";
    for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category===v)),$.classList.toggle("available",($.dataset.category==="booth"?boothParts.some(C=>{let A=boothLevel(t.booth,C.id),Z=boothUpgradeCost(C.id,A);return Z!=null&&t.credits>=Z}):$.dataset.category==="cosmetics"?[...tapFxList,...handFxList].some(C=>!t.ownsCosmetic(tapFxList.includes(C)?"tap":"hand",C.id)&&t.level>=(C.level||1)&&(C.gems>0?t.gems>=C.gems:t.credits>=C.credits)):$.dataset.category==="boosters"?(consumableBoosters.some(C=>boosterCount(t.boosters,C.id)<C.max&&t.credits>=C.credits)||permBoosters.some(C=>{let lv=permLevel(t.permUpgrades,C.id),co=permUpgradeCost(C.id,lv);return co!=null&&t.credits>=co;})):(Ut[$.dataset.category]||[]).some(C=>Zt(t,C)==="ready")));

    // Filter pills per category
    let fBar=_("stockFilters");
    let curF=filterByKind[v]||"all";
    let defs=v==="track"
      ?[["all","ALL ("+K.length+")"],["t1","TIER 1"],["t2","TIER 2"],["t3","TIER 3"],["t4","TIER 4"],["owned","OWNED"]]
      :[["all","ALL ("+K.length+")"],["ready","BUYABLE"],["owned","OWNED"],["locked","LOCKED"]];
    if(fBar){
      fBar.replaceChildren(...defs.map(([id,lbl])=>{
        let b0=document.createElement("button");
        b0.type="button";b0.className="filterPill";b0.textContent=lbl;
        b0.setAttribute("aria-pressed",String(curF===id));
        b0.onclick=()=>{
        let filterBar=_("stockFilters"),filterX=filterBar.scrollLeft,shopY=_("shopPanel").scrollTop;
        filterByKind[v]=id;T(0,!1);l.scrollTop=0;
        if(mobileStore.matches){filterBar.scrollLeft=filterX;_("shopPanel").scrollTop=shopY;}
      };
        return b0;
      }));
    }

    let list=K.filter($=>{
      let st=Zt(t,$);
      if(curF==="all")return true;
      if(v==="track"){
        if(curF==="t1")return($.tier||1)===1;
        if(curF==="t2")return $.tier===2;
        if(curF==="t3")return $.tier===3;
        if(curF==="t4")return $.tier===4;
        if(curF==="owned")return t.owns($.id);
      }else{
        if(curF==="ready")return st==="ready";
        if(curF==="owned")return st==="owned"||st==="equipped";
        if(curF==="locked")return st==="locked"||st==="short";
      }
      return true;
    });

    const makeCard=($)=>{
      let C=Zt(t,$),E=document.createElement("button");
      E.type="button";E.className="shopCard";
      let crRar=gearRarity($);
      E.dataset.product=$.id,E.dataset.state=C,E.dataset.rarity=crRar.id,E.style.setProperty("--tone",$.color);
      let stateTag=C==="equipped"?"● EQUIPPED":C==="owned"?"OWNED":C==="ready"?"BUY":C==="short"?"NEED CR":"LOCKED";
      let bonusText=$.creditBonus?"+"+$.creditBonus+"% CR":($.creditMult>1?$.creditMult.toFixed(2).replace(/0$/,"")+"× CR":"");
      let footer=C==="locked"?Ue("storeLock")+($.reqLevel&&t.level<$.reqLevel?"LVL "+$.reqLevel+" · ":"")+jt($.fame)+" FAME":C==="equipped"?"✓ IN RIG":C==="owned"?"OWNED":Ue("pulseIcon")+jt($.credits)+" CR";
      E.innerHTML='<div class="cardTop"><i class="cardState">'+stateTag+'</i><span class="cardRarity">'+crRar.label+'</span>'+(bonusText?'<em class="cardBonus">'+bonusText+'</em>':'')+'</div><canvas aria-hidden="true" width="220" height="130"></canvas><b>'+$.name.toUpperCase()+'</b><span>'+footer+'</span>';
      E.querySelector("b").title=E.querySelector("b").textContent;
      let Z=E.querySelector("canvas").getContext("2d");
      Z.imageSmoothingEnabled=!0;
      Z.clearRect(0,0,220,130);
      if($.kind!=="deck")Z.scale(.5,.5);
      y(Z,$,0);
      E.onclick=()=>k($,K.indexOf($)<K.indexOf(o)?-1:1);
      return E;
    };

    let nodes=[];
    if(v==="track"&&curF==="all"){
      const tierMeta=[[1,"TIER 1 · BASEMENT & CHILL (1.0×–1.4× CR)"],[2,"TIER 2 · UNDERGROUND CLUB (1.3×–2.3× CR)"],[3,"TIER 3 · OVERDRIVE (2.1×–3.0× CR)"],[4,"TIER 4 · APEX EXTREME (2.5×–3.5× CR)"]];
      for(const [tr,heading] of tierMeta){
        let grp=list.filter($=>($.tier||1)===tr);
        if(!grp.length)continue;
        let hd=document.createElement("div");
        hd.className="stockSection";
        hd.innerHTML="<strong>"+heading+"</strong><span>"+grp.filter($=>t.owns($.id)).length+"/"+grp.length+"</span>";
        nodes.push(hd);
        for(const $ of grp)nodes.push(makeCard($));
      }
    }else if(list.length){
      for(const $ of list)nodes.push(makeCard($));
    }else{
      let empty=document.createElement("div");
      empty.className="stockEmpty";
      empty.textContent="No items in this filter yet.";
      nodes.push(empty);
    }

    l.replaceChildren(...nodes);
    k(o,h,g);
    h&&!p()&&nodes.filter(n=>n.tagName==="BUTTON").forEach(($,C)=>b($.querySelector("canvas"),[{opacity:.12,transform:"translateX("+h*12+"%)"},{transform:"none"}],315,Math.min(C,5)*32));
  }
  function showActiveCategory(){
    if(!mobileStore.matches)return;
    let cats=_("categories"),active=cats.querySelector('button[aria-pressed="true"]');
    if(!active)return;
    let cr=cats.getBoundingClientRect(),ar=active.getBoundingClientRect();
    if(!cr.width||!ar.width)return;
    if(ar.left<cr.left+3)cats.scrollLeft-=cr.left+3-ar.left;
    else if(ar.right>cr.right-3)cats.scrollLeft+=ar.right-(cr.right-3);
  }
  function w(){
    let h=l.querySelector("button.shopCard[aria-pressed=true]");
    if(mobileStore.matches)return;
    if(!h)return;
    h.offsetTop<l.scrollTop?l.scrollTop=h.offsetTop:h.offsetTop+h.offsetHeight>l.clientHeight+l.scrollTop&&(l.scrollTop=h.offsetTop+h.offsetHeight-l.clientHeight)
  }
  function P(h){
    let g=Ut[o.kind];
    k(g[(g.indexOf(o)+h+g.length)%g.length],h),w()
  }
  _("prevProduct").onclick=()=>P(-1),_("nextProduct").onclick=()=>P(1);
  // Tracks retain swipe navigation. Equipment horizontal drags rotate the preview.
  if(previewEl){
    let trackSwipe=null;
    previewEl.addEventListener("pointerdown",ev=>{
      trackSwipe=o?.kind==="track"&&ev.isPrimary&&ev.button===0&&!ev.target.closest("button")?{id:ev.pointerId,x:ev.clientX,y:ev.clientY}:null;
    });
    previewEl.addEventListener("pointerup",ev=>{
      let n=trackSwipe;trackSwipe=null;
      if(!n||n.id!==ev.pointerId||o?.kind!=="track")return;
      let dx=ev.clientX-n.x,dy=ev.clientY-n.y;
      if(Math.abs(dx)>Math.max(34,Math.abs(dy)*1.3))P(dx>0?-1:1);
    });
    previewEl.addEventListener("pointercancel",()=>{trackSwipe=null});
  }
  let boothOpen=false,cosmOpen=false,boostOpen=false,cosmPreviewCanvases=[];
  function syncShopPanels(){
    _("shelf").hidden=boothOpen||cosmOpen||boostOpen;
    _("boothShop").hidden=!boothOpen;
    _("cosmeticsShop").hidden=!cosmOpen;
    let bs=_("boostersShop");if(bs)bs.hidden=!boostOpen;
  }
  function boothView(h){
    boothOpen=h;
    if(h){cosmOpen=false;boostOpen=false;}
    syncShopPanels();
    if(h)renderBooth();
  }
  function cosmeticsView(h){
    cosmOpen=h;
    if(h){boothOpen=false;boostOpen=false;}
    syncShopPanels();
    if(h)renderCosmetics();
  }
  function boostersView(h){
    boostOpen=h;
    if(h){boothOpen=false;cosmOpen=false;}
    syncShopPanels();
    if(h)renderBoosters();
  }
  function renderBoosters(){
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    let totalCharges=consumableBoosters.reduce((acc,x)=>acc+boosterCount(t.boosters,x.id),0);
    let totalPerm=permBoosters.reduce((acc,x)=>acc+permLevel(t.permUpgrades,x.id),0);
    let activeEl=_("boostActiveNow"),permEl=_("boostPermNow"),streakEl=_("boostStreakNow");
    if(activeEl)activeEl.textContent=totalCharges+" READY";
    if(permEl)permEl.textContent=totalPerm+" / "+(permBoosters.length*permMaxLevel);
    if(streakEl)streakEl.textContent=(t.dailyStreak||0)+" DAY"+((t.dailyStreak||0)===1?"":"S");

    let cGrid=_("consumableGrid");
    if(cGrid){
      cGrid.replaceChildren(...consumableBoosters.map(item=>{
        let cnt=boosterCount(t.boosters,item.id),atMax=cnt>=item.max,canBuy=!atMax&&t.credits>=item.credits;
        let card=document.createElement("article");
        card.className="boostCard"+(cnt>0?" active":"");
        card.dataset.booster=item.id;
        card.style.setProperty("--tone",item.color);
        let badge=cnt>0?"×"+cnt+" ACTIVE":(item.charges>1?item.charges+" SETS":"1 SET");
        let btnLbl=atMax?"MAX STACK":canBuy?"BUY · "+jt(item.credits)+" CR":jt(item.credits-t.credits)+" MORE CR";
        card.innerHTML='<div class="boostTop"><span class="boostShort">'+item.short+'</span><em class="boostBadge">'+badge+'</em></div><b>'+item.name+'</b><small>'+item.info+'</small><button type="button" class="boostBuy"'+(canBuy?"":" disabled")+'>'+btnLbl+'</button>';
        card.querySelector(".boostBuy").onclick=()=>{
          if(t.buyBooster(item.id)){
            s();
            renderBoosters();
            cGrid.querySelector('[data-booster="'+item.id+'"] .boostBuy')?.focus({preventScroll:true});
          }
        };
        return card;
      }));
    }

    let pGrid=_("permBoostGrid");
    if(pGrid){
      pGrid.replaceChildren(...permBoosters.map(item=>{
        let lvl=permLevel(t.permUpgrades,item.id),cost=permUpgradeCost(item.id,lvl);
        let canBuy=cost!=null&&t.credits>=cost;
        let card=document.createElement("article");
        card.className="permBoostCard"+(lvl>0?" active":"");
        card.dataset.perm=item.id;
        card.style.setProperty("--tone",item.color);
        let pips=Array.from({length:permMaxLevel},(_,idx)=>'<i class="'+(idx<lvl?"on":"")+'"></i>').join("");
        let btnLbl=cost==null?"MAX LEVEL":canBuy?"UPGRADE · "+jt(cost)+" CR":jt(cost-t.credits)+" MORE CR";
        card.innerHTML='<div class="permBoostText"><div class="permHead"><b>'+item.name+'</b><span class="permLvl">LVL '+lvl+' / '+permMaxLevel+'</span></div><span class="boothPips" aria-hidden="true">'+pips+'</span><span class="permBonus">'+item.perLevel+'</span><small>'+item.info+'</small></div><button type="button" class="boothBuy"'+(!canBuy?" disabled":"")+'>'+btnLbl+'</button>';
        card.querySelector(".boothBuy").onclick=()=>{
          if(t.upgradePermBooster(item.id)){
            s();
            renderBoosters();
            pGrid.querySelector('[data-perm="'+item.id+'"] .boothBuy')?.focus({preventScroll:true});
          }
        };
        return card;
      }));
    }
  }
  function drawCosmPreview(cv,kind,item,tm){
    let ctx=cv.getContext("2d"),W=cv.width,H0=cv.height;
    ctx.clearRect(0,0,W,H0);
    ctx.fillStyle="#090306";ctx.fillRect(0,0,W,H0);
    let reduce=!!document.getElementById("stage")?.hasAttribute("data-reduce");
    let fl=document.getElementById("stage")?.hasAttribute("data-no-flash")?.35:1;
    let tt=reduce?.35:tm;
    if(kind==="tap"){
      // Draw mini glowing pad + tap burst preview
      ctx.save();
      ctx.strokeStyle=item.color;ctx.lineWidth=2;
      ctx.fillStyle="#16090e";
      ctx.beginPath();ctx.roundRect(W*.22,H0*.54,W*.56,H0*.34,8);ctx.fill();ctx.stroke();
      let u=(tt*.9)%1,inv=1-u;
      let cx=W*.5,cy=H0*.64;
      ctx.globalCompositeOperation="lighter";
      let pal=tapFxColors(item.id,3,tt);
      ctx.globalAlpha=inv*.9*fl;
      ctx.strokeStyle=pal.rip;ctx.lineWidth=2.5;
      if(item.id==="electric"){
        ctx.beginPath();
        for(let k=0;k<=10;k++){let a=k/10*Math.PI*2,r=(12+u*42)*(k%2?1.15:.85);k?ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.55):ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.55);}
        ctx.stroke();
      }else if(item.id==="glitch"){
        ctx.strokeRect(cx-16-u*38,cy-8-u*20,32+u*76,16+u*40);
      }else{
        ctx.beginPath();ctx.ellipse(cx,cy,14+u*42,8+u*22,0,0,Math.PI*2);ctx.stroke();
      }
      for(let k=0;k<8;k++){
        let ang=-Math.PI*.15-(k/7)*Math.PI*.7;
        let dist=10+u*46*(.65+(k%3)*.22);
        let px=cx+Math.cos(ang)*dist,py=cy+Math.sin(ang)*dist;
        ctx.globalAlpha=inv*.95*fl;
        ctx.fillStyle=k%2?pal.sp1:pal.sp2;
        if(item.id==="gold"){ctx.beginPath();ctx.arc(px,py,3.8,0,Math.PI*2);ctx.fill();}
        else if(item.id==="glitch"){ctx.fillRect(px-3.5,py-2.5,7,5);}
        else{ctx.beginPath();ctx.arc(px,py,3,0,Math.PI*2);ctx.fill();}
      }
      ctx.restore();
    }else{
      // Draw mini stylized DJ hand silhouette + live Hand FX preview
      ctx.save();
      ctx.translate(W*.66,H0*.22);
      ctx.scale(.54,.54);
      // Simple low-poly hand silhouette
      ctx.fillStyle="#241016";ctx.strokeStyle="rgba(255,210,195,0.45)";ctx.lineWidth=2;
      ctx.beginPath();
      ctx.moveTo(-165,105);ctx.lineTo(-142,74);ctx.lineTo(-118,50);ctx.lineTo(-96,36);ctx.lineTo(-73,26);ctx.lineTo(-54,25);ctx.lineTo(-42,40);ctx.lineTo(-68,58);ctx.lineTo(-46,96);ctx.lineTo(-75,112);ctx.lineTo(-148,118);ctx.closePath();
      ctx.fill();ctx.stroke();
      if(item.id!=="none")drawHandFx(ctx,item.id,tt,.65,.7,reduce,fl);
      ctx.restore();
    }
  }
  function renderCosmetics(){
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    _("cosmGemsNow").textContent=jt(t.gems);
    _("cosmTapNow").textContent=(tapFxList.find(x=>x.id===t.tapFx)?.name)||"DEFAULT";
    _("cosmHandNow").textContent=(handFxList.find(x=>x.id===t.handFx)?.name)||"NONE";
    cosmPreviewCanvases=[];
    const build=(gridId,kind,list)=>{
      let grid=_(gridId),cur=kind==="hand"?t.handFx:t.tapFx;
      let cards=list.map(item=>{
        let owned=t.ownsCosmetic(kind,item.id),equipped=cur===item.id;
        let locked=!owned&&t.level<(item.level||1);
        let canAfford=!owned&&!locked&&(item.gems>0?t.gems>=item.gems:t.credits>=item.credits);
        let btnLabel=equipped?"EQUIPPED":owned?"EQUIP":locked?"LVL "+item.level+" REQUIRED":item.gems>0?"BUY · "+jt(item.gems)+" GEMS":"BUY · "+jt(item.credits)+" CR";
        let card=document.createElement("article");
        card.className="cosmCard"+(equipped?" equipped":"")+(locked?" locked":"");
        card.dataset.kind=kind;
        card.dataset.id=item.id;
        card.style.setProperty("--tone",item.color);
        card.innerHTML='<canvas aria-hidden="true" width="180" height="96"></canvas><div class="cosmInfo"><b>'+item.name+'</b><small>'+item.info+'</small></div><button type="button" class="cosmBtn"'+(equipped||locked||(!owned&&!canAfford)?" disabled":"")+'>'+btnLabel+'</button>';
        card.querySelector("b").title=card.querySelector("b").textContent;
        let cv=card.querySelector("canvas");
        cosmPreviewCanvases.push({cv,kind,item});
        drawCosmPreview(cv,kind,item,performance.now()/1e3);
        card.querySelector(".cosmBtn").onclick=()=>{
          let changed=owned?t.equipCosmetic(kind,item.id):t.buyCosmetic(kind,item.id);
          if(changed){
            s();
            renderCosmetics();
            _(gridId).querySelector('[data-id="'+item.id+'"] .cosmBtn')?.focus({preventScroll:true});
          }
        };
        return card;
      });
      grid.replaceChildren(...cards);
    };
    build("tapFxGrid","tap",tapFxList);
    build("handFxGrid","hand",handFxList);
  }
  function boothIcon(h,g){
    let v=h.getContext("2d"),K=g.color;
    v.clearRect(0,0,220,130);
    v.save();
    v.translate(110,66);
    v.fillStyle="#12090c";
    v.strokeStyle=K;
    v.lineWidth=3;
    if(g.id==="decks"){
      for(let C of[-46,46]){v.beginPath();v.arc(C,0,34,0,Math.PI*2);v.fill();v.stroke();v.beginPath();v.arc(C,0,12,0,Math.PI*2);v.stroke();v.beginPath();v.moveTo(C+18,18);v.lineTo(C+30,30);v.stroke()}
    }else if(g.id==="mixer"){
      v.fillRect(-62,-40,124,80);v.strokeRect(-62,-40,124,80);
      for(let C=0;C<4;C++){let E=-42+C*28;v.fillStyle="#2a1719";v.fillRect(E-5,-28,10,56);v.fillStyle=K;v.fillRect(E-9,-8+C*5,18,7);v.fillStyle="#12090c"}
    }else if(g.id==="speakers"){
      for(let C of[-40,40]){v.fillRect(C-26,-46,52,92);v.strokeRect(C-26,-46,52,92);v.beginPath();v.arc(C,-18,13,0,Math.PI*2);v.stroke();v.beginPath();v.arc(C,20,18,0,Math.PI*2);v.stroke()}
    }else if(g.id==="headphones"){
      v.lineWidth=7;v.beginPath();v.arc(0,-2,42,Math.PI,0);v.stroke();
      for(let C of[-42,42]){v.fillStyle=K;v.beginPath();v.roundRect(C-13,-8,26,42,8);v.fill()}
    }else{
      v.fillRect(-66,-32,132,64);v.strokeRect(-66,-32,132,64);
      for(let C=0;C<6;C++){v.fillStyle=C%2?K:"#ffd27a";v.fillRect(-52+C*19,-14,12,12)}
      v.fillStyle="#2a1719";v.fillRect(-52,10,104,8);
    }
    v.restore();
  }
  function renderBooth(){
    let h=_("boothParts"),g=t.booth??{};
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    let v=boothBonusPct(g),K=boothParts.reduce((E,A)=>E+A.bonus*boothMaxLevel,0);
    _("boothBonusNow").textContent="+"+v+"%";
    _("boothBonusMax").textContent="+"+K+"%";
    _("boothLevels").textContent=boothParts.reduce((E,A)=>E+boothLevel(g,A.id),0)+" / "+boothParts.length*boothMaxLevel;
    updatePowerHeader(!1);
    let multNow=totalCreditMult(t);
    let B=boothParts.map((E,bIdx)=>{
      let A=boothLevel(g,E.id),Z=boothUpgradeCost(E.id,A),C=document.createElement("article"),bRar=boothRarity(A);
      C.className="boothPart";
      C.dataset.part=E.id;
      C.dataset.level=A;
      C.dataset.idx=bIdx;
      C.dataset.rarity=bRar.id;
      C.style.setProperty("--tone",E.color);
      let $=Array.from({length:boothMaxLevel},(j,D)=>'<i class="'+(D<A?"on":"")+'"></i>').join("");
      let q=Z==null?"MAX LEVEL":t.credits>=Z?"UPGRADE \u00B7 "+jt(Z)+" CR":jt(Z-t.credits)+" MORE CR";
      let multNext=A<boothMaxLevel?totalCreditMult(t,{boothUp:E.id}):multNow;
      let prevLine=A<boothMaxLevel?'<span class="boothMultPrev">CR ×'+multNow.toFixed(2)+' → ×'+multNext.toFixed(2)+' · +45 PWR</span>':'<span class="boothMultPrev">★ MAXED · MYTHIC RIG</span>';
      C.innerHTML='<canvas aria-hidden="true" width="220" height="130"></canvas><div class="boothPartText"><b>'+E.name+' <span class="cardRarity">'+bRar.label+'</span></b><span class="boothLevel">LEVEL '+A+" / "+boothMaxLevel+" \u00B7 "+E.levels[A]+'</span><span class="boothPips" aria-hidden="true"></span><span class="boothBonus">+'+E.bonus+"% CREDITS PER LEVEL \u00B7 NOW +"+E.bonus*A+'%</span>'+prevLine+'<small>'+E.info+'</small></div><button type="button" class="boothBuy"'+(Z==null||t.credits<Z?" disabled":"")+'>'+q+"</button>";
      C.querySelector("b").title=E.name;
      C.querySelector(".boothPips").innerHTML=$;
      C.querySelector(".boothPips").setAttribute("aria-label","Level "+A+" of "+boothMaxLevel);
      boothIcon(C.querySelector("canvas"),E);
      C.querySelector(".boothBuy").onclick=()=>{
        if(t.upgradeBooth(E.id)){
          s();
          renderBooth();
          updatePowerHeader(!0);
          let upCard=h.querySelector('[data-part="'+E.id+'"]');
          if(upCard){
            let newLv=boothLevel(t.booth,E.id);
            upCard.classList.add("upgrading");
            spawnEquipFx(upCard,"upgrade","LEVEL "+newLv+"!",boothRarity(newLv),p());
            setTimeout(()=>upCard.classList.remove("upgrading"),800);
            upCard.querySelector(".boothBuy")?.focus({preventScroll:true});
          }
        }
      };
      return C
    });
    h.replaceChildren(...B);
  }
  function L(h,g=h?.kind??o?.kind??"deck",v=1){
    boothView(false);cosmeticsView(false);boostersView(false);
    let K=Ut[g];
    o=h??d[g]??K.find(B=>Zt(t,B)==="ready")??K.find(B=>!t.owns(B.id))??K.find(B=>Zt(t,B)==="equipped")??K[0],T(v),l.scrollTop=0,w();
    if(mobileStore.matches){_("shopPanel").scrollTop=0;requestAnimationFrame(showActiveCategory);}
  }
  for(let h of f)h.onclick=()=>{
    if(h.dataset.category==="booth"){
      boothView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    if(h.dataset.category==="cosmetics"){
      cosmeticsView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    if(h.dataset.category==="boosters"){
      boostersView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    boothView(false);cosmeticsView(false);boostersView(false);
    let g=f.findIndex(v=>v.dataset.category===o.kind);
    h.dataset.category!==o.kind&&(L(null,h.dataset.category,f.indexOf(h)>g?1:-1),b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380))
  };
  let lastMobileCategory=_("categories").querySelector('button[aria-pressed="true"]')?.dataset.category||"";
  _("categories").addEventListener("click",ev=>{
    let tab=ev.target.closest("button[data-category]");
    if(!tab||!mobileStore.matches)return;
    if(lastMobileCategory!==tab.dataset.category)_("shopPanel").scrollTop=0;
    lastMobileCategory=tab.dataset.category;
    showActiveCategory();
  });
  return _("shopAction").onclick=()=>{
    let h=o,g=t.owns(h.id),boughtNow=!1;
    if(g){
      if(h.kind==="track")return e(h.id);
      t.equip(h.id)
    }else{
      boughtNow=t.buy(h.id);
      if(boughtNow&&h.kind==="track")a(h.id);
    }
    s(),T(0,t.owns(h.id)&&(g?"equip":"purchase")),w(),updatePowerHeader(!0);
    if(boughtNow)spawnEquipFx(_("preview"),"purchase","ACQUIRED!",gearRarity(h),p());
    else if(g&&h.kind!=="track")spawnEquipFx(_("preview"),"equip","EQUIPPED!",gearRarity(h),p());
  },{open:L,refresh:T,frame:x}
}
var Q=t=>document.getElementById(t),tt=(t,e)=>{
  Q(t).textContent=e
},Rt=t=>t.toLocaleString("en-US"),A0={artist:["DJ PROFILE","VOLTAGE"],shop:["STORE","VOLTAGE"],board:["LEADERBOARDS","TOP 10 ON THIS DEVICE"],daily:["DAILY REWARDS","VOLTAGE"],career:["DJ CAREER","ROAD TO LEGEND"]};
function Zs({profile:t,discs:e,playable:n,refreshLibrary:s,bought:a,show:o,start:i,library:r,showcase:l,settings:c,tracks:f,selection:d,color:u,busy:p}){
  let S=Us({profile:t,library:r,discs:e,sync:L,bought:a}),b=Object.values(Ut).flat(),m=()=>we.find(M=>!t.owns(M.id));
  function y(M){
    return M.name+" \xB7 "+(t.fame<M.fame?Rt(M.fame-t.fame)+" MORE FAME":Rt(M.credits)+" CREDITS")+"  \u203A"
  }
  let x=Q("nameHint").textContent;
  function k(M){
    Q("playerName").setAttribute("aria-invalid",String(M)),tt("nameHint",M?"Enter a DJ name to save your profile.":x)
  }
  let T=f.map(M=>[M.id,M.title]),w="",P=0;
  function L(){
    t.refresh(),tt("nickname",t.name),tt("level","LVL "+t.level),Q("levelFill").style.width=t.levelProgress/t.levelSize*100+"%",tt("credits",Rt(t.credits)),tt("fame",Rt(t.fame));
    let M=b.filter(J=>Zt(t,J)==="ready").length;
    Q("readyCount").hidden=!M,tt("readyCount",M),tt("gemCount",Rt(t.gems)),Q("creditButton").setAttribute("aria-label",Rt(t.credits)+" credits. Earn more"),Q("gemButton").setAttribute("aria-label",Rt(t.gems)+" gems. Earn more"),Q("alertDot").hidden=!t.canClaim,Q("dailyButton").classList.toggle("claimed",!t.canClaim),Q("dailyButton").setAttribute("aria-label",t.canClaim?"Daily rewards available":"Daily rewards claimed");
    let cr=t.careerInfo,crNext=CAREER_RANKS[cr.id]||null,crProg=crNext?careerRankProgress(t,crNext.id):null;
    let pill=Q("careerPill");
    if(pill){pill.style.setProperty("--rk-col",cr.color);pill.style.setProperty("--rk-glow",cr.glow);pill.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.name+"</span>"}
    let btnRank=Q("careerBtnRank"),btnPct=Q("careerBtnPct"),openCr=Q("openCareer");
    if(openCr){openCr.style.setProperty("--rk-col",cr.color);openCr.style.setProperty("--rk-glow",cr.glow)}
    if(btnRank)btnRank.textContent=cr.name.toUpperCase();
    if(btnPct)btnPct.textContent=crNext?("RANK "+cr.id+"/10 · "+crProg.overallPct+"% NEXT"):"RANK 10/10 · MAX";
    let hudRk=Q("hudRank");
    if(hudRk){hudRk.style.setProperty("--rk-col",cr.color);hudRk.style.setProperty("--rk-glow",cr.glow);hudRk.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.short+"</span>"}
    let V=k0.find(J=>J.id===t.equipped);
    u(V,t.deck,t.hand)
  }
  function h(M,V){
    if(!p()){
      w=M,L(),Q("lounge").dataset.tab=M,o("lounge");
      for(let J in A0)Q(J+"Panel").hidden=M!==J;
      tt("panelTitle",A0[M][0]),tt("panelTag",A0[M][1]),M==="artist"&&(g(),Q("playerName").value=t.name,k(!1)),M==="board"&&(P=T.findIndex(J=>J[0]===d()),B()),M==="shop"&&S.open(V),M==="daily"&&K(),M==="career"&&(renderCareerPanel(t),Q("careerPanel").scrollTop=0)
    }
  }
  function g(){
    tt("passName",t.name),tt("profileLV","LEVEL "+t.level),tt("profileXP",Rt(t.xp)+" XP  ·  "+Rt(t.fame)+" FAME"),document.querySelector(".xpTrack i").style.width=t.levelProgress/t.levelSize*100+"%";
    let M=we.filter(J=>t.owns(J.id)).length;
    tt("collection",M+" / "+we.length+" TRACKS  \xB7  "+(t.owned.length-M)+" / "+(b.length-we.length)+" STYLES");
    let challenges=t.challenges??{perfectHits:0,fullCombos:0,trackTrophies:0};
    tt("challengePerfect",Math.min(challenges.perfectHits,100)+" / 100");
    tt("challengeCombos",Math.min(challenges.fullCombos,5)+" / 5");
    tt("challengeTrophies",Math.min(challenges.trackTrophies,10)+" / 10");
    Q("challengePerfectFill").style.width=Math.min(challenges.perfectHits/100*100,100)+"%";
    Q("challengeCombosFill").style.width=Math.min(challenges.fullCombos/5*100,100)+"%";
    Q("challengeTrophiesFill").style.width=Math.min(challenges.trackTrophies/10*100,100)+"%";
    let cr=t.careerInfo,crNext=CAREER_RANKS[cr.id]||null,crProg=crNext?careerRankProgress(t,crNext.id):null;
    let pRank=Q("passRank");
    if(pRank){pRank.style.setProperty("--rk-col",cr.color);pRank.style.setProperty("--rk-glow",cr.glow);pRank.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.name+" · "+(t.career.activeTitle||cr.title)+"</span>"}
    let profCrBtn=Q("openCareerFromProfile");
    if(profCrBtn){
      profCrBtn.style.setProperty("--rk-col",cr.color);
      profCrBtn.innerHTML=crNext
        ?("<span>CAREER · <b>"+cr.name+"</b> → "+crNext.name+"</span><b>"+crProg.overallPct+"% ›</b>")
        :("<span>CAREER · <b>VOLTAGE LEGEND</b></span><b>10 / 10 ›</b>");
      profCrBtn.onclick=()=>h("career");
    }
    let V=m();
    tt("careerGoal",V?"NEXT  \xB7  "+y(V):"ALL TRACKS OWNED  \u203A"),Q("careerGoal").onclick=()=>V?h("shop",V):r()
  }
  function v(){
    w="",L(),o("menu")
  }
  Q("panelBack").onclick=v,Q("player").onclick=()=>h("artist"),Q("playerName").oninput=()=>k(!1),Q("artistPanel").onsubmit=M=>{
    M.preventDefault(),t.rename(Q("playerName").value)?v():(Q("playerName").value="",k(!0),Q("playerName").focus())
  },Q("menuPlay").onclick=()=>i(n()),Q("menuSettings").onclick=c,Q("openLibrary").onclick=()=>r(),Q("openStore").onclick=Q("rewardStore").onclick=()=>h("shop"),Q("openRanks").onclick=()=>h("board"),Q("openCareer")&&(Q("openCareer").onclick=()=>h("career")),window.addEventListener("voltage:openCareer",()=>h("career")),Q("dailyButton").onclick=Q("storeDaily").onclick=Q("creditButton").onclick=Q("gemButton").onclick=()=>h("daily");
  function K(M=!1){
    let V=t.canClaim;
    Q("dailyPanel").dataset.claimed=String(!V),Q("dailyPanel").classList.toggle("justClaimed",M),(()=>{let dr=dailyBonusFor(t);tt("dailyCredits","+"+Rt(dr.credits));tt("dailyGems","+"+dr.gems);})(),Q("claim").hidden=!V,Q("tradeGems").hidden=!t.gems,tt("tradeGems","TRADE "+Rt(t.gems)+(t.gems===1?" GEM":" GEMS")+" FOR "+Rt(t.gems*v0)+" CREDITS"),Q("rewardStore").className=V?"link":"primary",tt("dailyStatus",V?"Collect your bonus once a day.":(M?"Rewards collected! ":"Already collected. ")+"Come back tomorrow."),tt("panelTag",V?"READY TO CLAIM":"CLAIMED TODAY")
  }
  Q("claim").onclick=()=>{
    let M=t.claim();
    L(),K(!!M)
  },Q("tradeGems").onclick=()=>{
    let M=t.exchange();
    L(),K(),M&&tt("dailyStatus","+"+Rt(M)+" credits added to your balance.")
  };
  function B(){
    let[M,V]=T[P];
    tt("boardAction",t.owns(M)?"PLAY TRACK":"VIEW IN LIBRARY"),Q("playBoard").querySelector("use").setAttribute("href",t.owns(M)?"#play":"#notesIcon"),tt("boardTitle",V.toUpperCase());
    let J=f[P];
    tt("boardMeta",J.genre.toUpperCase()+" \xB7 "+J.bpm+" BPM");
    let N=Q("boardVinyl").getContext("2d");
    N.clearRect(0,0,160,160),N.drawImage(e[P],0,0,160,160);
    let X=Q("boardPanel");
    X.dataset.track!==M&&(X.dataset.track=M,X.classList.toggle("alternateSide"));
    let q=t.runs.filter(D=>D.mode===M),j=Q("leaderList");
    j.replaceChildren(),j.hidden=!q.length,Q("noScores").hidden=q.length>0;
    for(let[D,st]of q.entries()){
      let vt=document.createElement("div");
      vt.style.setProperty("--place",D);
      for(let Kt of[String(D+1).padStart(2,"0"),st.name,(st.precision*100).toFixed(1)+"%",Rt(st.score)]){
        let At=document.createElement("span");
        At.textContent=Kt,vt.append(At)
      }
      j.append(vt)
    }
    j.scrollTop=0
  }
  let $=M=>{
    P=(P+M+T.length)%T.length,B()
  };
  Q("nextBoard").onclick=()=>$(1),Q("prevBoard").onclick=()=>$(-1),xe(Q("boardPanel").querySelector(".boardAlbum"),$),Q("playBoard").onclick=()=>{
    let M=T[P][0];
    t.owns(M)?i(M):r(M)
  };
  let C=[["LOWLINE","DEMO",l],[Mt.length+" TRACKS","SUBSHIFT",()=>r()],["DJ SETS","IN STORE",()=>h("shop")]],E=0;
  function A(M){
    E=(E+M+C.length)%C.length;
    let[V,J,N]=C[E];
    Q("news").dataset.item=E,tt("newsTop",V),tt("newsBottom",J);
    for(let[X,q]of[...Q("newsDots").children].entries())q.classList.toggle("on",X===E);
    Q("readNews").onclick=N
  }
  Q("prevNews").onclick=()=>A(-1),Q("nextNews").onclick=()=>A(1),A(0);
  function Z(){
    let M=Q("stage").dataset.screen;
    M!=="menu"&&M!=="lounge"&&M!=="home"||(L(),M==="home"&&s(),M==="lounge"&&(w==="daily"&&K(),w==="board"&&B(),w==="shop"&&S.refresh(),w==="artist"&&g(),w==="career"&&renderCareerPanel(t)))
  }
  return window.addEventListener("focus",Z),window.addEventListener("storage",M=>{
    (!M.key||M.key==="voltage.profile.v1")&&Z()
  }),document.addEventListener("visibilitychange",()=>{
    document.hidden||Z()
  }),setInterval(()=>{
    !document.hidden&&t.canClaim===Q("alertDot").hidden&&Z()
  },3e4),L(),{close:v,sync:L,frame(M,V){
    w==="shop"&&S.frame(M,V)
  },activeBoosters(){return t.activeHudBoosters()},hasShield(){return boosterCount(t.boosters,"combo_shield")>0},finish(M,V,J0){
    let J=t.finish({mode:M,score:V.score,precision:V.precision,best:V.best,difficulty:J0,perfectHits:V.counts?.[3]??0,fullCombo:!!V.oneTake,shieldsUsed:V.shieldsUsed||0});
    s();
    (()=>{let boothLine=Q("boothEarned");if(boothLine){boothLine.hidden=!J.boothBonus;boothLine.textContent=J.boothBonus?"BOOTH BONUS +"+J.boothBonus+"%  →  +"+J.boothCredits+" CREDITS":""}let styleLine=Q("styleEarned");if(styleLine){styleLine.hidden=!J.styleBonus;styleLine.textContent=J.styleBonus?"STYLE BONUS +"+J.styleBonus+"%  →  +"+J.styleCredits+" CREDITS":""}let boostLine=Q("boosterEarned");if(boostLine){let hasB=(J.boosterCredits||0)>0||J.xpBoosted||J.shieldUsed;boostLine.hidden=!hasB;boostLine.textContent=hasB?"BOOSTER +"+Rt(J.boosterCredits||0)+" CR"+(J.boosterLines?.length?"  ·  "+J.boosterLines.join(" · "):"")+(J.xpBoosted?"  ·  2× XP":""):""}let cLine=Q("careerEarned");if(cLine){cLine.hidden=!J.careerBonus;cLine.textContent=J.careerBonus?"CAREER PERK +"+J.careerBonus+"%  →  +"+Rt(J.careerCredits||0)+" CREDITS":""}let cpCard=Q("careerProgressCard");if(cpCard){let cp=J.careerProgress;cpCard.hidden=!cp||!J.fame;if(cp&&J.fame){cpCard.style.setProperty("--rk-col",cp.color);cpCard.style.setProperty("--rk-glow",cp.glow);cpCard.innerHTML='<div class="cpTop"><span>'+(cp.isMax?"CAREER MAX RANK":"NEXT RANK · "+cp.rankName)+'</span><b>'+cp.overallPct+'% ›</b></div><div class="cpBar"><i style="width:'+cp.overallPct+'%"></i></div><div class="cpDelta">'+(J.careerDelta||"")+'</div>';cpCard.onclick=()=>h("career")}}})(),Q("earned").hidden=!J.fame,tt("earned","+"+J.credits+" CREDITS  \xB7  +"+J.xp+" XP  \xB7  +"+J.fame+" FAME"+(J.gems?"  \xB7  +1 GEM":""));
    let N=J.newItems.find(X=>X.kind==="track")??J.newItems[0]??m();
    if(Q("nextUnlock").hidden=!N||!J.fame,N&&J.fame){
      let X=J.newItems.length-1;
      tt("nextUnlock",J.newItems.length?"NEW IN STORE  \xB7  "+N.name.toUpperCase()+(X>0?"  +"+X:"")+"  \u203A":"NEXT TRACK  \xB7  "+y(N)),Q("nextUnlock").onclick=()=>h("shop",N)
    }
    return J
  }}
}
var Js="assets/textures/disc-atlas.webp";
function Vs(t,e,n){
  function s(){
    let r=document.createElement("canvas");
    return r.className="disc",r.setAttribute("aria-hidden","true"),r.width=r.height=352,r
  }
  let a=Mt.map((r,l)=>{
    let c=document.createElement("button");
    c.className="album",c.setAttribute("aria-label",r.title),c.onclick=()=>n(l),c.innerHTML=`<span class="jewel" aria-hidden="true"><i class="tray"></i><i class="hinge"></i><i class="hub"></i><i class="lid"></i></span><span class="caption"><small>${String(l+1).padStart(2,"0")}</small>${r.title}</span><span class="trackTrophies" aria-label="Track trophies" hidden><i data-difficulty="Easy" title="Easy trophy"></i><i data-difficulty="Normal" title="Normal trophy"></i><i data-difficulty="Hard" title="Hard trophy"></i></span>`;
    let f=s();
    return c.firstChild.children[0].after(f),t.append(c),f
  }),o=s();
  e.prepend(o);
  let i=new Image;
  function drawSynthDisc(canvas,track,idx){
    let d=canvas.getContext("2d"),col=track.color||"#ff392d";
    d.save();
    d.beginPath(),d.arc(176,176,175,0,Math.PI*2),d.moveTo(196,176),d.arc(176,176,20,0,Math.PI*2),d.clip("evenodd");
    let bg=d.createRadialGradient(176,176,24,176,176,176);
    bg.addColorStop(0,"#18131d");bg.addColorStop(.38,"#0d0a12");bg.addColorStop(.78,"#15101b");bg.addColorStop(1,"#08060c");
    d.fillStyle=bg;d.fillRect(0,0,352,352);
    // Concentric vinyl grooves
    for(let r=42;r<170;r+=5.5){
      d.beginPath();d.arc(176,176,r,0,Math.PI*2);
      d.strokeStyle=r%11<5.5?"rgba(255,255,255,.065)":"rgba(0,0,0,.35)";
      d.lineWidth=1.2;d.stroke();
    }
    // Holographic neon sheen wedges
    d.save();d.translate(176,176);d.rotate((idx-10)*.62);
    for(let w=0;w<2;w++){
      d.beginPath();d.moveTo(0,0);d.arc(0,0,172,w*Math.PI-.28,w*Math.PI+.38);d.closePath();
      let sg=d.createRadialGradient(0,0,28,0,0,172);
      sg.addColorStop(0,col+"55");sg.addColorStop(.65,col+"24");sg.addColorStop(1,"transparent");
      d.fillStyle=sg;d.fill();
    }
    // Geometric emblem ring
    let sides=3+((idx-10)%6);
    if((track.tier||2)>=4){
      d.save();d.translate(176,176);d.rotate((idx-30)*.39);
      d.strokeStyle="#ffffffcc";d.lineWidth=1.8;
      for(let k=0;k<12;k++){
        let ang=k*Math.PI/6;
        d.beginPath();d.moveTo(Math.cos(ang)*72,Math.sin(ang)*72);d.lineTo(Math.cos(ang)*146,Math.sin(ang)*146);d.stroke();
      }
      d.beginPath();d.arc(0,0,136,0,Math.PI*2);d.strokeStyle=col;d.lineWidth=2.6;d.stroke();
      d.restore();
    }
    if((track.tier||2)>=3){
      // Tier 3: extra orbit rings and a counter-rotated star so covers stay distinct from tier 2.
      d.save();d.translate(176,176);d.rotate(-(idx-20)*.47);
      d.strokeStyle=col+"cc";d.lineWidth=1.6;
      for(let ring=0;ring<3;ring++){d.beginPath();d.arc(0,0,86+ring*14,ring*.7,ring*.7+Math.PI*1.35);d.stroke();}
      d.beginPath();
      for(let k=0;k<10;k++){
        let ang=-Math.PI/2+k*Math.PI/5;
        let rad=k%2?46:92;
        let px=Math.cos(ang)*rad,py=Math.sin(ang)*rad;
        k===0?d.moveTo(px,py):d.lineTo(px,py);
      }
      d.closePath();d.strokeStyle="#ffffffaa";d.lineWidth=1.4;d.stroke();
      d.restore();
    }
    d.beginPath();
    for(let k=0;k<=sides;k++){
      let ang=k*Math.PI*2/sides;
      let px=Math.cos(ang)*118,py=Math.sin(ang)*118;
      k===0?d.moveTo(px,py):d.lineTo(px,py);
    }
    d.strokeStyle=col+"99";d.lineWidth=2.5;d.stroke();
    d.restore();
    // Center record label with track color & typography
    d.beginPath();d.arc(176,176,68,0,Math.PI*2);
    let lg=d.createRadialGradient(160,158,6,176,176,68);
    lg.addColorStop(0,col);lg.addColorStop(1,"#1c0d16");
    d.fillStyle=lg;d.fill();
    d.lineWidth=3;d.strokeStyle="#ffffff44";d.stroke();
    d.fillStyle="#09070d";d.font="900 16px system-ui,sans-serif";d.textAlign="center";
    d.fillText(track.title,176,144);
    d.fillStyle="#fff";d.font="700 11px system-ui,sans-serif";
    d.fillText(((track.tier||1)===1?"CHILL":track.tier>=4?"APEX T4":"TIER "+(track.tier||2))+" · "+track.bpm+" BPM",176,222);
    d.restore();
  }
  a.forEach((r,l)=>{if(l>=10)drawSynthDisc(r,Mt[l],l);});
  return i.onload=()=>{
    a.forEach((r,l)=>{
      if(l>=10)return;
      let c=[185,542,898][l%3],f=[185,545,905,1265][Math.floor(l/3)],d=r.getContext("2d");
      d.beginPath(),d.arc(176,176,175,0,Math.PI*2),d.moveTo(196,176),d.arc(176,176,20,0,Math.PI*2),d.clip("evenodd"),d.drawImage(i,c-176,f-176,352,352,0,0,352,352)
    }),o.getContext("2d").drawImage(a[0],0,0)
  },i.src=Js,a
}
