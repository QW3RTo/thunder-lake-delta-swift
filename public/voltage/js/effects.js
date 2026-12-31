(() => {
  const stage = document.getElementById("stage");
  if (!stage) return;

  let lastScreen = stage.dataset.screen || "";
  let activeVictory = null;
  let lastVictoryDetail = null;

  const fmt = (n) => Math.round(Number(n) || 0).toLocaleString("en-US");
  const xpForLevel = (lvl) => {
    const k = Math.max(0, (lvl | 0) - 1);
    return 120 + k * 45 + k * k * 8;
  };
  const isReduced = (detail) =>
    !!detail?.reduce ||
    stage.hasAttribute("data-reduce") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const allowFlashes = (detail) => (detail?.flashes ?? 100) > 0;

  const addConfetti = (reduced) => {
    if (reduced) return;
    const layer = document.createElement("div");
    layer.className = "fx-confetti";
    const colors = ["#ffffff", "#ffcf78", "#ff4b32", "#ffe888"];
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("i");
      const angle = (Math.PI * 2 * i) / 30 + Math.random() * 0.2;
      const distance = 120 + Math.random() * 210;
      const x0 = Math.cos(angle) * 20;
      const y0 = Math.sin(angle) * 14 - 12;
      particle.style.setProperty("--fx-color", colors[i % colors.length]);
      particle.style.setProperty("--fx-delay", (Math.random() * 0.14).toFixed(3) + "s");
      particle.style.setProperty("--fx-x0", x0.toFixed(1) + "px");
      particle.style.setProperty("--fx-y0", y0.toFixed(1) + "px");
      particle.style.setProperty("--fx-x", (Math.cos(angle) * distance).toFixed(1) + "px");
      particle.style.setProperty("--fx-y", (Math.sin(angle) * distance + 190).toFixed(1) + "px");
      particle.style.setProperty("--fx-r", Math.round((Math.random() - 0.5) * 720) + "deg");
      layer.append(particle);
    }
    stage.append(layer);
    window.setTimeout(() => layer.remove(), 1650);
  };

  const showLoseTransition = () => {
    const overlay = document.createElement("div");
    overlay.className = "fx-transition lose";
    overlay.innerHTML = "<strong>SIGNAL LOST</strong><small>THE NIGHT ISN'T OVER</small>";
    stage.append(overlay);
    window.setTimeout(() => overlay.remove(), 2250);
  };

  // === Redesigned Animated Victory Screen ===
  const showVictory = (detail) => {
    if (activeVictory) activeVictory.destroy();
    const award = detail?.award || {};
    const reduced = isReduced(detail);
    const flashes = allowFlashes(detail);
    const scoreFinal = Math.round(detail?.score || 0);
    const accFinal = (Number(detail?.precision || 0) * 100);
    const comboFinal = Math.round(detail?.best || 0);
    const creditsFinal = Math.round(award.credits || 0);
    const boothBonus = Math.round(award.boothBonus || 0);
    const boothCredits = Math.round(award.boothCredits || 0);
    const styleBonus = Math.round(award.styleBonus || 0);
    const styleCredits = Math.round(award.styleCredits || 0);
    const careerBonus = Math.round(award.careerBonus || 0);
    const careerCredits = Math.round(award.careerCredits || 0);
    const boosterCredits = Math.max(0, Number(award.boosterCredits) || 0);
    const boosterLines = Array.isArray(award.boosterLines) ? award.boosterLines : [];
    const xpBoosted = !!award.xpBoosted;
    const trackMult = Number(award.trackMult || 1);
    const diffMult = Number(award.diffMult || 1);
    const gemsFinal = Math.round(award.gems || 0);
    const xpFinal = Math.round(award.xp || 0);
    const levelBefore = award.levelBefore || 1;
    const levelAfter = award.levelAfter || levelBefore;
    const progBefore = award.levelProgressBefore || 0;
    const sizeBefore = award.levelSizeBefore || xpForLevel(levelBefore);
    const progAfter = award.levelProgressAfter || 0;
    const sizeAfter = award.levelSizeAfter || xpForLevel(levelAfter);
    const leveledUp = levelAfter > levelBefore;

    const el = document.createElement("div");
    el.id = "victoryOverlay";
    el.className = "fx-victory";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Set complete rewards");

    const titleText = detail?.practice ? "PRACTICE COMPLETE" : "SET COMPLETE";
    const kickerText = ((detail?.track || "VOLTAGE") + " · " + (detail?.difficulty || "NORMAL")).toUpperCase();
    const gradeBadge = (detail?.oneTake ? "ONE TAKE · " : "") + (detail?.grade || detail?.rank || "CLEARED");

    el.innerHTML =
      '<div class="vx-flash" aria-hidden="true"></div>' +
      '<div class="vx-shell">' +
        '<div class="vx-head">' +
          '<span class="vx-kicker">' + kickerText + '</span>' +
          '<h2 class="vx-title">' + titleText + '</h2>' +
          '<span class="vx-grade">' + gradeBadge + '</span>' +
        '</div>' +
        '<div class="vx-stats">' +
          '<div class="vx-stat"><small>SCORE</small><b data-vx="score">0</b></div>' +
          '<div class="vx-stat"><small>ACCURACY</small><b data-vx="acc">0.0%</b></div>' +
          '<div class="vx-stat"><small>BEST COMBO</small><b data-vx="combo">0×</b></div>' +
        '</div>' +
        '<div class="vx-rewards">' +
          '<div class="vx-card credits">' +
            '<span class="vx-card-label">CREDITS EARNED</span>' +
            '<strong class="vx-card-val" data-vx="credits">+0</strong>' +
            ((trackMult > 1 || diffMult > 1)
              ? '<span class="vx-mult-line">' + (trackMult > 1 ? trackMult.toFixed(2).replace(/0$/, '') + '× TRACK' : '') + (trackMult > 1 && diffMult > 1 ? ' · ' : '') + (diffMult > 1 ? diffMult + '× ' + (detail?.difficulty || '').toUpperCase() : '') + '</span>'
              : '') +
            (boothBonus > 0
              ? '<span class="vx-booth-line">BOOTH BONUS +' + boothBonus + '% → +' + fmt(boothCredits) + ' CR</span>'
              : '') +
            (styleBonus > 0
              ? '<span class="vx-style-line">STYLE BONUS +' + styleBonus + '% → +' + fmt(styleCredits) + ' CR</span>'
              : '') +
            (careerBonus > 0
              ? '<span class="vx-style-line">CAREER PERK +' + careerBonus + '% → +' + fmt(careerCredits) + ' CR</span>'
              : '') +
            (boosterCredits > 0
              ? '<span class="vx-booster-line">BOOSTER +' + fmt(boosterCredits) + ' CR' + (boosterLines.length ? ' · ' + boosterLines.slice(0, 2).join(' · ') : '') + '</span>'
              : '') +
            (gemsFinal > 0 ? '<span class="vx-gem-badge">+' + gemsFinal + ' GEM</span>' : '') +
          '</div>' +
          '<div class="vx-card xp">' +
            '<span class="vx-card-label">XP GAINED</span>' +
            '<strong class="vx-card-val" data-vx="xp">+0 XP</strong>' +
            (xpBoosted ? '<span class="vx-booster-line">2× XP OVERDRIVE</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="vx-pixel-box">' +
          '<div class="vx-levelup-banner idle" data-vx="banner">PROGRESS</div>' +
          '<div class="vx-exp-meta">' +
            '<span class="vx-lvl-now" data-vx="lvl">LVL ' + levelBefore + '</span>' +
            '<span data-vx="ratio">' + fmt(progBefore) + ' / ' + fmt(sizeBefore) + ' XP</span>' +
          '</div>' +
          '<div class="vx-exp-row">' +
            '<span class="vx-exp-tag">EXP</span>' +
            '<div class="vx-exp-bar"><div class="vx-exp-fill" data-vx="fill"></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="vx-footer">' +
          '<button type="button" class="vx-continue" data-vx="continue">CONTINUE</button>' +
          '<span class="vx-tap-hint" data-vx="hint">TAP TO SKIP</span>' +
        '</div>' +
      '</div>';

    stage.append(el);

    const q = (k) => el.querySelector('[data-vx="' + k + '"]');
    const statsEl = el.querySelector(".vx-stats");
    const rewardsEl = el.querySelector(".vx-rewards");
    const pixelEl = el.querySelector(".vx-pixel-box");
    const flashEl = el.querySelector(".vx-flash");
    const fillEl = q("fill");
    const bannerEl = q("banner");
    const lvlEl = q("lvl");
    const ratioEl = q("ratio");
    const continueBtn = q("continue");
    const hintEl = q("hint");

    let rafId = 0;
    let finished = false;
    let closed = false;
    const timers = [];
    const after = (ms, fn) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const setBar = (pct) => {
      const clamped = Math.max(0, Math.min(100, pct));
      fillEl.style.width = clamped.toFixed(2) + "%";
      fillEl.classList.toggle("full", clamped >= 99.5);
    };

    const triggerLevelUpMoment = (newLvl) => {
      bannerEl.className = "vx-levelup-banner active";
      bannerEl.textContent = "LEVEL UP!";
      lvlEl.textContent = "LVL " + newLvl;
      if (flashes) {
        flashEl.classList.remove("pop");
        void flashEl.offsetWidth;
        flashEl.classList.add("pop");
      }
      if (!reduced) {
        el.classList.remove("shaking");
        void el.offsetWidth;
        el.classList.add("shaking");
        addConfetti(false);
      }
    };

    const markDone = (instant) => {
      if (finished) return;
      finished = true;
      if (instant) el.classList.add("vx-skipped");
      cancelAnimationFrame(rafId);
      for (const id of timers) clearTimeout(id);
      timers.length = 0;
      statsEl.classList.add("show");
      rewardsEl.classList.add("show");
      pixelEl.classList.add("show");
      q("score").textContent = fmt(scoreFinal);
      q("acc").textContent = accFinal.toFixed(1) + "%";
      q("combo").textContent = comboFinal + "×";
      q("credits").textContent = "+" + fmt(creditsFinal);
      q("xp").textContent = "+" + fmt(xpFinal) + " XP";
      lvlEl.textContent = "LVL " + levelAfter;
      ratioEl.textContent = fmt(progAfter) + " / " + fmt(sizeAfter) + " XP";
      setBar(sizeAfter > 0 ? (progAfter / sizeAfter) * 100 : 0);
      if (leveledUp) {
        bannerEl.className = "vx-levelup-banner active";
        bannerEl.textContent = "LEVEL UP!";
      } else {
        bannerEl.className = "vx-levelup-banner idle";
        bannerEl.textContent = xpFinal > 0 ? "+" + fmt(xpFinal) + " EXP EARNED" : "SET COMPLETE";
      }
      continueBtn.classList.add("ready");
      hintEl.textContent = "TAP TO CONTINUE";
    };

    const close = () => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(rafId);
      for (const id of timers) clearTimeout(id);
      window.removeEventListener("keydown", onKey, true);
      el.classList.add("closing");
      window.setTimeout(() => {
        el.remove();
        if (Array.isArray(award.careerRankUps) && award.careerRankUps.length) {
          showCareerRankUp(award.careerRankUps, { reduce: reduced, flashes: detail?.flashes ?? 100 });
        }
      }, 290);
      if (activeVictory && activeVictory.el === el) activeVictory = null;
    };

    const onKey = (ev) => {
      if (ev.code === "Space" || ev.code === "Enter" || ev.code === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        if (!finished) markDone(true);
        else close();
      }
    };
    window.addEventListener("keydown", onKey, true);

    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!finished) markDone(true);
      else close();
    });
    continueBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      close();
    });

    activeVictory = {
      el,
      skip: markDone,
      destroy: () => {
        closed = true;
        cancelAnimationFrame(rafId);
        for (const id of timers) clearTimeout(id);
        window.removeEventListener("keydown", onKey, true);
        el.remove();
      },
    };

    // Initial bar state
    setBar(sizeBefore > 0 ? (progBefore / sizeBefore) * 100 : 0);

    // Build EXP segments (supports 0, 1, or multiple level-ups cleanly)
    const segments = [];
    if (xpFinal > 0) {
      let curLvl = levelBefore;
      let curProg = progBefore;
      while (curLvl < levelAfter) {
        const need = xpForLevel(curLvl);
        segments.push({ lvl: curLvl, from: curProg, to: need, size: need, levelUpAfter: curLvl + 1 });
        curLvl++;
        curProg = 0;
      }
      segments.push({ lvl: levelAfter, from: curProg, to: progAfter, size: sizeAfter, levelUpAfter: 0 });
    }

    const speed = reduced ? 0.45 : 1;
    const tStats = 420 * speed;
    const tStatsDur = 580 * speed;
    const tRew = 1040 * speed;
    const tRewDur = 680 * speed;
    const tBar = 1760 * speed;
    const segDur = (segments.length > 1 ? 620 : 820) * speed;
    const levelPause = 420 * speed;
    const startTs = performance.now();

    let lastLevelTriggered = levelBefore;

    const tick = (now) => {
      if (closed || finished) return;
      const elapsed = now - startTs;

      if (elapsed >= tStats) {
        statsEl.classList.add("show");
        const u = Math.min(1, (elapsed - tStats) / Math.max(1, tStatsDur));
        const ease = 1 - Math.pow(1 - u, 3);
        q("score").textContent = fmt(scoreFinal * ease);
        q("acc").textContent = (accFinal * ease).toFixed(1) + "%";
        q("combo").textContent = Math.round(comboFinal * ease) + "×";
      }

      if (elapsed >= tRew) {
        rewardsEl.classList.add("show");
        const u = Math.min(1, (elapsed - tRew) / Math.max(1, tRewDur));
        const ease = 1 - Math.pow(1 - u, 3);
        q("credits").textContent = "+" + fmt(creditsFinal * ease);
        q("xp").textContent = "+" + fmt(xpFinal * ease) + " XP";
      }

      if (elapsed >= tBar) {
        pixelEl.classList.add("show");
        if (!segments.length) {
          markDone();
          return;
        }
        let cursor = elapsed - tBar;
        let doneAll = true;
        for (let i = 0; i < segments.length; i++) {
          const seg = segments[i];
          if (cursor < segDur) {
            const u = Math.max(0, Math.min(1, cursor / Math.max(1, segDur)));
            const ease = 1 - Math.pow(1 - u, 2.4);
            const curXp = seg.from + (seg.to - seg.from) * ease;
            lvlEl.textContent = "LVL " + seg.lvl;
            ratioEl.textContent = fmt(curXp) + " / " + fmt(seg.size) + " XP";
            setBar((curXp / Math.max(1, seg.size)) * 100);
            doneAll = false;
            break;
          }
          cursor -= segDur;
          if (seg.levelUpAfter) {
            if (lastLevelTriggered < seg.levelUpAfter) {
              lastLevelTriggered = seg.levelUpAfter;
              setBar(100);
              ratioEl.textContent = fmt(seg.size) + " / " + fmt(seg.size) + " XP";
              triggerLevelUpMoment(seg.levelUpAfter);
            }
            if (cursor < levelPause) {
              doneAll = false;
              break;
            }
            cursor -= levelPause;
          }
        }
        if (doneAll) {
          markDone();
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!reduced) after(180, () => addConfetti(false));
    rafId = requestAnimationFrame(tick);
  };

  // === Big DJ Career Rank-Up Celebration Overlay ===
  const showCareerRankUp = (rankUps, opts = {}) => {
    if (!Array.isArray(rankUps) || !rankUps.length) return;
    const reduced = isReduced(opts);
    let idx = 0;
    const showNext = () => {
      if (idx >= rankUps.length) return;
      const rk = rankUps[idx++];
      const overlay = document.createElement("div");
      overlay.className = "cru-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Career Rank Up: " + rk.name);
      overlay.style.setProperty("--rk-col", rk.color || "#ffd166");
      overlay.style.setProperty("--rk-glow", rk.glow || "rgba(255,209,102,0.55)");

      const rewItems = [];
      let delay = 0.28;
      const pushRew = (txt) => {
        rewItems.push('<span class="cru-rewItem" style="--d:' + delay.toFixed(2) + 's">' + txt + '</span>');
        delay += 0.1;
      };
      if (rk.rewards?.credits > 0) pushRew("+" + fmt(rk.rewards.credits) + " CREDITS");
      if (rk.rewards?.gems > 0) pushRew("+" + fmt(rk.rewards.gems) + " GEMS");
      if (rk.rewards?.title) pushRew("TITLE: " + rk.rewards.title);
      if (rk.rewards?.cosmetic?.label) pushRew("★ " + rk.rewards.cosmetic.label);
      if (rk.rewards?.booster?.label) pushRew("⚡ " + rk.rewards.booster.label);
      if (rk.perk?.label) pushRew("PERK: " + rk.perk.label);

      overlay.innerHTML =
        (reduced ? "" : '<div class="cru-shockwave"></div><div class="cru-shockwave w2"></div>') +
        '<div class="cru-card">' +
          '<div class="cru-kicker">CAREER RANK UP!</div>' +
          '<div class="cru-emblemWrap">' + (rk.emblemHtml || "") + '</div>' +
          '<div class="cru-rankNum">RANK ' + rk.id + ' OF 10</div>' +
          '<h2 class="cru-rankName">' + rk.name + '</h2>' +
          '<p class="cru-flavor">' + (rk.flavor || "") + '</p>' +
          '<div class="cru-rewards">' + rewItems.join("") + '</div>' +
          '<div class="cru-actions">' +
            '<button type="button" class="cru-btn" data-act="career">VIEW CAREER</button>' +
            '<button type="button" class="cru-btn primary" data-act="next">' + (idx < rankUps.length ? "NEXT RANK" : "CONTINUE") + '</button>' +
          '</div>' +
        '</div>';

      let done = false;
      const dismiss = (openCareer) => {
        if (done) return;
        done = true;
        window.removeEventListener("keydown", onKey, true);
        overlay.classList.add("closing");
        window.setTimeout(() => {
          overlay.remove();
          if (openCareer) window.dispatchEvent(new CustomEvent("voltage:openCareer"));
          else showNext();
        }, 260);
      };
      const onKey = (ev) => {
        if (ev.code === "Space" || ev.code === "Enter" || ev.code === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          dismiss(false);
        }
      };
      window.addEventListener("keydown", onKey, true);
      overlay.querySelector('[data-act="next"]').addEventListener("click", (ev) => { ev.stopPropagation(); dismiss(false); });
      overlay.querySelector('[data-act="career"]').addEventListener("click", (ev) => { ev.stopPropagation(); dismiss(true); });
      overlay.addEventListener("click", (ev) => { if (ev.target === overlay) dismiss(false); });

      document.body.append(overlay);
      addConfetti(reduced);
    };
    showNext();
  };
  window.__voltageShowCareerRankUp = showCareerRankUp;

  // === Home Screen Retro Pixel EXP Bar Return Animation ===
  const playHomeXpAnimation = () => {
    const data = window.__voltageHomeXpAnim;
    if (!data || data.consumed || !(data.xp > 0)) return;
    data.consumed = true;

    const row = document.getElementById("levelRow");
    const lvlEl = document.getElementById("level");
    const fillEl = document.getElementById("levelFill");
    if (!row || !lvlEl || !fillEl) return;

    const reduced = isReduced({});
    const levelBefore = data.levelBefore || 1;
    const levelAfter = data.levelAfter || levelBefore;
    const progBefore = data.levelProgressBefore || 0;
    const sizeBefore = data.levelSizeBefore || xpForLevel(levelBefore);
    const progAfter = data.levelProgressAfter || 0;
    const sizeAfter = data.levelSizeAfter || xpForLevel(levelAfter);
    const leveledUp = levelAfter > levelBefore;

    // Show floating pixel "+N XP" pill below the bar
    row.querySelectorAll(".home-xp-pill").forEach((n) => n.remove());
    const pill = document.createElement("span");
    pill.className = "home-xp-pill" + (leveledUp ? " levelup" : "");
    pill.textContent = "+" + fmt(data.xp) + " XP" + (leveledUp ? " · LVL UP!" : "");
    row.style.position = "relative";
    row.append(pill);
    window.setTimeout(() => pill.remove(), 2500);

    // Start at pre-set level & progress
    row.classList.add("xp-animating");
    lvlEl.textContent = "LVL " + levelBefore;
    fillEl.style.width = ((progBefore / Math.max(1, sizeBefore)) * 100).toFixed(2) + "%";

    const segments = [];
    let curLvl = levelBefore, curProg = progBefore;
    while (curLvl < levelAfter) {
      const need = xpForLevel(curLvl);
      segments.push({ lvl: curLvl, from: curProg, to: need, size: need, up: curLvl + 1 });
      curLvl++;
      curProg = 0;
    }
    segments.push({ lvl: levelAfter, from: curProg, to: progAfter, size: sizeAfter, up: 0 });

    const segDur = reduced ? 320 : 680;
    const pauseDur = reduced ? 120 : 280;
    const startTs = performance.now() + 180;
    let bumped = levelBefore;

    const step = (now) => {
      if (stage.dataset.screen !== "menu") {
        row.classList.remove("xp-animating", "levelup-pulse");
        lvlEl.textContent = "LVL " + levelAfter;
        fillEl.style.width = ((progAfter / Math.max(1, sizeAfter)) * 100).toFixed(2) + "%";
        return;
      }
      if (now < startTs) {
        requestAnimationFrame(step);
        return;
      }
      let cursor = now - startTs;
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        if (cursor < segDur) {
          const u = Math.max(0, Math.min(1, cursor / segDur));
          const ease = 1 - Math.pow(1 - u, 2.5);
          const v = seg.from + (seg.to - seg.from) * ease;
          lvlEl.textContent = "LVL " + seg.lvl;
          fillEl.style.width = ((v / Math.max(1, seg.size)) * 100).toFixed(2) + "%";
          requestAnimationFrame(step);
          return;
        }
        cursor -= segDur;
        if (seg.up) {
          if (bumped < seg.up) {
            bumped = seg.up;
            lvlEl.textContent = "LVL " + seg.up;
            fillEl.style.width = "100%";
            row.classList.remove("levelup-pulse");
            void row.offsetWidth;
            row.classList.add("levelup-pulse");
          }
          if (cursor < pauseDur) {
            requestAnimationFrame(step);
            return;
          }
          cursor -= pauseDur;
        }
      }
      lvlEl.textContent = "LVL " + levelAfter;
      fillEl.style.width = ((progAfter / Math.max(1, sizeAfter)) * 100).toFixed(2) + "%";
      window.setTimeout(() => row.classList.remove("xp-animating", "levelup-pulse"), 450);
    };
    requestAnimationFrame(step);
  };

  window.addEventListener("voltage:victory", (ev) => {
    lastVictoryDetail = ev.detail || null;
  });

  const onScreenChange = () => {
    const screen = stage.dataset.screen || "";
    if (screen === "result" && lastScreen !== "result") {
      if (lastVictoryDetail) {
        const detail = lastVictoryDetail;
        lastVictoryDetail = null;
        showVictory(detail);
      }
    } else if (screen !== "result" && activeVictory) {
      activeVictory.destroy();
      activeVictory = null;
    }

    if (screen === "gameOver" && lastScreen !== "gameOver") {
      showLoseTransition();
    }

    if (screen === "menu" && lastScreen !== "menu") {
      window.setTimeout(playHomeXpAnimation, 120);
    }

    lastScreen = screen;
  };

  new MutationObserver(onScreenChange).observe(stage, {
    attributes: true,
    attributeFilter: ["data-screen"],
  });
})();
