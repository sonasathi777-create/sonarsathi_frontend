export type Language = 'en' | 'bn' | 'hi'

type TranslateWindow = Window & {
  sonasathiTranslateReady?: () => void
  google?: { translate?: { TranslateElement: new (
    options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
    element: string,
  ) => unknown } }
}
const widgetWindow = window as TranslateWindow
let scriptReady: Promise<void> | undefined
let initialized = false
let host: HTMLDivElement | undefined

function loadWidget() {
  if (widgetWindow.google?.translate?.TranslateElement) return Promise.resolve()
  if (scriptReady) return scriptReady
  scriptReady = new Promise<void>((resolve, reject) => {
    const timeout = window.setTimeout(() => fail(), 20000)
    function fail() {
      clearTimeout(timeout)
      document.getElementById('sonasathi-translate-script')?.remove()
      scriptReady = undefined
      reject(new Error('Website translation could not load. Check your connection and allow Google Translate, then retry.'))
    }
    widgetWindow.sonasathiTranslateReady = () => { clearTimeout(timeout); resolve() }
    const script = document.createElement('script')
    script.id = 'sonasathi-translate-script'
    script.src = 'https://translate.google.com/translate_a/element.js?cb=sonasathiTranslateReady'
    script.async = true
    script.onerror = fail
    document.body.appendChild(script)
  })
  return scriptReady
}

// Keep the third-party DOM outside React's ownership, including across header remounts.
export function mountTranslation(container: HTMLElement, onError: (message: string) => void) {
  let stopped = false
  if (!host) {
    host = document.createElement('div')
    host.id = 'sonasathi-google-translate'
    host.className = 'notranslate'
    host.setAttribute('translate', 'no')
  }
  host.hidden = false
  container.appendChild(host)
  // Google's empty option represents the original page language. Label it
  // explicitly without changing its value or triggering a translation request.
  function labelSourceLanguage() {
    const select = host?.querySelector<HTMLSelectElement>('select.goog-te-combo')
    if (!select) return
    select.setAttribute('aria-label', 'Website language')
    const source = select.querySelector<HTMLOptionElement>('option[value=""]')
    if (source && source.textContent !== 'English') source.textContent = 'English'
  }
  const observer = new MutationObserver(labelSourceLanguage)
  observer.observe(host, { childList: true, subtree: true })
  labelSourceLanguage()
  void loadWidget().then(() => {
    if (stopped || initialized) return
    const TranslateElement = widgetWindow.google?.translate?.TranslateElement
    if (!TranslateElement) throw new Error('Website translation is unavailable. Please retry.')
    new TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,bn,hi,ur,ne,or,as', autoDisplay: false }, host!.id)
    initialized = true
  }).catch(error => { if (!stopped) onError(error instanceof Error ? error.message : 'Website translation is unavailable.') })

  // A fresh document on translated route changes avoids React reconciling text
  // nodes that the Google widget has replaced with its own elements.
  function navigate(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!document.documentElement.classList.contains('translated-ltr') && !document.documentElement.classList.contains('translated-rtl')) return
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]')
    if (!link || link.target || link.hasAttribute('download')) return
    const url = new URL(link.href)
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return
    event.preventDefault()
    event.stopPropagation()
    location.assign(url.href)
  }
  document.addEventListener('click', navigate, true)
  return () => {
    stopped = true
    observer.disconnect()
    document.removeEventListener('click', navigate, true)
    if (host && container.contains(host)) {
      host.hidden = true
      document.body.appendChild(host)
    }
  }
}
