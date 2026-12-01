(function () {
  const ENDPOINT = window.ENDPOINT || "";
  const E = window.EVENT, CARDS = window.CARDS, END = window.END;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = n => String(n).padStart(2, "0");

  let sid;
  try { sid = localStorage.getItem("softer_sid") || Math.random().toString(36).slice(2, 10); localStorage.setItem("softer_sid", sid); }
  catch (e) { sid = Math.random().toString(36).slice(2, 10); }

  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1600); }
  function send(p) {
    if (!ENDPOINT) { console.log("[preview, not saved]", p); return Promise.resolve(); }
    return fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) });
  }

  // ---------- Build deck ----------
  $("#brand").textContent = E.brand;
  const total = CARDS.length;
  let html = `
  <article class="card" data-i="0">
    <p class="eyebrow">${esc(E.date)}<span class="cursor"></span></p>
    <h1>${esc(E.introTitle)}</h1>
    <ul class="intro">${[].concat(E.introText).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${E.introNote ? `<p class="note">${esc(E.introNote)}</p>` : ""}
    <label class="field"><span class="mono">Name or DFOS handle (optional)</span><input id="name" type="text" autocomplete="name" placeholder="For credit in the guide, or leave blank"></label>
    <button class="btn" data-next>Start →</button>
  </article>`;

  CARDS.forEach((c, i) => {
    html += `
  <article class="card" data-i="${i + 1}" data-key="${esc(c.key)}">
    <p class="eyebrow">Field guide · Part ${i + 1} · ${esc(c.label)}</p>
    ${c.choices.map((ch, j) => `
    <div class="qblock">
      <p class="qlabel">${esc(ch.q)}</p>
      <div class="chips" data-j="${j}">${ch.options.map(o => `<button type="button">${esc(o)}</button>`).join("")}</div>
      ${ch.options.includes("Something else") ? `<input class="other" type="text" placeholder="Write it in" hidden>` : ""}
    </div>`).join("")}
    <label class="field"><span>${esc(c.text)}</span>${c.nudge ? `<small class="nudge">${esc(c.nudge)}</small>` : ""}<textarea rows="4" data-text placeholder="One tip per line"></textarea><small class="guide-note">This goes into the field guide.</small></label>
    <div class="share"><b>Then share with your group</b><span>${esc(c.share)}</span></div>
    <div class="nav"><button class="btn ghost" data-back>←</button><button class="btn" data-save>Save →</button></div>
  </article>`;
  });

  html += `
  <article class="card" data-i="${total + 1}" id="endCard">
    <p class="eyebrow">${esc(END.title)}</p>
    <h2>${esc(END.text)}</h2>
    <label class="field"><span>${esc(END.workingOn)}</span><input id="working" type="text" placeholder="e.g. A zine in March"></label>
    <div class="checks">${END.boxes.map(b => `
      <label class="check"><input type="checkbox" data-box="${esc(b.id)}"><span>${esc(b.label)}</span></label>`).join("")}
    </div>
    <div class="reveal" id="reveal">
      <label class="field"><span class="mono">Email (kept private)</span><input id="email" type="email" autocomplete="email" placeholder="you@example.com"></label>
      <label class="field"><span class="mono">What you do, in one line</span><input id="what" type="text" placeholder="e.g. Designer working with sound"></label>
      <label class="field"><span class="mono">Link (website or social)</span><input id="link" type="text" placeholder="https://"></label>
    </div>
    <p class="err" id="err"></p>
    <div class="nav"><button class="btn ghost" data-back>←</button><button class="btn" id="finish">Finish →</button></div>
  </article>
  <article class="card" data-i="${total + 2}">
    <p class="eyebrow">Saved<span class="cursor"></span></p>
    <h1>${esc(END.thanksTitle)}</h1>
    <p class="lede">${esc(END.thanksText)}</p>
    <a class="btn" href="${esc(E.spaceLink)}" target="_blank" rel="noopener">Join SOFTER on DFOS →</a>
  </article>
  <p class="foot">Dark Forest OS</p>`;
  $("#deck").innerHTML = html;
  $("#progress").innerHTML = CARDS.map(() => "<span></span>").join("");

  // ---------- Navigation ----------
  const cards = $$(".card");
  let cur = 0;
  function go(i) {
    cur = Math.max(0, Math.min(cards.length - 1, i));
    cards.forEach(c => c.classList.toggle("show", +c.dataset.i === cur));
    $$("#progress span").forEach((s, n) => s.classList.toggle("on", n < cur));
    const step = Math.min(Math.max(cur, 0), total);
    $("#stepLabel").textContent = cur > total + 1 ? "[ DONE ]" : `[ ${pad(step)} / ${pad(total)} ]`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$("[data-next]").forEach(b => b.onclick = () => go(cur + 1));
  $$("[data-back]").forEach(b => b.onclick = () => go(cur - 1));
  $$(".chips button").forEach(b => b.onclick = () => {
    b.classList.toggle("on");
    const other = b.closest(".qblock").querySelector(".other");
    if (other && b.textContent === "Something else") { other.hidden = !b.classList.contains("on"); if (!other.hidden) other.focus(); }
  });

  // ---------- Save a card ----------
  $$("[data-save]").forEach(b => b.onclick = async () => {
    const card = b.closest(".card");
    const picks = $$(".chips", card).map(ch => $$("button.on", ch).map(x => {
      const other = ch.closest(".qblock").querySelector(".other");
      return x.textContent === "Something else" && other && other.value.trim() ? "Something else: " + other.value.trim() : x.textContent;
    }).join("; "));
    const p = { type: "share", sid, name: $("#name").value.trim(), card: card.dataset.key,
      choice1: picks[0] || "", choice2: picks[1] || "", text: $("[data-text]", card).value.trim() };
    b.disabled = true;
    try { await send(p); toast("SAVED"); } catch (e) { toast("SAVED"); }
    b.disabled = false; go(cur + 1);
  });

  // ---------- End ----------
  const boxes = $$("[data-box]");
  boxes.forEach(x => x.onchange = () => {
    x.closest(".check").classList.toggle("on", x.checked);
    $("#reveal").classList.toggle("on", boxes.some(y => y.checked));
  });
  $("#finish").onclick = async () => {
    const any = boxes.some(y => y.checked);
    const working = $("#working").value.trim();
    const what = $("#what").value.trim();
    if (any || working || what) {
      const email = $("#email").value.trim();
      if (any && !/^\S+@\S+\.\S+$/.test(email)) { $("#err").textContent = "Add your email so we can reach out."; return; }
      $("#err").textContent = "";
      const p = { type: "involved", sid, name: $("#name").value.trim(), email,
        what, working, link: $("#link").value.trim() };
      boxes.forEach(y => p[y.dataset.box] = y.checked);
      $("#finish").disabled = true;
      try { await send(p); } catch (e) {}
    }
    go(cur + 1);
  };

  go(0);
})();
