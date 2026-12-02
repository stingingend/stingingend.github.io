// No tracker is loaded until a valid public site token has been configured.
(() => {
  const token = window.PORTFOLIO_ANALYTICS_TOKEN;
  if (typeof token !== "string" || !/^[a-f0-9]{32}$/i.test(token)) return;
  const beacon = document.createElement("script");
  beacon.defer = true;
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.setAttribute("data-cf-beacon", JSON.stringify({ token }));
  document.head.append(beacon);
})();
