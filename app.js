(() => {
  "use strict";

  const views = [...document.querySelectorAll(".view")];
  const numberDisplay = document.getElementById("number-display");
  const feedback = document.getElementById("dial-feedback");
  const callButton = document.getElementById("call-button");
  const soundToggle = document.getElementById("sound-toggle");
  const largeToggle = document.getElementById("large-toggle");
  let apartmentNumber = "";
  let soundEnabled = true;

  function showView(name) {
    views.forEach(view => view.classList.toggle("active", view.id === name + "-view"));
    if (name !== "dial") resetDial();
  }

  function renderNumber() {
    numberDisplay.textContent = apartmentNumber || "—";
    callButton.disabled = apartmentNumber.length === 0;
  }

  function resetDial() {
    apartmentNumber = "";
    if (numberDisplay) renderNumber();
    if (feedback) feedback.textContent = "Виклик працює лише всередині емулятора.";
  }

  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  document.getElementById("keypad").addEventListener("click", event => {
    const button = event.target.closest("button[data-key]");
    if (!button) return;
    const key = button.dataset.key;
    if (key === "clear") apartmentNumber = apartmentNumber.slice(0, -1);
    else if (key === "reset") apartmentNumber = "";
    else if (/^\d$/.test(key) && apartmentNumber.length < 5) apartmentNumber += key;
    renderNumber();
    if (soundEnabled) {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          const context = new AudioContextClass();
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.frequency.value = 520;
          gain.gain.value = 0.025;
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start();
          oscillator.stop(context.currentTime + 0.035);
          oscillator.onended = () => context.close();
        }
      } catch (_) { /* Audio is optional; the emulator still works without it. */ }
    }
  });

  callButton.addEventListener("click", () => {
    if (!apartmentNumber) return;
    feedback.textContent = "Імітація виклику квартири №" + apartmentNumber + "…";
    callButton.disabled = true;
    window.setTimeout(() => {
      feedback.textContent = "Демонстрацію завершено. Реальний виклик не здійснювався.";
      callButton.disabled = false;
    }, 1600);
  });

  soundToggle.addEventListener("change", () => { soundEnabled = soundToggle.checked; });
  largeToggle.addEventListener("change", () => {
    document.body.classList.toggle("large-ui", largeToggle.checked);
  });

  function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent = now.toLocaleTimeString("uk-UA", {hour:"2-digit", minute:"2-digit"});
  }
  updateClock();
  window.setInterval(updateClock, 15000);
  renderNumber();
})();