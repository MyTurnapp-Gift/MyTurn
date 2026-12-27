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

  const list = document.createElement("select");
  list.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:100;padding:10px;max-width:55%";
  document.body.appendChild(list);

  function fill() {
    const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith("en"));
    list.replaceChildren(...voices.map(v => new Option(v.name, v.name)));
    const female = voices.find(v =>
      /female|zira|samantha|aria|jenny|susan|hazel|google us english/i.test(v.name));
    const chosen = voices.find(v => v.name === localStorage.getItem("queueVoice")) || female;
    if (chosen) list.value = chosen.name;
  }
  fill();
  speechSynthesis.onvoiceschanged = fill;

  function say(text) {
    const speech = new SpeechSynthesisUtterance(text);
    const voice = speechSynthesis.getVoices().find(v => v.name === list.value);
    if (voice) speech.voice = voice;
    speech.lang = voice ? voice.lang : "en-US";
    speech.rate = 0.85;
    speechSynthesis.speak(speech);
  }

  list.onchange = () => {
    localStorage.setItem("queueVoice", list.value);
    say("Ticket B 0 0 1, Bank Service");
  };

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
                   const message = "Ticket number " + ticket.replace("-", " ") +
          ", it is now your turn. Please proceed to " + service + ".";
        say(message);
        say(message);
      }
      if (ticket) last[service] = ticket;
    });
    if (grid.querySelector(".serving-number, .no-serving")) ready = true;
  }).observe(grid, { childList: true });
})();
