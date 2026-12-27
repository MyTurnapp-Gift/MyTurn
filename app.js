// 1. BANDIKA LINK YAKO YA /exec HAPA
const API_URL = "https://script.google.com/macros/s/AKfycbx04OCFmMYCTVW5XfZWoEb6_vio1VDOGF5uaEHyBodsmSGdMBVFT7OwWUue73gRZDQi/exec";

// 2. Inafanya google.script.run ifanye kazi nje ya Apps Script
function makeRunner(ok, fail) {
  return new Proxy({}, {
    get(_, name) {
      if (name === "withSuccessHandler") return f => makeRunner(f, fail);
      if (name === "withFailureHandler") return f => makeRunner(ok, f);
      return (...args) => fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ fn: name, args: args })
      })
        .then(r => r.json())
        .then(res => {
          if (!res.ok) throw new Error(res.error);
          if (ok) ok(res.data);
        })
        .catch(err => fail ? fail(err) : console.log(err));
    }
  });
}
window.google = { script: { get run() { return makeRunner(); } } };

// 3. Screen ijae, bila zoom
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector('meta[name="viewport"]').content =
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no";
  const style = document.createElement("style");
  style.textContent = `
    html, body { width:100%; overflow-x:hidden; touch-action:pan-x pan-y; }
    body { min-height:100dvh; display:flex; flex-direction:column; }
    .container { width:100%; flex:1; }
    input, select { font-size:16px; }
    .display-link { display:none; }
  `;
  document.head.appendChild(style);
});
