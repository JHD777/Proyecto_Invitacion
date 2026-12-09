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
}

/* ═══════════════════════════════════════════════════════════════════════════
   DATOS DEL BACHILLER Y DEL EVENTO — reemplaza los valores de ejemplo
   ═══════════════════════════════════════════════════════════════════════════ */

export const invitation: InvitationData = {
  meta: {
    title: 'Nombre y Apellido del Estudiante · Mi Graduación 2026',
    description:
      'Estás invitado a celebrar mi graduación de bachiller. Acompáñame en la ceremonia y en la cena de celebración. Confirma tu asistencia.',
    ogImage: '/images/og-cover.jpg',
    ogImageAlt:
      'Invitación de graduación de Nombre y Apellido del Estudiante',
    themeColor: '#090B10',
    locale: 'es_BO',
    author: 'Nombre y Apellido del Estudiante',
  },

  bachiller: {
    fullName: 'Nombre y Apellido del Estudiante',
    initials: 'J.P.',
    year: 2026,
    photo: {
      src: '/images/bachiller.jpg',
      alt: 'Retrato del bachiller para su invitación de graduación',
    },
    invitation:
      'Hay pasos que se dan en compañía. Este es uno de ellos, y quiero compartirlo contigo.',
    signature: 'Con cariño, J.P.',
  },

  school: {
    name: 'Colegio Ejemplo',
    monogram: 'CE',
    logo: {
      src: '/images/logo-colegio.png',
      alt: 'Escudo del Colegio Ejemplo',
    },
    motto: 'Formando carácter, inspirando futuro',
  },

  event: {
    kicker: 'Graduación Bachiller 2026',
    title: 'Mi Graduación',
    // Sábado 19 de Diciembre de 2026, 19:00 hrs (UTC-4)
    dateISO: '2026-12-19T19:00:00-04:00',
    dateLabel: 'Sábado 19 de Diciembre de 2026',
    dateShort: '19 · 12 · 2026',
    timeLabel: '19:00 hrs',
    dayLabel: 'Sábado',
    blocks: [
      {
        label: 'Acto Académico',
        title: 'Ceremonia de Graduación',
        time: '19:00 hrs',
        description:
          'Entrega de diplomas, palabras de despedida y la foto oficial con mi familia.',
        icon: 'ceremony',
        venue: {
          name: 'Auditorio del Colegio Ejemplo',
          address: 'Av. Principal #123',
          city: 'Zona Central',
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=Auditorio+Colegio+Ejemplo+Av.+Principal+123',
          note: 'Ingreso por la puerta principal. Te pido llegar 20 minutos antes.',
        },
      },
      {
        label: 'Recepción',
        title: 'Cena de Celebración',
        time: '21:30 hrs',
        description:
          'Cóctel de bienvenida, cena servida en mesa y brindis por esta nueva etapa.',
        icon: 'reception',
        venue: {
          name: 'Salón Imperial',
          address: 'Av. Principal #456',
          city: 'Zona Central',
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n+Imperial+Av.+Principal+456',
          note: 'Estacionamiento privado disponible para los invitados.',
        },
      },
    ],
  },

  dedication: {
    kicker: 'Dedicatoria',
    title: 'Gracias por estar',
    paragraphs: [
      'A mis padres, por el amor y el apoyo incondicional de cada día; por sostener mis sueños incluso cuando yo dudaba de ellos.',
      'A mi familia y a mis amigos, por acompañarme en los años de colegio, por las risas, los consejos y por celebrar este logro como si fuera de todos.',
    ],
    quote:
      'Este título no es solo mío: es el resultado de todo el cariño que me trajo hasta aquí.',
    signature: 'Con amor, J.P.',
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
    title: 'Itinerario de la noche',
    subtitle: 'Programa',
    entries: [
      {
        time: '18:40',
        title: 'Llegada',
        description:
          'Bienvenida en la puerta del auditorio. Nos tomamos las primeras fotos juntos.',
        icon: 'arrival',
      },
      {
        time: '19:00',
        title: 'Acto Académico',
        description:
          'Ceremonia de graduación, entrega de diplomas y palabras de despedida.',
        icon: 'ceremony',
      },
      {
        time: '20:15',
        title: 'Brindis',
        description:
          'Salida hacia el salón y brindis de honor con espumante.',
        icon: 'toast',
      },
      {
        time: '21:30',
        title: 'Cena',
        description:
          'Cena servida en tres tiempos, acompañada de música en vivo suave.',
        icon: 'dinner',
      },
      {
        time: '23:00',
        title: 'Baile & Compartir',
        description:
          'Apertura de pista, música y sobremesa hasta pasada la medianoche.',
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
        alt: 'Retrato del bachiller durante su último año de colegio',
        caption: 'Los últimos días de colegio',
        ratio: 'portrait',
      },
      {
        src: '/images/galeria-2.jpg',
        alt: 'El bachiller junto a sus compañeros y amigos',
        caption: 'Amigos que se quedan',
        ratio: 'square',
      },
      {
        src: '/images/galeria-3.jpg',
        alt: 'Sesión de fotos de graduación del bachiller',
        caption: 'La noche esperada',
        ratio: 'landscape',
      },
      {
        src: '/images/galeria-4.jpg',
        alt: 'El bachiller junto a su familia en la ceremonia',
        caption: 'Gracias por acompañarme',
        ratio: 'tall',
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
    whatsapp: '59170000000', // ← código de país + número, sin "+"
    whatsappDisplay: '+591 700 00000',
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
    quoteAuthor: 'Bachiller 2026',
    signature: 'Con cariño, J.P.',
    credits: 'Invitación personal · Colegio Ejemplo',
  },
};

export default invitation;
