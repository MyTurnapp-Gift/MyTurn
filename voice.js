(() => {
  const grid = document.getElementById("displayGrid");
  const last = {};
  let ready = false;
  let on = false;

  const button = document.createElement("button");
  button.textContent = "🔊 Enable Sound";
  button.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:100;padding:12px 16px;" +
    "border:0;border-radius:10px;background:#ffc629;font-weight:bold;cursor:pointer";
  document.body.appendChild(button);

  function say(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.85;
    const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith("en"));
    const female = voices.find(v =>
      /female|zira|samantha|aria|jenny|susan|hazel|karen|victoria|google us english/i.test(v.name));
    if (female) speech.voice = female;
    speech.pitch = female ? 1.1 : 1.5;
    speechSynthesis.speak(speech);
  }

  speechSynthesis.getVoices(); // pakia sauti mapema

  button.onclick = () => {
    on = true;
    button.remove();
    say("Sound is on");
  };

  new MutationObserver(() => {
    grid.querySelectorAll(".service-card").forEach(card => {
      const service = card.querySelector(".service-header").textContent.trim();
      const number = card.querySelector(".serving-number");
      const ticket = number ? number.textContent.trim() : "";
      if (ready && on && ticket && ticket !== last[service]) {
        say("Ticket " + ticket.replace("-", " ") + ", " + service);
      }
      if (ticket) last[service] = ticket;
    });
    if (grid.querySelector(".serving-number, .no-serving")) ready = true;
  }).observe(grid, { childList: true });
})();
