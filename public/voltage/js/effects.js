(() => {
  const stage = document.getElementById("stage");
  if (!stage) return;

  let levelBeforeSet = null;
  let lastScreen = stage.dataset.screen || "";
  let transitionLocked = false;

  const levelNumber = () => {
    const text = document.getElementById("level")?.textContent || "";
    const match = text.match(/(\d+)/);
    return match ? Number(match[1]) : null;
  };

  const removeEffect = (element, delay) => {
    window.setTimeout(() => element.remove(), delay);
  };

  const addConfetti = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div");
    layer.className = "fx-confetti";
    const colors = ["#ffcf78", "#ff4b32", "#fff4e8", "#fa201c"];
    for (let i = 0; i < 34; i++) {
      const particle = document.createElement("i");
      const angle = (Math.PI * 2 * i) / 34 + Math.random() * 0.24;
      const distance = 180 + Math.random() * 280;
      const x0 = Math.cos(angle) * 28;
      const y0 = Math.sin(angle) * 18 - 20;
      particle.style.setProperty("--fx-color", colors[i % colors.length]);
      particle.style.setProperty("--fx-delay", `${Math.random() * 0.18}s`);
      particle.style.setProperty("--fx-x0", `${x0}px`);
      particle.style.setProperty("--fx-y0", `${y0}px`);
      particle.style.setProperty("--fx-x", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--fx-y", `${Math.sin(angle) * distance + 260}px`);
      particle.style.setProperty("--fx-r", `${Math.round((Math.random() - 0.5) * 900)}deg`);
      layer.append(particle);
    }
    stage.append(layer);
    removeEffect(layer, 1800);
  };

  const showTransition = (kind) => {
    if (transitionLocked) return;
    transitionLocked = true;
    const overlay = document.createElement("div");
    overlay.className = `fx-transition ${kind}`;
    overlay.innerHTML =
      kind === "win"
        ? "<strong>SET COMPLETE</strong><small>THE CROWD FELT THAT</small>"
        : "<strong>SIGNAL LOST</strong><small>THE NIGHT ISN'T OVER</small>";
    stage.append(overlay);
    if (kind === "win") addConfetti();
    removeEffect(overlay, 2300);
    window.setTimeout(() => {
      transitionLocked = false;
    }, 2300);
  };

  const showLevelUp = (level) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const overlay = document.createElement("div");
    overlay.className = "fx-level-up";
    overlay.innerHTML = `<div><span>LEVEL UP</span><strong>LEVEL ${String(level).padStart(2, "0")}</strong></div>`;
    stage.append(overlay);
    removeEffect(overlay, 3000);
  };

  const onScreenChange = () => {
    const screen = stage.dataset.screen || "";
    if (screen === "game" && lastScreen !== "game") {
      levelBeforeSet = levelNumber();
    }

    if (screen === "result" && lastScreen !== "result") {
      showTransition("win");
      window.setTimeout(() => {
        const levelAfterSet = levelNumber();
        if (levelBeforeSet !== null && levelAfterSet !== null && levelAfterSet > levelBeforeSet) {
          showLevelUp(levelAfterSet);
        }
      }, 900);
    }

    if (screen === "gameOver" && lastScreen !== "gameOver") {
      showTransition("lose");
    }

    lastScreen = screen;
  };

  new MutationObserver(onScreenChange).observe(stage, {
    attributes: true,
    attributeFilter: ["data-screen"],
  });
})();
