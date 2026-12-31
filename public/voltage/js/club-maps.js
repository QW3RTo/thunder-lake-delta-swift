(() => {
  const profileKey = "voltage.profile.v1";
  const clubsKey = "voltage.clubs.v1";
  const clubs = [
    {
      id: "warehouse",
      name: "THE WAREHOUSE",
      district: "BASEMENT · ORIGINAL CLUB",
      layout: "Four-lane floor",
      description: "The original underground room. Your first night starts here.",
      fame: 0,
      credits: 0,
    },
    {
      id: "skyline",
      name: "SKYLINE DECK",
      district: "ROOFTOP · CITY LIGHTS",
      layout: "Open-air terraces",
      description: "A high-rise rooftop with stepped platforms above the city.",
      fame: 1800,
      credits: 12000,
    },
    {
      id: "tidal",
      name: "TIDAL VAULT",
      district: "COAST · GLASS DOME",
      layout: "Circular sound hall",
      description: "A ring-shaped room beneath the water, built around a central stage.",
      fame: 6500,
      credits: 48000,
    },
  ];
  const stage = document.getElementById("stage");
  const playButton = document.getElementById("menuPlay");
  if (!stage || !playButton) return;

  const readJson = (key) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };
  const readProfile = () => {
    let raw = null;
    let storageAvailable = true;
    try {
      raw = localStorage.getItem(profileKey);
    } catch {
      storageAvailable = false;
    }
    const profile = readJson(profileKey) ?? {};
    return {
      raw,
      storageAvailable,
      fame: Number.isSafeInteger(profile.fame ?? profile.totalXP) && (profile.fame ?? profile.totalXP) > 0
        ? profile.fame ?? profile.totalXP
        : 0,
      credits: Number.isSafeInteger(profile.credits) && profile.credits >= 0 ? profile.credits : 0,
      data: profile,
    };
  };
  const readClubs = () => {
    const saved = readJson(clubsKey);
    const owned = Array.isArray(saved?.owned)
      ? saved.owned.filter((id) => clubs.some((club) => club.id === id))
      : [];
    if (!owned.includes("warehouse")) owned.unshift("warehouse");
    const selected = owned.includes(saved?.selected) ? saved.selected : "warehouse";
    return { owned: [...new Set(owned)], selected };
  };
  let save = readClubs();
  let selected = save.selected;
  let bypassPlay = false;

  const picker = document.createElement("section");
  picker.id = "clubPicker";
  picker.hidden = true;
  picker.setAttribute("role", "dialog");
  picker.setAttribute("aria-modal", "true");
  picker.setAttribute("aria-labelledby", "clubTitle");
  picker.innerHTML = `
    <div class="clubPanel">
      <header class="clubHeader">
        <div>
          <span class="clubEyebrow">VOLTAGE · VENUE SELECT</span>
          <h2 id="clubTitle">CHOOSE YOUR CLUB</h2>
          <p>Every room has its own sound and shape. Earn your way in.</p>
        </div>
        <button class="clubClose" type="button" aria-label="Back to main menu">×</button>
      </header>
      <div class="clubBalances" aria-label="Your resources">
        <span><b id="clubFame">0</b> FAME</span>
        <span><b id="clubCredits">0</b> CREDITS</span>
      </div>
      <div id="clubGrid" class="clubGrid" role="group" aria-label="Available clubs"></div>
      <footer class="clubFooter">
        <p id="clubMessage" role="status" aria-live="polite"></p>
        <button id="clubAction" class="clubAction" type="button"></button>
      </footer>
    </div>
  `;
  stage.append(picker);

  const grid = picker.querySelector("#clubGrid");
  const action = picker.querySelector("#clubAction");
  const message = picker.querySelector("#clubMessage");
  const format = (amount) => amount.toLocaleString("en-US");

  function draw() {
    save = readClubs();
    const profile = readProfile();
    picker.querySelector("#clubFame").textContent = format(profile.fame);
    picker.querySelector("#clubCredits").textContent = format(profile.credits);
    grid.replaceChildren();

    for (const club of clubs) {
      const owned = save.owned.includes(club.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "clubCard";
      card.dataset.club = club.id;
      card.setAttribute("aria-pressed", String(selected === club.id));

      const art = document.createElement("span");
      art.className = "clubArt";
      art.setAttribute("aria-hidden", "true");
      const location = document.createElement("span");
      location.className = "clubDistrict";
      location.textContent = club.district;
      const title = document.createElement("strong");
      title.textContent = club.name;
      const description = document.createElement("span");
      description.className = "clubDescription";
      description.textContent = club.description;
      const layout = document.createElement("span");
      layout.className = "clubLayout";
      layout.textContent = `LAYOUT / ${club.layout}`;
      const cost = document.createElement("span");
      cost.className = "clubCost";
      cost.textContent = owned
        ? selected === club.id ? "SELECTED" : "OWNED · SELECT"
        : `${format(club.fame)} FAME  ·  ${format(club.credits)} CREDITS`;
      card.append(art, location, title, description, layout, cost);
      card.addEventListener("click", () => {
        selected = club.id;
        message.textContent = "";
        draw();
        grid.querySelector(`[data-club="${club.id}"]`)?.focus();
      });
      grid.append(card);
    }

    const club = clubs.find((item) => item.id === selected) ?? clubs[0];
    const owned = save.owned.includes(club.id);
    const fameMissing = Math.max(0, club.fame - profile.fame);
    const creditsMissing = Math.max(0, club.credits - profile.credits);
    action.disabled = !owned && (!profile.storageAvailable || fameMissing > 0 || creditsMissing > 0);
    if (!profile.storageAvailable) message.textContent = "Browser storage is unavailable. Club unlocks cannot be saved.";
    action.textContent = owned
      ? `ENTER ${club.name}`
      : !profile.storageAvailable
        ? "UNAVAILABLE · STORAGE REQUIRED"
      : fameMissing || creditsMissing
        ? `NEED ${format(fameMissing)} FAME · ${format(creditsMissing)} CREDITS`
        : `UNLOCK & ENTER · ${format(club.fame)} FAME + ${format(club.credits)} CREDITS`;
  }

  function openPicker() {
    selected = readClubs().selected;
    message.textContent = "";
    draw();
    picker.hidden = false;
    const reduce = document.getElementById("stage")?.hasAttribute("data-reduce");
    if (!reduce && picker.animate) {
      const sheet = picker.querySelector(".clubSheet");
      if (sheet) sheet.animate([{ transform: "translateY(18px) scale(.94)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 290, easing: "cubic-bezier(.16,1.18,.28,1)" });
      picker.querySelectorAll(".clubCard").forEach((card, idx) => {
        card.animate([{ transform: "translateY(14px) scale(.95)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 270, delay: Math.min(idx * 42, 210), easing: "cubic-bezier(.16,1.18,.28,1)", fill: "backwards" });
      });
    }
    picker.querySelector(".clubCard")?.focus();
  }

  function closePicker() {
    picker.hidden = true;
    selected = readClubs().selected;
    playButton.focus();
  }

  function enterClub(club) {
    try {
      save = readClubs();
      const profile = readProfile();
      const owned = save.owned.includes(club.id);
      if (!owned) {
        if (profile.fame < club.fame || profile.credits < club.credits) {
          message.textContent = "Your balance changed. Review the updated club requirements.";
          draw();
          return;
        }
        const updatedProfile = { ...profile.data, credits: profile.credits - club.credits };
        localStorage.setItem(profileKey, JSON.stringify(updatedProfile));
        save = { owned: [...save.owned, club.id], selected: club.id };
        try {
          localStorage.setItem(clubsKey, JSON.stringify(save));
        } catch (error) {
          if (profile.raw === null) localStorage.removeItem(profileKey);
          else localStorage.setItem(profileKey, profile.raw);
          throw error;
        }
        window.dispatchEvent(new StorageEvent("storage", {
          key: profileKey,
          oldValue: profile.raw,
          newValue: JSON.stringify(updatedProfile),
          url: location.href,
          storageArea: localStorage,
        }));
      } else {
        save = { owned: save.owned, selected: club.id };
        try {
          localStorage.setItem(clubsKey, JSON.stringify(save));
        } catch (error) {
          if (club.id !== "warehouse") throw error;
        }
      }
      picker.hidden = true;
      stage.dataset.club = club.id;
      bypassPlay = true;
      playButton.click();
    } catch {
      message.textContent = "Could not save this club. Check browser storage and try again.";
      draw();
    }
  }

  action.addEventListener("click", () => {
    const club = clubs.find((item) => item.id === selected);
    if (!club || action.disabled) return;
    enterClub(club);
  });
  picker.querySelector(".clubClose").addEventListener("click", closePicker);
  picker.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePicker();
  });
  window.addEventListener("storage", (event) => {
    if (!picker.hidden && (!event.key || event.key === profileKey || event.key === clubsKey)) draw();
  });
  playButton.addEventListener("click", (event) => {
    if (bypassPlay) {
      bypassPlay = false;
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    openPicker();
  }, true);

  stage.dataset.club = save.selected;
})();
