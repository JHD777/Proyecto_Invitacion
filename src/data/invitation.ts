/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  FUENTE ÚNICA DE VERDAD · INVITACIÓN PERSONAL DE GRADUACIÓN
 * ─────────────────────────────────────────────────────────────────────────────
 *  Esta invitación celebra a UN SOLO bachiller. Edita SOLO este archivo para
 *  cambiar el nombre, las fotos, la fecha, los lugares, la dedicatoria, el
 *  dress code, el WhatsApp, etc. Todos los componentes leen de aquí.
 *
 *  Las rutas de imágenes se escriben SIEMPRE empezando con "/" y sin el `base`
 *  del repositorio: el helper `asset()` (src/lib/asset.ts) añade el prefijo
 *  necesario para GitHub Pages automáticamente.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface ImageAsset {
  /** Ruta pública, ej. "/images/bachiller.jpg" */
  src: string;
  /** Texto alternativo accesible (importante para lectores de pantalla y SEO) */
  alt: string;
}

export interface PaletteSwatch {
  name: string;
  /** Color en hexadecimal, ej. "#D4AF37" */
  hex: string;
}

export interface Venue {
  name: string;
  address: string;
  city: string;
  mapsUrl: string;
  note: string;
}

export type TimelineIcon =
  | 'arrival'
  | 'ceremony'
  | 'toast'
  | 'dinner'
  | 'party';

export interface TimelineEntry {
  time: string;
  title: string;
  description: string;
  icon: TimelineIcon;
}

export type GalleryRatio = 'portrait' | 'tall' | 'square' | 'landscape';

export interface GalleryItem extends ImageAsset {
  caption: string;
  ratio: GalleryRatio;
}

export type ExternalLinkIcon = 'album' | 'playlist' | 'video' | 'gift' | 'map';

export interface ExternalLink {
  label: string;
  description: string;
  href: string;
  icon: ExternalLinkIcon;
}

export interface EventBlock {
  /** Etiqueta pequeña, ej. "Acto Académico" */
  label: string;
  /** Título del momento, ej. "Ceremonia de Graduación" */
  title: string;
  time: string;
  description: string;
  venue: Venue;
  icon: 'ceremony' | 'reception';
}

