(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  let camera = 1;
  let mode = "Очікування";
  let callActive = false;
  let answered = false;
  let lockTimer = null;

  const setMode = value => {
    mode = value;
    $("mode-value").textContent = value;
    $("screen-mode").textContent = value.toUpperCase();
  };
  const setMessage = (title, subtitle = "") => {
    $("screen-message").innerHTML = title + (subtitle ? "<small>" + subtitle + "</small>" : "");
  };
  const showCamera = () => {
    $("camera-scene").classList.add("visible");
    $("scene-label").textContent = camera === 1 ? "КАМЕРА 1 · ВХІД" : "КАМЕРА 2 · ДОДАТКОВА";
    $("camera-value").textContent = "Камера " + camera;
  };
  const hideCamera = () => $("camera-scene").classList.remove("visible");

  function monitor() {
    if (callActive) return;
    setMode("Моніторинг");
    $("screen-status").textContent = "ВІДЕОКОНТРОЛЬ";
    setMessage("MONITOR", "Перегляд камери " + camera);
    showCamera();
  }
  function incomingCall() {
    callActive = true;
    answered = false;
    setMode("Вхідний виклик");
    $("screen-status").textContent = "ВИКЛИК";
    $("call-led").classList.add("on");
    $("audio-value").textContent = "Виклик надходить";
    setMessage("ВХІДНИЙ ВИКЛИК", "Натисніть «Відповісти»");
    showCamera();
  }
  function answerCall() {
    if (!callActive) {
      $("screen-status").textContent = "НЕМАЄ ВИКЛИКУ";
      return;
    }
    answered = true;
    setMode("Розмова");
    $("screen-status").textContent = "ДУПЛЕКСНИЙ ЗВ'ЯЗОК";
    $("audio-value").textContent = "Активний (імітація)";
    setMessage("З'ЄДНАНО", "Демонстрація двостороннього зв'язку");
  }
  function endCall() {
    callActive = false;
    answered = false;
    $("call-led").classList.remove("on");
    $("audio-value").textContent = "Неактивний";
    $("screen-status").textContent = "СИСТЕМА ГОТОВА";
    setMode("Очікування");
    hideCamera();
    setMessage("VIZIT", "Натисніть MONITOR для перегляду");
  }

  $("monitor-btn").addEventListener("click", monitor);
  $("call-btn").addEventListener("click", incomingCall);
  $("simulate-call").addEventListener("click", incomingCall);
  $("answer-btn").addEventListener("click", answerCall);
  $("end-call").addEventListener("click", endCall);
  $("camera-btn").addEventListener("click", () => {
    camera = camera === 1 ? 2 : 1;
    showCamera();
    if (!callActive) monitor();
    else if (!answered) setMessage("ВХІДНИЙ ВИКЛИК", "Камера " + camera);
  });
  $("unlock-btn").addEventListener("click", () => {
    $("lock-value").textContent = "Імітація активована";
    $("screen-status").textContent = "ДЕМО: ЗАМОК";
    setMessage("ЗАМОК", "Віртуальна команда · двері не підключені");
    if (lockTimer) clearTimeout(lockTimer);
    lockTimer = setTimeout(() => {
      $("lock-value").textContent = "Не активовано";
      $("screen-status").textContent = callActive ? (answered ? "ДУПЛЕКСНИЙ ЗВ'ЯЗОК" : "ВИКЛИК") : "СИСТЕМА ГОТОВА";
      if (!callActive) setMessage("VIZIT", "Натисніть MONITOR для перегляду");
      else setMessage(answered ? "З'ЄДНАНО" : "ВХІДНИЙ ВИКЛИК", answered ? "Демонстрація зв'язку" : "Натисніть «Відповісти»");
    }, 1800);
  });
  $("reset").addEventListener("click", () => {
    camera = 1;
    ["volume","brightness","contrast","saturation"].forEach((id, i) => {
      const value = [60,70,100,100][i];
      $(id).value = value;
      $(id).dispatchEvent(new Event("input"));
    });
    $("lock-value").textContent = "Не активовано";
    endCall();
  });

  const sliders = [
    ["volume","volume-out","%"],
    ["brightness","brightness-out","%"],
    ["contrast","contrast-out","%"],
    ["saturation","saturation-out","%"]
  ];
  sliders.forEach(([id,out,suffix]) => {
    $(id).addEventListener("input", () => {
      const value = Number($(id).value);
      $(out).textContent = value + suffix;
      const brightness = Number($("brightness").value) / 70;
      const contrast = Number($("contrast").value) / 100;
      const saturation = Number($("saturation").value) / 100;
      $("screen").style.filter = "brightness(" + brightness + ") contrast(" + contrast + ") saturate(" + saturation + ")";
    });
  });
  function clock() {
    $("screen-time").textContent = new Date().toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"});
  }
  clock();
  setInterval(clock,15000);
  $("power-led").classList.add("on");
})();