(() => {
  // Siku mpya: ondoa tiketi ya jana kwenye simu (namba zinaanza upya)
  const today = new Date().toDateString();
  if (localStorage.getItem("queueLessDay") !== today) {
    localStorage.setItem("queueLessDay", today);
    localStorage.removeItem("queueLessTicket");
    myTicket = null;
    document.getElementById("myTicketPanel").classList.add("hidden");
  }

  const bar = document.querySelector("#adminPanel .admin-buttons:not(.no-print)");
  function add(label, fn, done) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => {
      const service = document.getElementById("adminService").value;
      button.disabled = true;
      google.script.run
        .withSuccessHandler(ticket => {
          button.disabled = false;
          showMessage("adminStatus",
            ticket ? done + " " + ticket : "No customer is being served.");
          refreshAdminQueue();
          refreshAdminStatistics(service);
          loadAnalytics();
        })
        .withFailureHandler(error => {
          button.disabled = false;
          showMessage("adminStatus", error.message, true);
        })[fn](adminPin, service);
    };
    bar.insertBefore(button, bar.lastElementChild);
  }
  add("✅ Complete", "completeCurrent", "Completed");
  add("🔔 Recall", "recallCurrent", "Recalled");
})();
