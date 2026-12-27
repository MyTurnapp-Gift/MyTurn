(() => {
  const sdk = document.createElement("script");
  sdk.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
  sdk.defer = true;
  document.head.appendChild(sdk);

  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async OneSignal => {
    await OneSignal.init({
      appId: "6292967c-2a1a-4fcd-9b7d-0fbb182dca16",
      serviceWorkerPath: "MyTurn/push/onesignal/OneSignalSDKWorker.js",
      serviceWorkerParam: { scope: "/MyTurn/push/onesignal/" }
    });

    // Unganisha simu hii na tiketi zake
    await OneSignal.login(localStorage.getItem("queueLessDeviceId"));

    const button = document.createElement("button");
    button.className = "wide";
    button.textContent = "🔔 Niarifu nikiitwa";
    document.querySelector("#myTicketPanel .content").appendChild(button);

    const update = () => {
      button.style.display = OneSignal.Notifications.permission ? "none" : "";
    };
    button.onclick = async () => {
      await OneSignal.Notifications.requestPermission();
      update();
    };
    OneSignal.Notifications.addEventListener("permissionChange", update);
    update();
  });
})();
