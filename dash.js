(() => {
  const css = `
  header{padding:8px 14px;border-bottom-width:3px} header h1{font-size:21px} header p{font-size:10px;margin:0}
  .container{margin:0 auto;padding:8px} .card,.summary{margin-bottom:8px;border-radius:10px} .dashboard-grid{gap:8px}
  .section-heading{padding:6px 10px;font-size:13px} .content{padding:8px}
  .summary{grid-template-columns:repeat(3,1fr);gap:6px}
  .summary-item,.summary-item:last-child{grid-column:auto;padding:6px 3px;font-size:9px}
  .summary-item strong{font-size:19px;margin:0} .summary-item small{display:block;font-size:9px}
  .public-grid{padding:6px;gap:6px} .public-service h3{padding:4px;font-size:10px}
  .public-service p{margin:1px;font-size:10px} .public-service .number{font-size:18px;padding:0}
  input,select{padding:7px;margin:0 0 5px;font-size:16px}
  .service-grid,#welcomeStep,#serviceStep h3,#serviceStep label,#serviceStep>button,
  #detailsStep h3,#detailsStep label,#selectedService,#myTicketPanel .content>p[style]{display:none}
  #getTicketButton{padding:9px} #ticketMessage{margin:4px 0 0}
  .ticket-main{padding:4px;font-size:10px} .ticket-main strong{font-size:22px}
  .ticket-grid{margin-top:5px;gap:5px} .ticket-item{padding:4px 2px;font-size:10px}
  .ticket-item strong{font-size:15px;margin-top:1px} #myTicketStatus{margin:5px 0 0;font-size:11px}
  footer{padding:6px;margin-top:0;font-size:10px;border-top-width:3px;display:block}
  .message:empty{display:none}

  body:has(#adminPanel:not(.hidden)) .container>.summary,
  body:has(#adminPanel:not(.hidden)) .container>.dashboard-grid,
  body:has(#adminPanel:not(.hidden)) .container>.card:not(#adminLoginSection){display:none}
  #adminPanel{display:flex;gap:10px;align-items:flex-start}
  #side{width:230px;flex:none;background:#111827;border-radius:10px;padding:10px}
  #main{flex:1;min-width:0}
  #side .admin-inner{margin:0} #side .admin-buttons button{width:100%}
  #side .message{color:#fbbf24}
  #main .admin-top{gap:6px} #main .admin-inner{margin:0;padding:6px;text-align:center}
  #main h3{font-size:12px;margin:4px 0} #main p{margin:2px 0}
  .admin-number{font-size:19px;margin:0}
  #main .stats-grid{margin:6px 0;gap:5px} #main .stat-box{padding:4px} #main .stat-box strong{font-size:17px;margin:0}
  #main .analytics-grid{grid-template-columns:repeat(4,1fr);margin:4px 0;gap:5px}
  #main .metric{padding:5px} #main .metric strong{font-size:16px;margin-top:2px}
  #main .metric:nth-child(2),#main .metric:nth-child(3),#main .metric:nth-child(4),#main .metric:nth-child(7){display:none}
  #bars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}
  #bars>div{border:1px solid #d9e5f4;border-radius:8px;padding:6px;font-size:11px;max-height:150px;overflow:auto}
  .bar{display:flex;gap:4px;align-items:center;margin-top:4px}
  .bar span{width:64px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  .bar i{display:block;height:9px;background:#075bc4;border-radius:4px}
  .report-table th,.report-table td{padding:4px} #main>.admin-buttons{margin-top:6px}
  #main .display-link{display:inline-block;padding:8px 10px}
  @media(max-width:750px){#adminPanel{flex-direction:column;align-items:stretch}#side{width:auto}
    #bars{grid-template-columns:1fr}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.body.appendChild(style);

  const $ = id => document.getElementById(id);
  const panel = $("adminPanel");

  // Get Started: huduma, jina na kitufe kwa pamoja
  ["serviceStep", "detailsStep"].forEach(id => $(id).classList.remove("hidden"));
  $("getTicketButton").addEventListener("click", () => enableCustomerSound());

  // Panga admin: menu pembeni (side) na takwimu (main)
  const side = document.createElement("div");
  const main = document.createElement("div");
  side.id = "side";
  main.id = "main";
  const own = s => panel.querySelector(":scope > " + s);
  const sideItems = [own(".admin-inner"), own(".admin-buttons:not(.no-print)"), own("#adminStatus")];
  [...panel.children].forEach(el => (sideItems.includes(el) ? side : main).appendChild(el));
  panel.append(side, main);

  // Ficha vichwa na majedwali yanayobadilishwa na bar
  main.querySelectorAll(":scope > h2, :scope > p:not(.message), :scope > hr, :scope > label, #statisticsMessage")
    .forEach(el => el.style.display = "none");
  ["serviceReport", "hourlyReport"].forEach(id => {
    const box = $(id).closest(".report-scroll");
    box.previousElementSibling.style.display = "none";
    box.style.display = "none";
  });
  [...main.querySelectorAll(":scope > h3")]
    .filter(h => h.textContent.includes("Statistics"))
    .forEach(h => h.style.display = "none");

  const link = main.querySelector(".display-link");
  if (link) link.href = "display.html";

  const bars = document.createElement("div");
  bars.id = "bars";
  main.querySelector(".analytics-grid").after(bars);

  function chart(title, data) {
    const max = Math.max(1, ...data.map(d => d[1]));
    const box = document.createElement("div");
    box.innerHTML = "<b>" + title + "</b>";
    data.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "bar";
      row.innerHTML = "<span></span><div style='flex:1'><i></i></div><b></b>";
      row.querySelector("span").textContent = label;
      row.querySelector("i").style.width = (value * 100 / max) + "%";
      row.querySelector("b").textContent = value;
      box.appendChild(row);
    });
    return box;
  }

  const rows = id => [...$(id).rows]
    .filter(r => r.cells.length > 1)
    .map(r => [r.cells[0].textContent.trim(), Number(r.cells[1].textContent) || 0]);

  function draw() {
    const status = ["Completed", "Waiting", "Serving", "Skipped"]
      .map(n => [n, Number($("stat" + n).textContent) || 0]);
    bars.replaceChildren(
           chart("Ticket Status", status),
      chart("Services", rows("serviceReport")),
           chart("Customers by Hour", rows("hourlyReport").filter(r => r[1] > 0))
    );
  }
  const watch = new MutationObserver(draw);
  ["serviceReport", "hourlyReport", "statCompleted", "statWaiting", "statServing", "statSkipped"]
    .forEach(id => watch.observe($(id), { childList: true }));
  draw();

  // Mteja: mpangilio ule ule, punguza hadi itoshee
  function fit() {
    const parts = document.querySelectorAll("header, .container, footer");
    parts.forEach(el => el.style.zoom = 1);
    if (!panel.classList.contains("hidden")) return;
    let need = 24;
    parts.forEach(el => need += el.offsetHeight);
    const scale = Math.min(1, Math.max(0.5, innerHeight / need));
    parts.forEach(el => el.style.zoom = scale);
  }
  let timer;
  const refit = () => { clearTimeout(timer); timer = setTimeout(fit, 150); };
  new MutationObserver(refit).observe(document.querySelector(".container"),
    { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", refit);
  refit();
})();
