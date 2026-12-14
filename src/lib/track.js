// GA4 event helpers. Safe to call during prerender (no window) or before gtag loads.
export function gaEvent(eventName, params = {}) {
  if (typeof window === "undefined") return
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params)
  } else {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: eventName, ...params })
  }
}

// Fire after a lead form submits successfully. Mark "generate_lead" as a key event in GA4.
export function trackLead(formName, params = {}) {
  gaEvent("generate_lead", {
    form_name: formName,
    page_location: typeof window !== "undefined" ? window.location.href : undefined,
    ...params,
  })
}

// Phone and email link clicks anywhere on the site.
export function installContactClickTracking() {
  if (typeof document === "undefined") return
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null
      if (!a) return
      const href = a.getAttribute("href") || ""
      if (href.startsWith("tel:")) {
        gaEvent("phone_click", { link_url: href, page_location: window.location.href })
      } else if (href.startsWith("mailto:")) {
        gaEvent("email_click", { link_url: href, page_location: window.location.href })
      }
    },
    { capture: true }
  )
}
