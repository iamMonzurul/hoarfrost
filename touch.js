// The page around the game: checks the browser, adds touch buttons on phones and tablets (they press the game's own keys), then starts the game.
(() => {
  const sorry = t => { if (document.getElementById("sorry")) return; const d = document.createElement("div"); d.id = "sorry"; d.textContent = t; document.body.append(d); };
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) return sorry("This game needs a newer graphics feature (WebGL 2) that this browser doesn't offer. Try a recent Chrome, Edge, Firefox or Safari on a computer.");
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  const q = new URLSearchParams(location.search), touch = q.get("touch") === "1" || matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (touch && !q.has("q")) { q.set("q", "low"); history.replaceState(null, "", "?" + q); }
  const s = document.createElement("script"); s.type = "module"; s.src = "./game.js"; s.onerror = () => sorry("The game didn't load. Please check your connection and reload the page."); document.body.append(s);
  const late = setTimeout(() => { if (!window.__ready) sorry("The game couldn't start on this device. Try it on a computer with a recent browser."); }, 60000);
  const press = (type, code) => dispatchEvent(new KeyboardEvent(type, { code, bubbles: true })), tap = code => { press("keydown", code); press("keyup", code); };
  const wait = setInterval(() => { if (!window.__ready) return; clearInterval(wait); clearTimeout(late); document.getElementById("sorry")?.remove(); if (touch && q.get("demo") !== "1") controls(); }, 200);
  function controls() {
    const css = document.createElement("style"); css.textContent = `
      html,body{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
      #ui .keys,#ui #prog{display:none!important}#ui #speed{left:50%!important;transform:translateX(-50%);bottom:auto!important;top:1.6em;text-align:center}#ui #speed .num{font-size:3.2em!important}#ui #speed .bar{width:8em!important;margin:.4em auto 0!important}
      #tc{position:fixed;inset:0;font:600 14px "Avenir Next","Segoe UI","Helvetica Neue",Arial,sans-serif;color:#fff}
      #tc button{all:unset;box-sizing:border-box;position:absolute;width:19vmin;height:19vmin;min-width:64px;min-height:64px;border-radius:50%;display:none;place-items:center;text-align:center;background:rgba(9,22,42,.42);border:1.5px solid rgba(255,255,255,.6);touch-action:none}
      #tc.on button{display:grid}#tc button.down{background:rgba(255,176,106,.8)}#tc svg{width:42%;fill:#fff}
      #turn{position:fixed;inset:0;display:none;place-content:center;text-align:center;background:#0c1524;color:#dfe9f4;font:500 18px/1.5 "Avenir Next","Segoe UI",Arial,sans-serif;padding:10vw}@media (orientation:portrait){#turn{display:grid}}`; document.head.append(css);
    const root = document.createElement("div"); root.id = "tc"; const turn = document.createElement("div"); turn.id = "turn"; turn.textContent = "Turn your phone sideways to ski.";
    const L = "max(4vmin,env(safe-area-inset-left))", R = "max(4vmin,env(safe-area-inset-right))", add = (name, label, html, pos, down, up) => { const b = document.createElement("button"); b.setAttribute("aria-label", label); b.innerHTML = html; b.style.cssText = pos; root.append(b); let held = null;
      const off = () => { if (held === null) return; held = null; b.classList.remove("down"); up(); }; b.addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); try { b.setPointerCapture(e.pointerId); } catch { } held = e.pointerId; b.classList.add("down"); down(); }); for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(t, off); };
    const key = c => [() => press("keydown", c), () => press("keyup", c)], arrow = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    add("l", "Turn left", arrow("M16 3v18L4 12z"), `left:${L};bottom:7vmin`, ...key("ArrowLeft")); add("r", "Turn right", arrow("M8 3v18l12-9z"), `left:calc(${L} + 23vmin);bottom:7vmin`, ...key("ArrowRight"));
    let jump = "Space"; add("j", "Jump, or grab your skis in the air", "Jump", `right:${R};bottom:7vmin`, () => { jump = window.__ski.game.sk.air ? "ShiftLeft" : "Space"; press("keydown", jump); }, () => press("keyup", jump));
    add("t", "Tuck, or front flip in the air", "Tuck", `right:calc(${R} + 23vmin);bottom:7vmin`, ...key("ArrowUp")); add("b", "Brake, or backflip in the air", "Brake", `right:${R};bottom:30vmin`, ...key("ArrowDown"));
    document.body.append(root, turn);
    const go = document.querySelector("#title .go"), pause = document.querySelector("#pause p"); if (go) go.innerHTML = "Tap to drop in<div style='font-size:.78em;margin-top:.8em;opacity:.85'>In the air: turn to spin, tuck or brake to flip, jump to grab.<br>It looks and plays best on a computer.</div>"; if (pause) pause.textContent = "Tap to keep skiing.";
    const shown = id => { const e = document.getElementById(id); return e && e.style.display !== "none"; };
    addEventListener("click", () => { const st = window.__ski.game.state; if (shown("pause")) tap("KeyP"); else if (st === "title" || st === "done") tap("Enter"); });
    setInterval(() => { root.classList.toggle("on", ["ready", "run"].includes(window.__ski.game.state) && !shown("pause")); const k = document.querySelector("#res kbd"); if (k) { const p = k.parentElement; k.remove(); p.lastChild.textContent = p.lastChild.textContent.replace("Ski it again", "Tap to ski it again"); } }, 150);
  }
})();
