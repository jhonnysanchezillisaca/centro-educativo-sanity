export const locales = ['ca', 'es']
export const defaultLocale = 'ca'

export const localeLabels = {
  ca: 'Català',
  es: 'Español',
}

export const htmlLanguageTags = {
  ca: 'ca-ES',
  es: 'es-ES',
}

export const openGraphLocales = {
  ca: 'ca_ES',
  es: 'es_ES',
}

export function getLocale(locale) {
  return locales.includes(locale) ? locale : defaultLocale
}

export function localizedPath(locale, path = '/') {
  const safePath = path.startsWith('/') ? path : `/${path}`
  const normalizedPath = safePath === '/' ? '' : safePath

  if (getLocale(locale) === defaultLocale) {
    return normalizedPath || '/'
  }

  return `/${getLocale(locale)}${normalizedPath}`
}

export const uiCopy = {
  ca: {
    skipToContent: 'Salta al contingut',
    languageSwitcherLabel: 'Canvi d’idioma',
    previewMessage: 'Aquesta pàgina és una previsualització.',
    previewLink: 'Fes clic aquí',
    previewExit: 'per eixir del mode de previsualització.',
    learnMore: 'Saber més',
    morePosts: 'Més notícies',
    moreActivities: 'Més activitats',
    moreSocialActions: 'Més acció social',
    news: 'Notícies',
    newsDescription:
      'Notícies, convocatòries i crides a la col·laboració de l’Institut Bahá’í de Sabadell.',
    allNews: 'Totes les notícies',
    noNews: 'Encara no hi ha notícies.',
    notificationExternalLink: '(s’obre en una finestra nova)',
    coverImageFallback: (title) => `Imatge de portada de ${title}`,
    defaultTitle: 'Institut Bahá’í',
    defaultDescription: 'Web del Institut Bahá’í al sud de Sabadell',
    notFoundTitle: 'No hem trobat la pàgina',
    notFoundDescription:
      'La pàgina que busques no existeix o encara no està disponible en aquest idioma.',
    goHome: 'Torna a la pàgina principal',
    contact: 'Contacte',
    mainMenu: 'Menú principal',
    directions: 'Com arribar',
    writeWhatsapp: 'Escriu-nos per WhatsApp',
    opensNewWindow: '(s’obre en una finestra nova)',
  },
  es: {
    skipToContent: 'Salta al contenido',
    languageSwitcherLabel: 'Cambio de idioma',
    previewMessage: 'Esta página es una vista previa.',
    previewLink: 'Haz clic aquí',
    previewExit: 'para salir del modo de vista previa.',
    learnMore: 'Saber más',
    morePosts: 'Más noticias',
    moreActivities: 'Más actividades',
    moreSocialActions: 'Más acción social',
    news: 'Noticias',
    newsDescription:
      'Noticias, convocatorias y llamadas a la colaboración del Instituto Bahá’í de Sabadell.',
    allNews: 'Todas las noticias',
    noNews: 'Todavía no hay noticias.',
    notificationExternalLink: '(se abre en una ventana nueva)',
    coverImageFallback: (title) => `Imagen de portada de ${title}`,
    defaultTitle: 'Instituto Bahá’í',
    defaultDescription: 'Web del Instituto Bahá’í al sur de Sabadell',
    notFoundTitle: 'No hemos encontrado la página',
    notFoundDescription:
      'La página que buscas no existe o todavía no está disponible en este idioma.',
    goHome: 'Vuelve a la página principal',
    contact: 'Contacto',
    mainMenu: 'Menú principal',
    directions: 'Cómo llegar',
    writeWhatsapp: 'Escríbenos por WhatsApp',
    opensNewWindow: '(se abre en una ventana nueva)',
  },
}

export function getUiCopy(locale) {
  return uiCopy[getLocale(locale)]
}
