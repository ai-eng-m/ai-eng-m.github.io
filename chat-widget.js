(function () {
  var API = "https://aiengm-bot.mohammed2357373.workers.dev/chat";
  var history = [];
  var css = "\
#aim-btn{position:fixed;bottom:20px;inset-inline-end:20px;z-index:99999;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;font-size:28px;color:#1a0f00;background:#ff8a2a;box-shadow:0 8px 28px #ff8a2a80}\
#aim-box{position:fixed;bottom:92px;inset-inline-end:20px;z-index:99999;width:min(360px,calc(100vw - 32px));height:min(500px,calc(100vh - 120px));display:none;flex-direction:column;border-radius:18px;overflow:hidden;background:#0a1030;color:#f4f1ff;border:1px solid #22d3ee66;box-shadow:0 16px 48px #000a;font-family:system-ui,Segoe UI,Tahoma,sans-serif}\
#aim-box.open{display:flex}\
#aim-head{padding:14px 16px;font-weight:800;background:linear-gradient(90deg,#1a1658,#3b1a7c);display:flex;justify-content:space-between;align-items:center}\
#aim-head span{color:#7ee7f7}\
#aim-x{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}\
#aim-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}\
.aim-m{max-width:85%;padding:9px 12px;border-radius:14px;line-height:1.5;font-size:14px;white-space:pre-wrap;word-wrap:break-word}\
.aim-u{align-self:flex-end;background:#22d3ee;color:#031318}\
.aim-b{align-self:flex-start;background:#1a1658}\
#aim-form{display:flex;gap:8px;padding:10px;border-top:1px solid #ffffff22}\
#aim-in{flex:1;border-radius:999px;border:1px solid #ffffff33;background:#12154a;color:#fff;padding:10px 14px;font-size:14px;outline:none}\
#aim-send{border:0;border-radius:999px;padding:0 16px;font-weight:800;background:#ff8a2a;color:#1a0f00;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var btn = document.createElement("button"); btn.id = "aim-btn"; btn.setAttribute("aria-label", "Chat"); btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.7-.8L4 21l1.8-4.6a8.5 8.5 0 1 1 15.2-4.9Z"/><path d="M9 11.5h7M9 15h4"/></svg>';
  var box = document.createElement("div"); box.id = "aim-box"; box.dir = "rtl";
  box.innerHTML = '<div id="aim-head"><div>ai.eng.m <span>مساعد</span></div><button id="aim-x" aria-label="close">✕</button></div><div id="aim-msgs"></div><form id="aim-form"><input id="aim-in" placeholder="اسألني عن البرمجة والذكاء الاصطناعي..." autocomplete="off"><button id="aim-send" type="submit">إرسال</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var msgs = box.querySelector("#aim-msgs"), input = box.querySelector("#aim-in");
  function add(text, cls) { var d = document.createElement("div"); d.className = "aim-m " + cls; d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  add("أهلاً فيك! أنا مساعد ai.eng.m.\n\n▫️ شو ما كان اللي ببالك، اكتبه وأنا جاهز أساعدك.", "aim-b");
  btn.onclick = function () { box.classList.toggle("open"); if (box.classList.contains("open")) input.focus(); };
  box.querySelector("#aim-x").onclick = function () { box.classList.remove("open"); };
  box.querySelector("#aim-form").onsubmit = function (e) {
    e.preventDefault();
    var t = input.value.trim(); if (!t) return;
    input.value = ""; add(t, "aim-u");
    var wait = add("...", "aim-b");
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: t, history: history }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { wait.textContent = j.reply; history.push({ role: "user", content: t }, { role: "assistant", content: j.reply }); history = history.slice(-8); msgs.scrollTop = msgs.scrollHeight; })
      .catch(function () { wait.textContent = "صار عندي خلل بسيط، جرّب كمان شوي."; });
  };
})();
(function () {
  function addTg() {
    if (document.getElementById("aim-tg")) return true;
    var ig = document.querySelector('a.ms-link[href*="instagram.com"]');
    if (!ig) return false;
    var tg = ig.cloneNode(true);
    tg.id = "aim-tg"; tg.style.marginTop = "12px";
    tg.href = "https://t.me/ai_eng_m_bot";
    var ico = tg.querySelector(".ms-ico"); if (ico) ico.textContent = "✈";
    var name = tg.querySelector(".ms-link-name");
    if (name) { name.textContent = "Telegram"; var s = document.createElement("small"); s.textContent = "@ai_eng_m_bot"; name.appendChild(s); }
    ig.parentNode.insertBefore(tg, ig.nextSibling);
    return true;
  }
  var mo = new MutationObserver(function () { addTg(); });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  addTg();
})();
(function(){var mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);function dl(sel,app){document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(sel);if(!a||!mob)return;e.preventDefault();var w=Date.now();location.href=app;setTimeout(function(){if(!document.hidden&&Date.now()-w<2500)location.href=a.href;},1200);});}dl('a[href*="instagram.com"]',"instagram://user?username=ai.eng.m");dl('a[href*="t.me/ai_eng_m_bot"]',"tg://resolve?domain=ai_eng_m_bot");})();
