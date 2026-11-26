document.addEventListener("DOMContentLoaded", () => {
  const floatingLayer = document.getElementById("floatingLayer");
  const powerBtn = document.getElementById("powerBtn");
  const powerLevelEl = document.getElementById("powerLevel");
  const powerStatusEl = document.getElementById("powerStatus");
  const powerFillEl = document.getElementById("powerFill");

  let power = 100;

  function spawnEmojis(x, y, emojis = ["⚡", "🔥", "🥤", "💸", "🖤"]) {
    if (!floatingLayer) return;
    for (let i = 0; i < 6; i += 1) {
      const el = document.createElement("span");
      el.className = "float-emoji";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const offsetX = (Math.random() - 0.5) * 140;
      const offsetY = (Math.random() - 0.5) * 40;
      el.style.left = `${x + offsetX}px`;
      el.style.top = `${y + offsetY}px`;
      floatingLayer.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }
  }

  if (powerBtn) {
    powerBtn.addEventListener("click", (e) => {
      power += 250;
      powerLevelEl.textContent = power.toLocaleString("uk-UA");

      const fillPercent = Math.min(100, 55 + (power - 100) / 30);
      powerFillEl.style.width = `${fillPercent}%`;

      if (power >= 3000) {
        powerStatusEl.textContent = "КРИТИЧНА ПОТУЖНІСТЬ! ЛЬОХА В ШОЦІ ⚡⚡⚡";
      } else if (power >= 1500) {
        powerStatusEl.textContent = "УЛЬТРА-СІГМА РЕЖИМ 🔥";
      } else if (power >= 600) {
        powerStatusEl.textContent = "РЕВО ПО 2 ГРН АКТИВОВАНО 🥤";
      }

      document.body.classList.remove("shaking");
      void document.body.offsetWidth;
      document.body.classList.add("shaking");

      const rect = powerBtn.getBoundingClientRect();
      spawnEmojis(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top);
    });
  }

  // Sigma filter toggle
  const sigmaToggle = document.getElementById("sigmaToggle");
  const portraitCard = document.getElementById("portraitCard");
  if (sigmaToggle && portraitCard) {
    sigmaToggle.addEventListener("click", (e) => {
      const active = portraitCard.classList.toggle("sigma-mode");
      sigmaToggle.textContent = active ? "🔥 ЛАЗЕРИ ВКЛ" : "😎 СІГМА-ФІЛЬТР";
      spawnEmojis(e.clientX, e.clientY, ["😎", "⚡", "🔴"]);
    });
  }

  // REVO calculator
  const revoSlider = document.getElementById("revoSlider");
  const revoCans = document.getElementById("revoCans");
  const oldPrice = document.getElementById("oldPrice");
  const newPrice = document.getElementById("newPrice");
  const savedMoney = document.getElementById("savedMoney");
  const revoVerdict = document.getElementById("revoVerdict");

  function updateRevoCalc() {
    if (!revoSlider) return;
    const cans = Number(revoSlider.value);
    const yearly = cans * 52;
    const oldCost = yearly * 55;
    const newCost = yearly * 2;
    const saved = oldCost - newCost;

    revoCans.textContent = String(cans);
    oldPrice.textContent = `${oldCost.toLocaleString("uk-UA")} ₴`;
    newPrice.textContent = `${newCost.toLocaleString("uk-UA")} ₴`;
    savedMoney.textContent = `${saved.toLocaleString("uk-UA")} ₴`;

    if (cans <= 3) {
      revoVerdict.textContent = "Статус: Новачок на районі 🐣";
    } else if (cans <= 10) {
      revoVerdict.textContent = "Статус: Поважний поціновувач району 😎";
    } else if (cans <= 18) {
      revoVerdict.textContent = "Статус: Серце б'ється 200 bpm, але воно того варте 💓";
    } else {
      revoVerdict.textContent = "Статус: Ти вже сам як Льоха Потужний ⚡🔥";
    }
  }

  if (revoSlider) {
    revoSlider.addEventListener("input", updateRevoCalc);
    updateRevoCalc();
  }

  // Form submit
  const memeForm = document.getElementById("memeForm");
  const memeFormOk = document.getElementById("memeFormOk");
  const memeCount = document.getElementById("memeCount");
  let supporters = 69420;

  if (memeForm) {
    memeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      supporters += 1;
      if (memeCount) memeCount.textContent = supporters.toLocaleString("uk-UA");
      if (memeFormOk) memeFormOk.hidden = false;
      const rect = memeForm.getBoundingClientRect();
      spawnEmojis(rect.left + rect.width / 2, rect.top + 80, ["🚀", "⚡", "🥤", "🔥", "🖤"]);
      memeForm.reset();
    });
  }
});
