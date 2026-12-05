(function () {
  var API = "https://aiengm-bot.mohammed2357373.workers.dev/chat";
  var box = document.getElementById("demo-msgs"), form = document.getElementById("demo-form"), input = document.getElementById("demo-in");
  if (!box || !form || !input) return;
  var history = [];
  function add(t, c) { var d = document.createElement("div"); d.className = "dm " + c; d.textContent = t; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  add("أهلاً فيك! أنا مساعد ai.eng.m 🤖 اسألني أي سؤال عن الخدمات ✨", "b");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = input.value.trim(); if (!t) return;
    input.value = ""; add(t, "u");
    var w = add("…", "b");
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: t, history: history.slice(-8) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { var rep = j.reply || "صار خلل بسيط، جرّب كمان مرة"; w.textContent = rep; history.push({ role: "user", content: t }, { role: "assistant", content: rep }); })
      .catch(function () { w.textContent = "النت مقطوع هلأ، جرّب كمان شوي 🙏"; });
  });
})();
