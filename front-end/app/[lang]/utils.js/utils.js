export function getLocalizedHref(lang, path) {
    return `/${lang}${path.startsWith('/') ? path : `/${path}`}`
  }