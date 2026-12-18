(function () {
  var API = "https://aiengm-bot.mohammed2357373.workers.dev/chat";
  var box = document.getElementById("demo-msgs"), form = document.getElementById("demo-form"), input = document.getElementById("demo-in");
  if (!box || !form || !input) return;
  var history = [], busy = false, send = form.querySelector("button[type=submit]");
  function add(t, c) { var d = document.createElement("div"); d.className = "dm " + c; d.textContent = t; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  add("أهلاً فيك! أنا مساعد ai.eng.m. اسألني أي سؤال عن الخدمات.", "b");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = input.value.trim(); if (!t || busy) return;
    busy = true; send.disabled = true;
    var controller = new AbortController(), timeout = setTimeout(function () { controller.abort(); }, 25000);
    input.value = ""; add(t, "u");
    var w = add("…", "b");
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal, body: JSON.stringify({ message: t, history: history.slice(-8) }) })
      .then(function (r) { if (!r.ok) throw new Error("Chat request failed"); return r.json(); })
      .then(function (j) { if (!j || typeof j.reply !== "string" || !j.reply.trim()) throw new Error("Empty reply"); var rep = j.reply; w.textContent = rep; box.scrollTop = box.scrollHeight; history.push({ role: "user", content: t }, { role: "assistant", content: rep }); })
      .catch(function () { w.textContent = "ما وصل رد هالمرة. جرّب تبعت سؤالك كمان مرة."; box.scrollTop = box.scrollHeight; })
      .finally(function () { clearTimeout(timeout); busy = false; send.disabled = false; });
  });
})();
