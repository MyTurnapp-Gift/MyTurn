(() => {
  // Kama tayari imefunguliwa kama app, usionyeshe kitu
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;

  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const android = /android/i.test(navigator.userAgent);
  let prompt = null;

  const box = document.createElement("div");
  box.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:1000;" +
    "max-width:420px;margin:auto;background:#111827;color:#fff;padding:14px;" +
    "border:2px solid #fbbf24;border-radius:14px;text-align:center;font-size:14px";
  box.innerHTML =
    "<b style='font-size:17px;color:#fbbf24'>Install MyTurn</b><p></p>" +
    "<button id='doInstall' style='background:#fbbf24;color:#111827'>Install App</button> " +
    "<button id='noInstall' style='background:#374151'>Later</button>";

  const text = box.querySelector("p");
  const install = box.querySelector("#doInstall");
  text.textContent = "Add MyTurn to your home screen.";

  box.querySelector("#noInstall").onclick = () => box.remove();
  install.onclick = async () => {
    if (prompt) {
      prompt.prompt();
      await prompt.userChoice;
      box.remove();
    } else {
      text.textContent = ios
        ? "In Safari: tap Share, then Add to Home Screen."
        : "Open in Chrome, tap ⋮, then Install app.";
    }
  };

  const show = () => document.body
    ? document.body.appendChild(box)
    : addEventListener("DOMContentLoaded", show);

  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    prompt = e;
    show();
  });
  addEventListener("appinstalled", () => box.remove());

  // iPhone na simu zisizotoa ruhusa moja kwa moja: onyesha maelekezo
  if (ios || android) setTimeout(show, 2500);
})();
