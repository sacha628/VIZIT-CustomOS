(() => {
"use strict";
const $=id=>document.getElementById(id);
let state="Очікування",call=false,answered=false,records=0;
function setState(s){state=s;$("state").textContent=s;$("mode").textContent=s.toUpperCase();}
function camera(on){$("scene").classList.toggle("show",on);$("camera-state").textContent=on?"Дверна панель":"Вимкнена";}
function idle(){camera(false);$("idle").style.display="flex";$("lcd-status").textContent="Ready";}
function incoming(){call=true;answered=false;setState("Вхідний виклик");camera(true);$("idle").style.display="none";$("lcd-status").textContent="Doorphone call";$("talk-state").textContent="Виклик надходить";$("feedback").textContent="Надходить демонстраційний виклик. Натисни TALK.";}
function monitor(){if(call)return;setState("Моніторинг");camera(true);$("idle").style.display="none";$("lcd-status").textContent="Monitoring";$("feedback").textContent="Перегляд дверної камери (імітація).";}
function talk(){if(!call){$("feedback").textContent="Зараз немає вхідного виклику.";return;}answered=true;setState("Розмова");$("idle").style.display="none";$("talk-state").textContent="Активний (імітація)";$("lcd-status").textContent="Talking";$("feedback").textContent="Двосторонній зв'язок імітується; мікрофон не використовується."; }
function off(){call=false;answered=false;setState("Очікування");$("talk-state").textContent="Неактивний";$("idle").style.display="flex";camera(false);$("lcd-status").textContent="Ready";$("feedback").textContent="Виклик завершено.";}
$("monitor").addEventListener("click",monitor);$("ring").addEventListener("click",incoming);$("talk").addEventListener("click",talk);$("off").addEventListener("click",off);
$("unlock").addEventListener("click",()=>{$("feedback").textContent="Демонстраційна команда розблокування. Реальний замок не підключений.";});
$("menu").addEventListener("click",()=>{$("feedback").textContent="Меню демонстрації: налаштування дисплея доступні праворуч.";});
$("snapshot").addEventListener("click",()=>{records=Math.min(50,records+1);$("records").textContent=records+" / 50";$("feedback").textContent="Віртуальний знімок додано до лічильника записів. Файл фото не створюється.";});
$("reset").addEventListener("click",()=>{records=0;$("records").textContent="0 / 50";$("lock-state")?.remove();off();$("feedback").textContent="Симулятор скинуто.";});
[["bright","bright-out"],["contrast","contrast-out"],["volume","volume-out"]].forEach(([id,out])=>$(id).addEventListener("input",()=>{$(out).textContent=$(id).value+"%";$("lcd").style.filter="brightness("+Number($("bright").value)/100+") contrast("+Number($("contrast").value)/100+")";}));
function clock(){$("time").textContent=new Date().toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"});}
clock();setInterval(clock,15000);
})();