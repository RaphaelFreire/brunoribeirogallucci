(() => {
  const adsId = "AW-18599614916";
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("js", new Date());
  gtag("config", adsId);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + adsId;
  document.head.append(tag);

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="https://wa.me/5517981311979?"]');
    if (!link || event.defaultPrevented) return;

    const conversion = {
      send_to: adsId + "/yzIMCIu_l8MdEMSz_qRF",
      value: 1.0,
      currency: "BRL"
    };

    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target) {
      gtag("event", "conversion", conversion);
      return;
    }

    event.preventDefault();
    let fallback = window.setTimeout(openWhatsApp, 800);

    function openWhatsApp() {
      if (fallback === null) return;
      window.clearTimeout(fallback);
      fallback = null;
      window.location.assign(link.href);
    }

    conversion.event_callback = openWhatsApp;
    conversion.event_timeout = 800;
    gtag("event", "conversion", conversion);
  });
})();
