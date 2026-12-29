// These paths carry a one-time token. The deployed Umami tracker cannot mask
// paths (no data-before-send), so it must not load on them.
const TOKEN_PATH = /^\/(v|rp)\//

export function loadUmami() {
  const src = import.meta.env.VITE_UMAMI_SCRIPT_URL
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID

  if (!src || !websiteId || TOKEN_PATH.test(window.location.pathname)) return

  const script = document.createElement('script')
  script.defer = true
  script.src = src
  script.dataset.websiteId = websiteId
  // Drops query strings such as /reset-password?token=...
  script.dataset.excludeSearch = 'true'
  document.head.appendChild(script)
}
