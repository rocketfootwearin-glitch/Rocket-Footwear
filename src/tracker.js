export function trackVisit() {
  if (import.meta.env.DEV) return; // don't log your own testing
  try {
    let id = localStorage.getItem("rf_vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("rf_vid", id);
    }
    fetch("/.netlify/functions/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        visitor_id: id,
        page: location.pathname + location.search,
        referrer: document.referrer,
        language: navigator.language,
        screen: `${screen.width}x${screen.height}`,
        device: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "desktop",
      }),
    });
  } catch {}
}