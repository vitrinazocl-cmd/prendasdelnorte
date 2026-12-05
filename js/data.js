/**
 * PRENDAS DEL NORTE — Catálogo y Contenido Multimedia Centralizado
 * ----------------------------------------------------------------
 * Para reemplazar imágenes o videos reales, basta con sustituir los archivos
 * en /assets/images/ o /assets/videos/, o actualizar las rutas en este archivo.
 */

window.PRENDAS_DATA = {
  media: {
    hero: {
      videoSrc: "assets/videos/hero-luxury.mp4",
      poster: "assets/images/hero/hero-macro.png",
      scenes: [
        {
          id: "scene-1",
          image: "assets/images/hero/hero-macro.png",
          caption: "Campaña Alta Joyería · Diamante Imperial",
          alt: "Modelo luciendo collar y pendientes de alta joyería en oro 18k y diamantes de Prendas del Norte"
        },
        {
          id: "scene-2",
          image: "assets/images/hero/hero-macro.png",
          caption: "Macro Atelier · Diamantes Talla Brillante & Oro 18K",
          alt: "Toma macro de diamantes y oro metálico 18 quilates sobre piedra volcánica negra"
        }
      ]
    },
    institutionalFilm: {
      videoSrc: "assets/videos/institutional-atelier.mp4",
      poster: "assets/images/heritage/institutional-atelier.png",
      duration: "02:18",
      chapters: [
        {
          number: "I",
          title: "El Oro del Desierto",
          subtitle: "Metales nobles seleccionados y pureza certificada desde el corazón del norte de Chile.",
          image: "assets/images/hero/hero-macro.png"
        },
        {
          number: "II",
          title: "La Mano del Maestro Orfebre",
          subtitle: "Más de 140 horas de engaste microscópico y pulido espejo en cada creación numerada.",
          image: "assets/images/heritage/institutional-atelier.png"
        },
        {
          number: "III",
          title: "El Ritual de la Alta Joyería",
          subtitle: "Salones privados diseñados para la contemplación, la privacidad y el legado familiar.",
          image: "assets/images/heritage/heritage-boutique.png"
        }
      ]
    },
    backgroundMusic: {
      src: "assets/audio/de-amanecia-yoan-retro-ft-kreizy-k.mp3",
      title: "De Amanecia - Yoan Retro ft. Kreizy K",
      volume: 0.5
    }
  },

  /* Carrusel de reels bajo el logo del hero.
     Para agregar un video de Instagram: copia el .mp4 a assets/videos/instagram/ y agrega { src: "assets/videos/instagram/nombre.mp4", poster: "...", title: "..." }.
     Los elementos sin "src" se muestran como tarjeta que abre el Instagram oficial. */
  instagramUrl: "https://www.instagram.com/prendasdelnorteoficial",
  instagramReels: [
    { src: "assets/videos/instagram/reel-01-oro-laminado-calidad.mp4", title: "Calidad y buenos precios" },
    { src: "assets/videos/instagram/reel-02-miami-cuban.mp4", title: "Miami Cuban + colgante" },
    { src: "assets/videos/instagram/reel-03-cual-es-tu-favorito.mp4", title: "¿Cuál es tu favorito?" },
    { src: "assets/videos/instagram/reel-04-oro-laminado-18k.mp4", title: "Oro laminado 18K" }
  ],

  collections: {
    "diamante-imperial": {
      id: "diamante-imperial",
      name: "Diamante Imperial",
      roman: "I",
      tagline: "Fuego eterno y arquitectura soberana en diamantes certificados GIA.",
      description:
        "Inspirada en la luminosidad inigualable de los cielos del norte chileno, cada pieza combina oro amarillo de 18 quilates con diamantes de pureza excepcional tallados para capturar la máxima dispersión de luz.",
      previewImage: "assets/images/products/collar-diamante-imperial.png"
    },
    "oro-del-desierto": {
      id: "oro-del-desierto",
      name: "Oro del Desierto",
      roman: "II",
      tagline: "Volúmenes orgánicos esculpidos en oro 18K que evocan las dunas de Atacama.",
      description:
        "Un tributo escultórico a la riqueza mineral y al resplandor dorado del desierto de Atacama. Texturas satinadas a mano contrastan con reflejos espejo y sutiles destellos de diamantes champagne.",
      previewImage: "assets/images/products/collar-atacama-gold.png"
    },
    "elite-platinum": {
      id: "elite-platinum",
      name: "Elite Platinum",
      roman: "III",
      tagline: "Pureza absoluta en platino 950 y geometría contemporánea de colección.",
      description:
        "Concepción minimalista y precisión milimétrica. Forjada exclusivamente en platino 950 de máxima densidad, diseñada para trascender generaciones con una elegancia sobria e inalterable.",
      previewImage: "assets/images/products/anillo-platinum-signature.png"
    },
    backgroundMusic: {
      src: "assets/audio/de-amanecia-yoan-retro-ft-kreizy-k.mp3",
      title: "De Amanecia - Yoan Retro ft. Kreizy K",
      volume: 0.5
    }
  },

  products: [
    // --- COLECCIÓN DIAMANTE IMPERIAL ---
    {
      id: "collar-diamante-imperial",
      name: "Collar Diamante Imperial",
      collectionId: "diamante-imperial",
      collectionName: "Colección Diamante Imperial",
      priceCLP: 18900000,
      priceUSD: 19800,
      edition: "Edición Numerada · 03/05",
      badge: "Pieza Insignia",
      exclusive: true,
      exclusiveRank: 1,
      image: "assets/images/products/collar-diamante-imperial.png",
      shortDesc: "Collar en oro amarillo 18K con pavé de diamantes y solitario central talla pera de 2.40 ct.",
      story:
        "Concebido como la joya coronaria de nuestra maison, el Collar Diamante Imperial articula 84 eslabones invisibles engastados a mano en nuestro atelier. Su diamante central certificado GIA irradia una presencia majestuosa y serena.",
      specs: {
        metal: "Oro Amarillo 18K (750)",
        gemstones: "Diamante central 2.40 ct (D-VVS1) + 3.10 ct pavé",
        certification: "GIA Certificado + Inscripción Láser",
        craftsmanship: "165 horas de orfebrería manual",
        availability: "Disponible en Salón Privado Antofagasta"
      }
    },
    {
      id: "anillo-imperial-gold",
      name: "Anillo Imperial Gold",
      collectionId: "diamante-imperial",
      collectionName: "Colección Diamante Imperial",
      priceCLP: 6450000,
      priceUSD: 6800,
      edition: "Atelier Exclusivo",
      badge: "Alta Joyería",
      exclusive: false,
      image: "assets/images/products/anillo-imperial-gold.png",
      shortDesc: "Solitario escultórico en oro 18K cálido con diamante talla radiante y hombros en micro-pavé.",
      story:
        "Equilibrio arquitectónico entre fuerza y delicadeza. El engaste elevado permite que la luz atraviese el diamante desde todos los ángulos, celebrando el esplendor clásico del oro imperial.",
      specs: {
        metal: "Oro Amarillo 18K (750)",
        gemstones: "Diamante central 1.50 ct (E-VVS2) + 0.42 ct pavé",
        certification: "GIA Certificado Internacional",
        craftsmanship: "62 horas de engaste manual",
        availability: "Disponible bajo cita · Entrega asegurada"
      }
    },
    {
      id: "pendientes-royal-diamond",
      name: "Pendientes Royal Diamond",
      collectionId: "diamante-imperial",
      collectionName: "Colección Diamante Imperial",
      priceCLP: 8200000,
      priceUSD: 8650,
      edition: "Edición Limitada · 08 piezas",
      badge: "Gala",
      exclusive: true,
      exclusiveRank: 4,
      image: "assets/images/products/pendientes-royal-diamond.png",
      shortDesc: "Pendientes cascada en oro champagne 18K con diamantes talla marquesa y brillante.",
      story:
        "Diseñados para acompañar cada movimiento con una caída líquida de luz. Sus engastes articulados ofrecen una ligereza inesperada pese a su imponente presencia escénica.",
      specs: {
        metal: "Oro Champagne 18K (750)",
        gemstones: "2.85 ct totales en diamantes F-VVS1",
        certification: "GIA Certificado de Autenticidad",
        craftsmanship: "88 horas de ensamblaje articulado",
        availability: "Disponible en Antofagasta y La Serena"
      }
    },

    // --- COLECCIÓN ORO DEL DESIERTO ---
    {
      id: "collar-atacama-gold",
      name: "Collar Atacama Gold",
      collectionId: "oro-del-desierto",
      collectionName: "Colección Oro del Desierto",
      priceCLP: 9850000,
      priceUSD: 10350,
      edition: "Edición Numerada · 02/06",
      badge: "Icono del Norte",
      exclusive: true,
      exclusiveRank: 3,
      image: "assets/images/products/collar-atacama-gold.png",
      shortDesc: "Gargantilla torque en oro 18K martillado y pulido espejo con destellos de diamantes champagne.",
      story:
        "Inspirada en las crestas doradas del desierto de Atacama al atardecer. Su curvatura ergonómica se adapta a la clavícula como una escultura viva de oro puro del norte.",
      specs: {
        metal: "Oro Amarillo 18K trazable del Norte (68 g)",
        gemstones: "1.15 ct diamantes champagne talla brillante",
        certification: "Certificado de Origen y Pureza PN",
        craftsmanship: "110 horas de forja y satinado manual",
        availability: "Pieza en exhibición privada · Antofagasta"
      }
    },
    {
      id: "pulsera-sol-del-norte",
      name: "Pulsera Sol del Norte",
      collectionId: "oro-del-desierto",
      collectionName: "Colección Oro del Desierto",
      priceCLP: 5900000,
      priceUSD: 6200,
      edition: "Colección Signature",
      badge: "Oro 18K",
      exclusive: false,
      image: "assets/images/products/pulsera-sol-del-norte.png",
      shortDesc: "Brazalete rígido con bisagra invisible en oro 18K cepillado y arista de diamantes pavé.",
      story:
        "Un emblema de carácter y distinción. El acabado cepillado sedoso captura la luz solar del norte mientras su cresta en diamantes blancos aporta un contrapunto de brillo preciso.",
      specs: {
        metal: "Oro Amarillo 18K (46 g)",
        gemstones: "0.95 ct diamantes blancos F-VS1",
        certification: "IGI & Garantía Vitalicia Prendas del Norte",
        craftsmanship: "74 horas de grabado y cierre oculto",
        availability: "Disponible en todas las boutiques"
      }
    },
    {
      id: "anillo-dunas-premium",
      name: "Anillo Dunas Premium",
      collectionId: "oro-del-desierto",
      collectionName: "Colección Oro del Desierto",
      priceCLP: 4250000,
      priceUSD: 4480,
      edition: "Colección Signature",
      badge: "Escultórico",
      exclusive: false,
      image: "assets/images/products/anillo-dunas-premium.png",
      shortDesc: "Sortija arquitectónica de ondas superpuestas en oro 18K con río central de micro-pavé.",
      story:
        "Tres ondas de oro macizo se entrelazan reproduciendo el movimiento perpetuo del viento sobre las dunas. Interior ergonómico confort-fit pulido a espejo.",
      specs: {
        metal: "Oro Amarillo 18K satinado y espejo",
        gemstones: "0.68 ct diamantes micro-pavé (E-VS1)",
        certification: "Certificado de Autenticidad PN",
        craftsmanship: "48 horas de modelado y pulido",
        availability: "Tallas a medida en 5 días hábiles"
      }
    },

    // --- COLECCIÓN ELITE PLATINUM ---
    {
      id: "anillo-platinum-signature",
      name: "Anillo Platinum Signature",
      collectionId: "elite-platinum",
      collectionName: "Colección Elite Platinum",
      priceCLP: 11400000,
      priceUSD: 12000,
      edition: "Edición Numerada · 01/04",
      badge: "Platino 950",
      exclusive: false,
      image: "assets/images/products/anillo-platinum-signature.png",
      shortDesc: "Solitario en platino 950 con diamante talla esmeralda y baguettes laterales cónicas.",
      story:
        "La máxima expresión del lujo silencioso. La talla esmeralda revela una claridad cristalina absoluta, enmarcada por dos diamantes baguette perfectamente calibrados en platino puro.",
      specs: {
        metal: "Platino 950 de alta densidad",
        gemstones: "Diamante talla esmeralda 2.05 ct (D-IF) + 0.50 ct baguettes",
        certification: "GIA Dossier de Pureza Excepcional",
        craftsmanship: "96 horas de engaste catedral",
        availability: "Disponible previa cita con gemólogo"
      }
    },
    {
      id: "collar-platinum-prestige",
      name: "Collar Platinum Prestige",
      collectionId: "elite-platinum",
      collectionName: "Colección Elite Platinum",
      priceCLP: 24500000,
      priceUSD: 25800,
      edition: "Pieza Única · Haute Joaillerie",
      badge: "Pieza Única",
      exclusive: true,
      exclusiveRank: 2,
      image: "assets/images/products/collar-platinum-prestige.png",
      shortDesc: "Rivière graduada de diamantes talla brillante y esmeralda articulada en platino 950.",
      story:
        "Una obra irrepetible de colección patrimonial. Cada diamante fue emparejado individualmente durante nueve meses para lograr una gradación lumínica continua y sin fisuras.",
      specs: {
        metal: "Platino 950 hecho a mano",
        gemstones: "14.20 ct totales en diamantes D-E / VVS1-IF",
        certification: "Doble Certificación GIA + Certificado Patrimonial",
        craftsmanship: "240 horas de alta joyería",
        availability: "Exhibición exclusiva bajo reserva privada"
      }
    },
    {
      id: "aros-platinum-elite",
      name: "Aros Platinum Elite",
      collectionId: "elite-platinum",
      collectionName: "Colección Elite Platinum",
      priceCLP: 7650000,
      priceUSD: 8050,
      edition: "Edición Limitada · 10 piezas",
      badge: "Platino 950",
      exclusive: false,
      image: "assets/images/products/aros-platinum-elite.png",
      shortDesc: "Aros geométricos colgantes en platino 950 con engaste en carril y pavé de diamantes.",
      story:
        "Líneas arquitectónicas depuradas que reflejan un brillo helado y sofisticado. Diseñados para transitar con naturalidad desde un directorio ejecutivo hasta una gala de etiqueta.",
      specs: {
        metal: "Platino 950 pulido espejo",
        gemstones: "2.10 ct totales en diamantes E-VVS2",
        certification: "GIA Certificado de Autenticidad",
        craftsmanship: "72 horas de precisión en carril",
        availability: "Disponible en Antofagasta e Iquique"
      }
    }
  ],

  testimonials: [
    {
      id: "t-1",
      quote:
        "La atención en su salón privado en Antofagasta está a la altura de las grandes casas de Ginebra o París. Adquirí el Collar Diamante Imperial para nuestro vigésimo aniversario y cada detalle, desde la certificación GIA hasta la entrega, fue irreprochable.",
      author: "Rodrigo Valdivieso M.",
      role: "Director Ejecutivo · Sector Minería y Energía",
      city: "Antofagasta",
      piece: "Collar Diamante Imperial"
    },
    {
      id: "t-2",
      quote:
        "Buscaba una pieza con identidad propia del norte, lejos de lo masivo. La Colección Oro del Desierto posee una fuerza escultórica extraordinaria; el Collar Atacama Gold se ha convertido en el tesoro más admirado de mi colección personal.",
      author: "Catalina Echeverría S.",
      role: "Socia Fundadora · Estudio Jurídico Corporativo",
      city: "La Serena",
      piece: "Collar Atacama Gold"
    },
    {
      id: "t-3",
      quote:
        "Su asesoría gemológica privada me permitió elegir un anillo en platino 950 con absoluta seguridad patrimonial. La transparencia técnica, la discreción y el envío blindado a Iquique demuestran por qué son la referencia indiscutida del norte.",
      author: "Andrés Larraín B.",
      role: "Empresario Portuario & Inversionista",
      city: "Iquique",
      piece: "Anillo Platinum Signature"
    },
    {
      id: "t-4",
      quote:
        "Como arquitecta valoro obsesivamente la proporción y el acabado. En Prendas del Norte el engaste es tan perfecto por el reverso como por el frente; verdaderas obras de arte creadas para heredarse.",
      author: "Valentina Errázuriz P.",
      role: "Arquitecta Principal & Coleccionista",
      city: "Antofagasta",
      piece: "Pulsera Sol del Norte"
    }
  ],

  instagramFeed: [
    {
      id: "ig-1",
      image: "assets/images/instagram/ig-unboxing.png",
      caption: "El ritual de apertura. Terciopelo negro, sello en oro 18K y un diamante que trasciende el tiempo.",
      collection: "Experiencia Boutique",
      likes: "1.842",
      date: "Hace 2 días"
    },
    {
      id: "ig-2",
      image: "assets/images/instagram/ig-detail-hand.png",
      caption: "Luz dorada de Atacama sobre oro 18K cepillado a mano. Pulsera Sol del Norte en su máxima expresión.",
      collection: "Oro del Desierto",
      likes: "2.310",
      date: "Hace 5 días"
    },
    {
      id: "ig-3",
      image: "assets/images/products/collar-diamante-imperial.png",
      caption: "Collar Diamante Imperial · 165 horas de engaste maestro en nuestro atelier del norte de Chile.",
      collection: "Diamante Imperial",
      likes: "3.124",
      date: "Hace 1 semana"
    },
    {
      id: "ig-4",
      image: "assets/images/instagram/ig-desert-gold.png",
      caption: "Basalto volcánico y oro puro: la inspiración mineral que define nuestra estética 2026.",
      collection: "Editorial Atacama",
      likes: "1.965",
      date: "Hace 1 semana"
    },
    {
      id: "ig-5",
      image: "assets/images/products/anillo-platinum-signature.png",
      caption: "Pureza en platino 950 y diamante talla esmeralda certificado GIA. Elegancia silenciosa.",
      collection: "Elite Platinum",
      likes: "2.580",
      date: "Hace 2 semanas"
    },
    {
      id: "ig-6",
      image: "assets/images/heritage/heritage-atelier.png",
      caption: "Detrás de cada destello existe la paciencia, el pulso exacto y el oficio de tres generaciones.",
      collection: "Maison Atelier",
      likes: "2.190",
      date: "Hace 2 semanas"
    }
  ]
};