export interface InvitationData {
  meta: {
    title: string;
    description: string;
    ogImage: string;
    ogImageAlt: string;
    themeColor: string;
    locale: string;
    author: string;
  };
  /** El homenajeado: el bachiller que se gradúa */
  bachiller: {
    fullName: string;
    /** Iniciales / monograma, ej. "J.P." */
    initials: string;
    year: number;
    photo: ImageAsset;
    /** Frase personal de invitación (hero) */
    invitation: string;
    /** Firma personal al final de la dedicatoria y del footer */
    signature: string;
  };
  school: {
    name: string;
    /** Monograma usado en los marcos si el logo no está disponible */
    monogram: string;
    logo: ImageAsset;
    motto: string;
  };
  event: {
    /** Etiqueta sobre el nombre, ej. "Graduación Bachiller 2026" */
    kicker: string;
    /** Título corto del evento, ej. "Mi Graduación" */
    title: string;
    /** Fecha ISO 8601 con zona horaria → alimenta la cuenta regresiva */
    dateISO: string;
    /** Instante ISO 8601 (con zona horaria) en que la invitación deja de funcionar */
    closesAtISO: string;
    dateLabel: string;
    dateShort: string;
    timeLabel: string;
    dayLabel: string;
    /** Acto académico + recepción (puedes dejar solo uno) */
    blocks: EventBlock[];
  };
  dedication: {
    kicker: string;
    title: string;
    paragraphs: string[];
    quote: string;
    signature: string;
  };
  dressCode: {
    title: string;
    subtitle: string;
    description: string;
    suggested: PaletteSwatch[];
    avoid: PaletteSwatch[];
    avoidNote: string;
  };
  timeline: {
    title: string;
    subtitle: string;
    entries: TimelineEntry[];
  };
  gallery: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
    externalLinks: ExternalLink[];
    shareNote: string;
  };
  rsvp: {
    /** Número de WhatsApp en formato internacional, SIN "+" ni espacios */
    whatsapp: string;
    whatsappDisplay: string;
    deadline: string;
    title: string;
    subtitle: string;
    intro: string;
    /** Máximo de acompañantes que puede traer un invitado */
    maxCompanions: number;
    /** Plantilla del mensaje. Tokens: {bachiller} {nombre} {acompanantes} {mensaje} */
    messageTemplate: string;
    successHint: string;
  };
  music: {
    enabled: boolean;
    /** Ruta pública del mp3. Si el archivo no existe, el botón no se muestra. */
    src: string;
    volume: number;
  };
  welcome: {
    eyebrow: string;
    buttonLabel: string;
    hint: string;
  };
  footer: {
    quote: string;
    quoteAuthor: string;
    signature: string;
    credits: string;
  };
  /** Textos del estado cerrado, posterior a `event.closesAtISO` */
  closed: {
    title: string;
    message: string;
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   DATOS DEL BACHILLER Y DEL EVENTO — reemplaza los valores de ejemplo
   ═══════════════════════════════════════════════════════════════════════════ */

export const invitation: InvitationData = {
  meta: {
    title: 'Alicia Espinoza Ocaña · Mi Graduación 2026 · Col. Nac. Manuel María Caballero',
    description:
      'Con inmensa alegría te invito a celebrar mi graduación como Bachiller — Alicia Espinoza Ocaña, Colegio Nacional Manuel María Caballero. Viernes 25 de diciembre, 09:00 hrs en el Coliseo Yamil Anas de Vallegrande.',
    ogImage: '/images/og-cover.jpg',
    ogImageAlt:
      'Invitación de graduación de Alicia Espinoza Ocaña — Colegio Nacional Manuel María Caballero',
    themeColor: '#F4F0DF',
    locale: 'es_BO',
    author: 'Alicia Espinoza Ocaña',
  },

  bachiller: {
    fullName: 'Alicia Espinoza Ocaña',
    initials: 'A.E.O.',
    year: 2026,
    photo: {
      src: '/images/bachiller.jpg',
      alt: 'Retrato de Alicia Espinoza Ocaña para su invitación de graduación',
    },
    invitation:
      'Cada esfuerzo, cada madrugada y cada sueño compartido hoy florecen en este logro. Quiero celebrar contigo el inicio de una nueva etapa.',
    signature: 'Con cariño y gratitud',
  },

  school: {
    name: 'Colegio Nacional Manuel María Caballero',
    monogram: 'MMC',
    logo: {
      src: '/images/logo-colegio.png',
      alt: 'Escudo del Colegio Nacional Manuel María Caballero — Vallegrande',
    },
    motto: 'Promoción CELANS 2026 · Vallegrande, Santa Cruz',
  },

  event: {
    kicker: 'Promoción CELANS · Bachiller 2026',
    title: 'Mi Graduación',
    // Viernes 25 de Diciembre de 2026, 09:00 hrs (Bolivia UTC-4)
    dateISO: '2026-12-25T09:00:00-04:00',
    // Fin del viernes 25 de diciembre de 2026, hora de Bolivia (UTC-4)
    closesAtISO: '2026-12-25T23:59:59-04:00',
    dateLabel: 'Viernes 25 de Diciembre de 2026',
    dateShort: '25 · 12 · 2026',
    timeLabel: '09:00 hrs',
    dayLabel: 'Viernes',
    blocks: [
      {
        label: 'Acto Académico',
        title: 'Ceremonia de Graduación',
        time: '09:00 hrs',
        description:
          'Entrega de diplomas de bachiller, palabras de despedida de la Promoción CELANS 2026 y fotografía oficial junto a mi familia.',
        icon: 'ceremony',
        venue: {
          name: 'Coliseo Yamil Anas',
          address: 'Vallegrande',
          city: 'Santa Cruz, Bolivia',
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=Coliseo+Yamil+Anas+Vallegrande+Santa+Cruz+Bolivia',
          note: 'Te agradeceré llegar unos minutos antes para ubicarte con comodidad.',
        },
      },
    ],
  },

  dedication: {
    kicker: 'Dedicatoria',
    title: 'Gracias por estar',
    paragraphs: [
      'A mis padres y a mi familia, por ser mi pilar en cada paso, por su paciencia infinita y por creer en mí incluso en los días más difíciles.',
      'A mis profesores y compañeros de la Promoción CELANS 2026 del Colegio Nacional Manuel María Caballero, por las enseñanzas, las risas y los recuerdos que llevaré siempre en el corazón.',
    ],
    quote:
      'Hoy cierro un capítulo inolvidable con el orgullo de llevar conmigo el cariño de quienes hicieron posible este sueño.',
    signature: 'Alicia Espinoza Ocaña · Vallegrande',
  },

  dressCode: {
    title: 'Formal / Elegante',
    subtitle: 'Dress Code',
    description:
      'Vestimenta formal: traje oscuro o smoking para ellos, vestido largo o cóctel para ellas. Tejidos nobles, tonos sobrios y acentos dorados.',
    suggested: [
      { name: 'Negro medianoche', hex: '#090B10' },
      { name: 'Azul noche', hex: '#111622' },
      { name: 'Dorado champagne', hex: '#D4AF37' },
      { name: 'Marfil', hex: '#F7F4EB' },
      { name: 'Vino profundo', hex: '#5B1A2B' },
    ],
    avoid: [
      { name: 'Denim / mezclilla', hex: '#3B5B7A' },
      { name: 'Neones', hex: '#39FF14' },
      { name: 'Estampados deportivos', hex: '#E4572E' },
    ],
    avoidNote: 'Por favor evita denim, calzado deportivo y neones.',
  },

  timeline: {
    title: 'Itinerario de la mañana',
    subtitle: 'Programa',
    entries: [
      {
        time: '08:40',
        title: 'Llegada',
        description:
          'Recepción en el Coliseo Yamil Anas. Un momento para saludarnos y tomarnos las primeras fotos.',
        icon: 'arrival',
      },
      {
        time: '09:00',
        title: 'Acto Académico',
        description:
          'Ingreso de la Promoción CELANS 2026, himnos y palabras de apertura de la ceremonia.',
        icon: 'ceremony',
      },
      {
        time: '10:00',
        title: 'Entrega de Diplomas',
        description:
          'Proclamación de bachilleres del Colegio Nacional Manuel María Caballero y entrega de reconocimientos.',
        icon: 'toast',
      },
      {
        time: '11:00',
        title: 'Brindis & Fotos',
        description:
          'Brindis de honor junto a mi familia, profesores y compañeros de promoción.',
        icon: 'dinner',
      },
      {
        time: '11:45',
        title: 'Compartir',
        description:
          'Cierre del acto y despedida con abrazos y recuerdos de este gran día.',
        icon: 'party',
      },
    ],
  },

  gallery: {
    title: 'Mis recuerdos',
    subtitle: 'Galería',
    items: [
      {
        src: '/images/galeria-1.jpg',
        alt: 'Alicia Espinoza Ocaña y sus compañeras frente al colegio',
        caption: 'Junto a mis compañeras',
        ratio: 'landscape',
      },
      {
        src: '/images/galeria-2.jpg',
        alt: 'Alicia Espinoza Ocaña junto a sus compañeros en una foto de graduación',
        caption: 'Un recuerdo de graduación',
        ratio: 'portrait',
      },
      {
        src: '/images/galeria-3.jpg',
        alt: 'Alicia Espinoza Ocaña con su promoción frente a la catedral',
        caption: 'Un día para recordar',
        ratio: 'portrait',
      },
      {
        src: '/images/galeria-4.jpg',
        alt: 'La promoción comparte una jornada en la piscina',
        caption: 'Un día compartido',
        ratio: 'landscape',
      },
    ],
    externalLinks: [
      {
        label: 'Álbum de la noche',
        description: 'Sube y descarga las fotos de la celebración',
        href: 'https://photos.google.com/',
        icon: 'album',
      },
      {
        label: 'Playlist de la fiesta',
        description: 'La banda sonora de mi graduación',
        href: 'https://open.spotify.com/',
        icon: 'playlist',
      },
    ],
    shareNote:
      'Comparte tus fotos con #MiGraduacion2026 para que las guardemos todas.',
  },

  rsvp: {
    whatsapp: '59167974310', // código de país + número, sin "+"
    whatsappDisplay: '+591 679 74310',
    deadline: '10 de Diciembre de 2026',
    title: 'Confirmar asistencia',
    subtitle: 'RSVP',
    intro:
      'Tu presencia es lo que hará especial esta noche. Confírmame antes de la fecha límite y reserva tu lugar.',
    maxCompanions: 4,
    messageTemplate:
      'Hola, confirmo mi asistencia a la graduación de *{bachiller}*.\n\n' +
      '• Invitado: {nombre}\n' +
      '• Acompañantes: {acompanantes}\n' +
      '• Felicitación: {mensaje}',
    successHint: 'Se abrirá WhatsApp con tu confirmación lista para enviar.',
  },

  music: {
    enabled: true,
    src: '/audio/music.mp3',
    volume: 0.32,
  },

  welcome: {
    eyebrow: 'Te invito a mi graduación',
    buttonLabel: 'Abrir Invitación',
    hint: 'Con cariño, para ti',
  },

  footer: {
    quote:
      'Gracias por ser parte de este camino. Lo que hoy celebro también te pertenece.',
    quoteAuthor: 'Alicia Espinoza Ocaña',
    signature: 'Con cariño y gratitud',
    credits: 'JHD',
  },

  closed: {
    title: 'Esta invitación ha finalizado',
    message:
      'Gracias por haber sido parte de este día tan especial. La invitación cerró al terminar la celebración.',
  },
};

export default invitation;
