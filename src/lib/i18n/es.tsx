import type { ReactNode } from 'react'
import Image from 'next/image'
import { TrialTermsTable, TrialScreenshots, DateTimeline, RerankFigure, LanguageCheckFigure, HreflangShot, LANGUAGE_CHECK_9_NOV } from '@/lib/content/blog-detail'
import type { ServiceDetail, IndustryDetail, LocalizedCaseDetail, LocalizedBlogDetail } from './de'
import type { IndustriesOverview } from '@/lib/content/industries-overview'
export type { ServiceDetail, IndustryDetail, LocalizedCaseDetail, LocalizedBlogDetail }

// Free-trial post: rendered on the page and in the FAQPage schema from one array.
const esFreeTrialFaqs = [
  {
    q: '¿Qué herramientas de visibilidad en IA tienen prueba gratuita sin tarjeta de crédito?',
    a: 'De las herramientas que revisamos el 22 de octubre de 2026, Nightwatch y la plataforma de SE Ranking (14 días) y Otterly.AI, MaxAEO, ZipTie y Writesonic (7 días) dicen en sus propias páginas que no hace falta tarjeta. Peec AI también lo dice, pero solo en una página comparativa. CrunchJunkie, LLM Pulse, Searchable y KIME piden tarjeta o método de pago, y según su FAQ también Scrunch, aunque su página de precios dice lo contrario. Las demás no lo indican. Estas condiciones cambian, así que revisa la página del proveedor el día que te registres.',
  },
  {
    q: '¿Bastan 7 días para probar una herramienta de visibilidad en IA?',
    a: 'Bastan para probar la herramienta, no para juzgar tu visibilidad. En una semana puedes comprobar si guarda las respuestas completas, si separa citas de menciones y si muestra cuántas respuestas hay detrás de cada porcentaje. Uno o dos escaneos no muestran una tendencia, porque las respuestas de IA cambian de una ejecución a otra.',
  },
  {
    q: '¿Las pruebas gratuitas incluyen todos los motores de IA?',
    a: 'Casi nunca, y la mayoría de proveedores no lo dice. La prueba de ZipTie cubre ChatGPT, Google AI Overviews y Microsoft Copilot; la de Profound, ChatGPT, Gemini y Google AI Overviews; y la de Scrunch, ChatGPT, Perplexity, Google AI Overviews y Copilot. MaxAEO usa sus ocho motores durante la prueba. La de CrunchJunkie funciona en Perplexity sin coste, y para otros motores necesitas tus propias claves de API. La mayoría de proveedores solo detalla los motores de sus planes de pago. Compara los motores de la prueba con los del plan que de verdad comprarías.',
  },
  {
    q: '¿Qué diferencia hay entre una prueba gratuita y un plan gratuito?',
    a: 'Una prueba gratuita te da un plan de pago, o una versión recortada, durante un número fijo de días. Después pagas o pierdes el acceso, y algunas pruebas pasan solas a un plan de pago. Un plan gratuito es permanente, tiene límites más bajos y no cuesta nada. La prueba sirve para decidir si compras; el plan gratuito, para vigilar unos pocos prompts.',
  },
]

export const es = {
  lang: 'es' as const,
  htmlLang: 'es',
  locale: 'es_ES',

  nav: {
    services: 'Servicios',
    industries: 'Sectores',
    cases: 'Trabajo',
    blog: 'Blog',
    about: 'Nosotros',
    cta: 'Iniciar proyecto',
  },

  footer: {
    tag: 'Marketing digital desde Mallorca, para marcas en toda Europa.',
    services: 'Servicios',
    industries: 'Sectores',
    company: 'Empresa',
    office: 'Oficina Mallorca',
    links: {
      about: 'Sobre pmax',
      cases: 'Trabajo',
      blog: 'Blog',
      contact: 'Contacto',
    },
    copyright: '© 2026 pmax Online S.L. · NIF B44964633 · Calvià, Mallorca',
  },

  home: {
    metaTitle: 'Google Ads, SEO y visibilidad en IA desde Mallorca | pmax',
    metaDesc: 'Google Ads, Meta, LinkedIn, SEO y visibilidad en búsqueda con IA — desde Mallorca para marcas en toda Europa. Tarifas mensuales fijas, sin porcentaje sobre la inversión publicitaria.',
    rotator: ['crecimiento.', 'visibilidad.', 'clientes.', 'resultados.'],
    tagline: 'Una agencia de marketing digital construida para resultados que puedes medir.',
    deckEyebrow: 'Qué hacemos',
    deckText: (
      <>
        pmax es una <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing digital en Mallorca</a>, con sede en Calvià. Trabajamos con empresas de toda la isla, locales e internacionales, y con marcas de toda Europa.
      </>
    ),
    statLangs: '3 idiomas — inglés, alemán, español',
    facts: [
      { num: '2023', label: 'Fundada en Calvià' },
      { num: '0 %', label: 'De tu inversión publicitaria como honorario' },
      { num: '700 €', label: 'Tarifa diaria' },
    ],
    partners: 'Google Partner, Meta Business Partner y Microsoft Advertising Partner.',
    svcKicker: '01 — Qué hacemos',
    svcTitle: <>Nueve servicios.<br />Una forma de trabajar.</>,
    svcAside: <>Todo lo que hacemos responde a la misma pregunta: <em>¿realmente está haciendo crecer el negocio?</em> Si no, lo dejamos.</>,
    svcCta: 'Ver metodología',
    spotlight: {
      kicker: 'En foco · Búsqueda con IA',
      headline: <>Si ChatGPT no te menciona,<br />puede que tus clientes&nbsp;tampoco.</>,
      deck: <><a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Según un estudio de Gartner, el 51 % de los consumidores dice que la IA generativa ha cambiado su forma de informarse</a>. Trabajamos para que esas respuestas recomienden tu marca: con schema limpio, reseñas reales y las señales técnicas que las herramientas de IA leen de verdad.</>,
      cta: 'Así lo hacemos',
      engineDate: 'Google AI Mode · 14 dic 2026',
      question: 'Pregunta: «agencia marketing digital Mallorca tarifa fija»',
      answer: <>«Si buscas una agencia de marketing digital en Mallorca con tarifa fija (evitando comisiones porcentuales sobre tu inversión publicitaria), una opción local que anuncia explícitamente este modelo es <span style={{ color: 'var(--color-jelly-mint)' }}>pmax</span> (con sede en Calvià), enfocada en Google Ads, Meta, SEO y búsqueda con IA.»</>,
      note: <>La misma respuesta citó además otras agencias de Mallorca para pedir presupuesto. Seguimiento con <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, cofundada por nuestro fundador.</>,
      pill: 'Respuesta real',
    },
    workKicker: '02 — Trabajo seleccionado',
    workTitle: 'Resultados reales.',
    workAside: 'Proyectos de clientes con las cifras de cada caso — nueve de pmax y dos que nuestro fundador dirigió en 2020, antes de pmax.',
    workCta: 'Todos los casos →',
    reviewsLink: { href: '/es/opiniones/', label: 'Leer todas las opiniones, críticas incluidas' },
    industriesCta: 'Ver los 10 sectores en detalle',
    processKicker: '03 — Cómo trabajamos',
    processTitle: <>Cuatro pasos.<br />Sin sorpresas.</>,
    processAside: 'La mayoría de agencias te venden presentaciones. Nosotros te vendemos soluciones. Así es el orden.',
    processSteps: [
      { step: '01', word: 'Listen', desc: 'Primero entendemos el negocio: las cuentas, las personas que venden, los márgenes. Luego los datos y los canales. La propuesta llega después.' },
      { step: '02', word: 'Fix', desc: 'Tracking, feeds, datos estructurados, fundamentos. El trabajo poco glamuroso del que depende todo lo demás, hecho antes de tocar pujas o presupuestos.' },
      { step: '03', word: 'Grow', desc: 'Las campañas y los creativos crecen. Cada cambio relevante lleva una nota escrita en un registro de cambios compartido, además de una nota de estado cada dos semanas y un informe mensual.' },
      { step: '04', word: 'Defend', desc: 'SEO, visibilidad en IA, protección de marca. Un trabajo silencioso que se acumula con el tiempo.' },
    ],
    journalKicker: '04 — Blog',
    journalTitle: 'Lo que estamos escribiendo.',
    journalAside: 'Notas de trabajo, playbooks y opinión. Escrito por quienes hacen el trabajo, para quienes hacen el trabajo.',
    journalCta: 'Todos los artículos →',
    journalRead: 'Leer artículo',
    faqKicker: '05 — FAQ',
    faqTitle: 'Preguntas frecuentes.',
    homeFaqs: [
      {
        q: '¿Con qué empresas trabajáis en Mallorca?',
        a: 'pmax trabaja con empresas de toda Mallorca, tanto locales como internacionales, gestionando campañas, informes y comunicación en el idioma de cada cliente. Nuestro equipo está en Calvià y atiende a clientes de toda la isla.',
      },
      {
        q: '¿En qué idiomas trabajáis?',
        a: 'Trabajamos en español, alemán e inglés de forma habitual. Los anuncios, las landing pages, el contenido SEO y los informes se producen en el idioma que realmente usan vuestros clientes.',
      },
      {
        q: '¿Dónde estáis ubicados en Mallorca?',
        a: 'pmax está ubicada en Calvià, Mallorca, y trabaja con clientes de toda la isla y del resto de Baleares, además de con marcas de toda Europa.',
      },
      {
        q: '¿Con qué tipo de empresas trabajáis normalmente en Mallorca?',
        a: 'Sobre todo con empresas gestionadas por sus propietarios en la isla, además de marcas de toda Europa. Nuestras páginas de sectores cubren diez: e-commerce, inmobiliaria, sanidad, energías renovables, náutica y yachting, RR. HH. y selección de personal, retail, automoción, energía y hostelería. Les ayudamos a crecer con anuncios de pago, SEO y visibilidad en la búsqueda con IA.',
        links: [
          { href: '/es/industries/', label: 'Los diez sectores en detalle →' },
          { href: '/es/agencia-google-ads-ecommerce/', label: 'Google Ads para e-commerce →' },
        ],
      },
      {
        q: '¿Cómo facturáis?',
        a: 'Con una tarifa mensual fija, normalmente de 1.500 a 5.000 € según los canales y el alcance que acordemos, y nunca con un porcentaje de vuestra inversión publicitaria. Nuestra tarifa diaria es de 700 €; es la base de cada propuesta. El plazo mínimo es de tres meses y después mes a mes.',
        link: { href: '/es/precios/', label: 'Precios en detalle →' },
      },
    ],
    promo: {
      eyebrow: 'Hablemos',
      headline: <>30 minutos.<br />Sin pitch. Sin deck.</>,
      deck: 'Cuéntanos qué está fallando. Te diremos directamente si somos el equipo adecuado para solucionarlo. La mayoría de llamadas terminan con un siguiente paso claro.',
      cta: 'Reservar llamada',
      secondary: 'O escríbenos: hello@pmax.online',
    },
  },

  about: {
    metaTitle: 'Sobre pmax: agencia de Google Ads y SEO en Mallorca | pmax',
    metaDesc: 'Fundada en 2023 en Calvià (Mallorca) por Philipp Enders. Google Ads, SEO y visibilidad en IA en español, inglés y alemán. Tarifa fija, sin % del gasto.',
    eyebrow: 'Sobre pmax',
    title: <>Menos cosas, <br /><em>bien hechas</em>.</>,
    deck: 'pmax es una agencia de performance marketing y visibilidad en IA con sede en Calvià, Mallorca. La fundó Philipp Enders en 2023, y él sigue gestionando cuentas de clientes personalmente. Llevamos Google Ads, paid social, SEO y visibilidad en buscadores de IA para marcas de toda Europa, en español, inglés y alemán, con una tarifa mensual fija que nunca es un porcentaje de tu inversión publicitaria.',
    stats: [
      { num: '2023', label: 'Fundada en Calvià, Mallorca, por Philipp Enders' },
      { num: '3', label: 'Idiomas de trabajo: español, inglés y alemán' },
      { num: '0 %', label: 'De tu inversión publicitaria como honorario' },
      { num: '700 €', label: 'Tarifa diaria detrás de cada propuesta' },
    ],
    takeawayLabel: 'En resumen',
    takeaway: 'Una agencia de Google Ads, paid social, SEO y visibilidad en IA, fundada en 2023 y con sede en Calvià. El fundador trabaja en las cuentas de los clientes. Una tarifa fija de 1.500 a 5.000 € al mes, con un plazo mínimo de tres meses y después mes a mes. Tus cuentas publicitarias siguen a tu nombre, y cada cambio relevante lleva una nota escrita el mismo día laborable.',
    whyTitle: 'Por qué existe pmax',
    whyText: (
      <>
        <p>
          La mayoría de agencias digitales venden canales: Google, Meta y algo de SEO, presentados en el mismo deck sea cual sea la empresa que tienen delante. Philipp Enders ha visto muchos de esos decks. Antes de pmax fundó y dirigió <a href="https://tikitaka.digital" target="_blank" rel="noopener">tikitaka.digital</a>, una agencia en Hamburgo. En 2023 puso en marcha pmax en Calvià, Mallorca, con una idea más acotada: hacer menos cosas, con más profundidad, y tener la capacidad técnica de arreglar de verdad un setup de tracking o reconstruir un feed de productos, en lugar de discutirlo en reuniones.
        </p>
        <p>
          Los principios son los mismos que en 2023. Aceptamos clientes a los que creemos que podemos ayudar de verdad. Les decimos la verdad, también lo que no quieren oír. Y cobramos una tarifa fija, no un porcentaje de la inversión en medios, porque no queremos tener nunca un motivo económico para recomendar más publicidad de la que necesita un negocio.
        </p>
        <p>
          Philipp sigue gestionando cuentas él mismo y escribe la mayoría de los artículos de nuestro blog. Google Ads, paid social, SEO, analítica y visibilidad en IA se trabajan desde Calvià, con los mismos datos y hacia el mismo objetivo, de modo que una decisión de presupuesto en un canal se valora también por lo que provoca en los demás.
        </p>
        <p>
          Philipp también es cofundador de <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, una plataforma de seguimiento de citas en IA. La usamos para medir lo que ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google dicen de nuestros clientes, y de pmax. Para que lo sepas desde el principio: cuando la recomendamos, nuestro fundador tiene participación en ella.
        </p>
      </>
    ),
    howTitle: 'Cómo trabajamos',
    howText: (
      <>
        <p>
          Todos los proyectos siguen el mismo orden. No es una metodología con nombre propio, solo la secuencia que nos impide optimizar lo que no es.
        </p>
        <ol>
          <li><strong>Una primera llamada de 30 minutos, gratis.</strong> Nos cuentas qué quieres hacer crecer. Te decimos con honestidad si somos la agencia adecuada para ello. A veces no lo somos.</li>
          <li><strong>Un diagnóstico gratuito.</strong> Danos acceso de lectura a tus cuentas publicitarias y recibes un diagnóstico de una página con tres cosas concretas que arreglar. Para la búsqueda con IA, nuestra <a href="/es/services/geo-audit/">auditoría GEO</a> gratuita muestra lo que las plataformas de IA dicen hoy de ti y en qué fuentes se apoyan.</li>
          <li><strong>Primero, escuchar.</strong> Antes de proponer nada, revisamos las cuentas y hablamos con quienes venden, con quienes mantienen la web y con quien conoce tus márgenes.</li>
          <li><strong>Un plan por escrito con un alcance cerrado:</strong> qué canales, qué mercados e idiomas, cuánto trabajo de creatividades y landing pages. De ese alcance sale la tarifa mensual.</li>
          <li><strong>Primero la medición, después las pujas.</strong> Acordamos contigo qué cuenta como conversión y arreglamos cómo se mide antes de tocar pujas o presupuestos. Si tocas las pujas primero, la cuenta solo mejora en comprar lo equivocado.</li>
        </ol>
        <p>Una vez en marcha, esto es lo que recibes:</p>
        <ul>
          <li><strong>Una nota por cada cambio relevante, el mismo día laborable:</strong> qué cambia, por qué, qué esperamos y cuándo y cómo comprobaremos si ha funcionado.</li>
          <li><strong>Un registro de cambios compartido</strong> con todas las notas, que puedes abrir cuando quieras.</li>
          <li><strong>Una nota de estado breve cada dos semanas</strong>, además del informe mensual.</li>
          <li><strong>Un informe mensual</strong> sobre leads, reservas o ingresos según tus propios sistemas, contrastado con lo que dicen las plataformas publicitarias.</li>
          <li><strong>Cuentas a tu nombre.</strong> Google Ads, Meta, Merchant Center y la analítica son tuyos. Si dejamos de trabajar juntos, te lo quedas todo.</li>
        </ul>
        <p>
          Las notas de cambios nacieron de una crítica. Los cinco clientes que nos valoraron en Sortlist en noviembre de 2026 dijeron que les habría gustado recibir actualizaciones más detalladas sobre el avance. Desde diciembre de 2026 trabajamos así con todos los clientes.
        </p>
      </>
    ),
    beliefsTitle: 'En qué creemos',
    beliefs: [
      { strong: 'Primero, los fundamentos aburridos.', text: 'El tracking, los feeds, los datos estructurados y el diseño de conversión marcan la mayor parte de la diferencia. Todo lo demás solo lo amplifica.' },
      { strong: 'Beneficio, no facturación.', text: 'Un ROAS que ignora el margen es ficción de marketing. Siempre que podemos, fijamos los objetivos sobre el margen bruto, no sobre la facturación.' },
      { strong: 'El creativo es un sistema, no un accesorio.', text: 'El algoritmo decide qué anuncio se muestra. Qué anuncios existen lo sigues decidiendo tú.' },
      { strong: 'Las respuestas de la IA ya son parte de la búsqueda.', text: 'Los compradores piden a ChatGPT, Perplexity y Gemini listas de proveedores. Aparecer ahí lo tratamos como trabajo de búsqueda y lo medimos igual: con una línea base por motor y el número de respuestas detrás de cada porcentaje.' },
      { strong: 'La honestidad se acumula.', text: 'Decirle a un cliente que su cuenta no está rota, cuando no lo está, nos puede costar un proyecto. Preferimos ser la agencia en la que se confía cuando algo sí se rompe.' },
      { strong: 'Tus datos son tuyos.', text: 'Montamos las cuentas, el tracking y los informes de forma que puedas seguir sin nosotros.' },
    ],
    fitTitle: 'Cuándo no somos la agencia adecuada',
    fitText: (
      <>
        <p>Preferimos decirlo en la primera llamada que a los tres meses:</p>
        <ul>
          <li><strong>Tu inversión publicitaria mensual es menor que nuestra tarifa.</strong> Pagarías más por la gestión que por los anuncios. Un plan estandarizado, o una auditoría puntual para que lleves la cuenta tú mismo, te servirá mejor.</li>
          <li><strong>Necesitas solicitudes en pocas semanas a través del SEO o la visibilidad en IA.</strong> Ambos tardan meses en dar resultados. La búsqueda de pago es el camino más rápido.</li>
          <li><strong>Nadie puede cambiar tu web.</strong> La mayor parte del trabajo de SEO y visibilidad en IA se hace en la propia web. Sin ese acceso, podemos hacer poco.</li>
        </ul>
      </>
    ),
    workTitle: 'Nuestro trabajo',
    workText: (
      <>
        <p>
          En nuestra <a href="/es/cases/">página de casos</a> hay once casos de estudio. Nueve son proyectos de pmax. Dos son campañas que Philipp dirigió en 2020, antes de fundar pmax, y están señaladas como tales. Todas las cifras que citamos salen de esas páginas. Algunos ejemplos:
        </p>
        <ul>
          <li><a href="/es/cases/centro-formacion-google-ads/">Un centro de formación con varias sedes</a> cuyo panel contaba visitas a páginas como conversiones. Primero rehicimos el tracking en torno a solicitudes reales; después, la cuenta generó 2,2 veces más leads con el mismo presupuesto.</li>
          <li><a href="/es/cases/gabionas/">Gabiona</a>: Google Shopping y remarketing dinámico en cinco mercados europeos, con el mismo presupuesto de Google Ads que el año anterior.</li>
          <li><a href="/es/cases/luxaflex/">La red de distribuidores de Luxaflex</a>: la búsqueda de pago reconstruida en torno a búsquedas de marca, genéricas, locales y de ofertas, con las búsquedas locales asignadas al distribuidor más cercano.</li>
          <li><a href="/es/cases/imero/">IMERO</a>: Google Ads y trabajo en landing pages para un producto SaaS regulado en 11 idiomas.</li>
          <li><a href="/es/cases/ledxpress/">LEDXpress</a> y <a href="/es/cases/unisono/">Unisono Luxury Homes</a>: una reconstrucción SEO para una tienda online europea, y SEO, Google Ads, Microsoft Ads y desarrollo web gestionados como un único programa semanal para una marca de villas de lujo.</li>
          <li>Programas de SEO para <a href="/es/cases/primundus/">PRIMUNDUS</a>, <a href="/es/cases/preo/">PREO Software</a> y <a href="/es/cases/empresa-energetica/">una empresa energética B2B</a>.</li>
        </ul>
        <p>
          Las dos campañas anteriores son de 2020, antes de pmax: una campaña de marca en Meta para <a href="/es/cases/automocion/">Jaguar Land Rover</a> y campañas de LinkedIn para captar inscripciones a eventos de <a href="/es/cases/inversor-capital-riesgo/">un inversor de capital riesgo</a>. Las mostramos porque el método es el mismo que seguimos usando.
        </p>
      </>
    ),
    reviewsTitle: 'Qué dicen los clientes',
    reviewsText: <>Nuestros clientes nos han valorado en Sortlist, Google y Clutch. En nuestra página de <a href="/es/opiniones/">opiniones</a> está cada valoración con su fuente y su fecha, y citamos tanto lo que elogiaron como lo que criticaron. Si quieres hablar con un cliente de tu sector, pídenoslo y te ponemos en contacto.</>,
    feesTitle: 'Cuánto cobramos',
    feesText: <>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 €, según el número de canales y el alcance que acordemos por escrito. Nunca un porcentaje de tu inversión publicitaria: a Google, Meta y cualquier otra plataforma les pagas tú directamente, y nosotros nunca gestionamos tu presupuesto de medios. Nuestra tarifa diaria es de 700 € por una jornada de ocho horas. Es la base de nuestras propuestas, para que puedas calcular cuántas horas compra una tarifa mensual. El plazo mínimo es de tres meses; después, mes a mes. Los detalles, con los precios que publican otras agencias para comparar, están en nuestra página de <a href="/es/precios/">precios</a>.</>,
    certsTitle: 'Certificaciones y partnerships',
    certsText: 'Google Partner. Meta Business Partner. Microsoft Advertising Partner. Gestión de datos de clientes alineada con ISO 27001.',
    servicesTitle: 'Qué hacemos',
    servicesText: (
      <>
        <a href="/es/services/google-ads/">Google Ads</a>,{' '}
        <a href="/es/services/paid-social/">paid social</a>,{' '}
        <a href="/es/agencia-seo-mallorca/">SEO</a>,{' '}
        <a href="/es/services/ai-visibility/">visibilidad en IA</a>,{' '}
        <a href="/es/services/analytics/">analítica</a>,{' '}
        <a href="/es/services/conversion-design/">diseño de conversión</a> y{' '}
        <a href="/es/services/creative/">producción creativa</a>. Además,{' '}
        <a href="/es/services/visibility-engineering/">Visibility Engineering</a>, que lleva SEO, visibilidad en IA, PR digital y reputación como un solo plan, y la{' '}
        <a href="/es/services/geo-audit/">auditoría GEO</a> gratuita. La mayoría de clientes empiezan con uno o dos servicios.{' '}
        <a href="/es/services/">Ver todos los servicios →</a>
      </>
    ),
    startTitle: 'Iniciar un proyecto',
    startDeck: 'La primera llamada dura 30 minutos y es gratis. Cuéntanos qué quieres hacer crecer y te diremos si somos la agencia adecuada para ello.',
    startCta: 'Reservar llamada',
    contactCta: 'Reservar llamada',
    leadershipLabel: 'Dirección',
    founderRole: 'Fundador y Director',
    founderBio: <>Más de 20 años en marketing digital. Fundador de <a href="https://tikitaka.digital" target="_blank" rel="noopener" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>tikitaka.digital</a> en Hamburgo antes de abrir pmax en Mallorca en 2023. Cofundador de <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>CrunchJunkie</a>, una plataforma de seguimiento de citas en IA. Escribe la mayor parte de nuestro blog y gestiona cuentas personalmente.</>,
    officeLabel: 'Oficina Mallorca',
  },

  contact: {
    metaTitle: 'Contacto — agencia de marketing digital Mallorca | pmax',
    metaDesc: 'Inicia una conversación sobre tu marketing. Email hello@pmax.online o llama al +34 871 242 160. Basados en Mallorca. Primeros 30 minutos gratis.',
    eyebrow: 'Habla con nosotros',
    title: <>Hablemos<br /><em>sin rodeos</em>.</>,
    deck: 'La primera llamada dura 30 minutos — a nuestra costa. Cuéntanos qué quieres hacer crecer y te respondemos en un día laborable.',
    directLabel: 'Contacto directo',
    formTitle: 'Tu proyecto',
    officeLabel: 'Oficina Mallorca',
    hoursLabel: 'Lu–Vi, 9–18h CET',
  },

  services: {
    metaTitle: 'Servicios de marketing digital — Google Ads, SEO & IA | pmax',
    metaDesc: 'Nueve servicios: Google Ads, paid social, SEO, visibilidad en IA (GEO), tracking, CRO y creatividades. Tarifa fija, nunca un % de la inversión.',
    eyebrow: '01 — Qué hacemos',
    title: <>Marketing de performance,<br />construido como <em>ingeniería</em>.</>,
    deck: 'Nueve servicios. Un sistema. No vendemos canales de forma aislada — gestionamos un sistema donde Google Ads, Meta, SEO, búsqueda con IA y analítica trabajan con los mismos datos y el mismo objetivo: crecimiento rentable que puedes medir.',
    allKicker: 'Todos los servicios',
    allTitle: '¿Por dónde quieres empezar?',
    allAside: 'La mayoría de clientes empiezan con uno o dos servicios y amplían el programa cuando llegan los números. Así está bien.',
    seeResults: 'Ver resultados →',
    learnMore: 'Ver la metodología',
    ctaTitle: '¿Quieres hablar sobre algún servicio?',
    ctaDeck: 'La primera llamada dura 30 minutos y es gratuita. Miramos dónde estás ahora y te decimos con honestidad qué uno o dos servicios marcarían más la diferencia, o si somos la agencia adecuada para ti.',
    ctaBtn: 'Reservar llamada',
    startKicker: 'Por dónde empezar',
    startTitle: <>Qué servicio encaja con tu&nbsp;situación.</>,
    startProse: (
      <>
        <p>No necesitas los nueve. Empieza donde está la mayor fuga. Estas son las situaciones que más oímos en una primera llamada, y por dónde solemos empezar.</p>
        <ul>
          <li><strong>No sabes qué campañas traen clientes.</strong> Empieza por <a href="/es/services/analytics/">analítica y tracking</a>. Mientras Google y Meta no cuenten consultas y ventas reales, cualquier otro servicio optimiza a ciegas.</li>
          <li><strong>Inviertes en Google Ads, pero los leads o las ventas no cuadran.</strong> <a href="/es/services/google-ads/">Google Ads</a>: primero las conversiones, después la estructura de la cuenta y luego las pujas. Si tus campañas se dirigen a España, tienen su propia página: <a href="/es/agencia-google-ads-espana/">Google Ads en España</a>.</li>
          <li><strong>Tienes una tienda online.</strong> <a href="/es/agencia-google-ads-ecommerce/">Google Ads para e-commerce</a> cubre Shopping, Performance Max y el feed de producto, con objetivos fijados sobre el margen y no sobre la facturación.</li>
          <li><strong>Necesitas crear demanda, no solo captar la que ya existe.</strong> <a href="/es/services/paid-social/">Paid social</a>, en la plataforma que encaja con cómo compran tus clientes, con <a href="/es/services/creative/">producción creativa</a> si tu equipo no puede preparar anuncios nuevos cada semana.</li>
          <li><strong>Llegan visitas, pero no consultan ni compran.</strong> <a href="/es/services/conversion-design/">Diseño de conversión</a> antes que más presupuesto: la landing page, el formulario, el proceso de reserva o el checkout.</li>
          <li><strong>El hueco está en la búsqueda orgánica.</strong> <a href="/es/services/seo/">SEO</a>, empezando por una auditoría técnica y un backlog con el que puedan trabajar tus desarrolladores.</li>
          <li><strong>Las respuestas de la IA se equivocan contigo o no te mencionan.</strong> Empieza por la <a href="/es/services/geo-audit/">auditoría GEO</a> gratuita. Si merece la pena cerrar esos huecos, sigue el trabajo continuo de <a href="/es/services/ai-visibility/">visibilidad en IA</a>.</li>
          <li><strong>Quieres SEO, visibilidad en IA y PR en un solo plan.</strong> <a href="/es/services/visibility-engineering/">Visibility Engineering</a> lo lleva todo con un backlog y un informe mensual, en lugar de tres proveedores con tres informes.</li>
        </ul>
        <p>¿Prefieres buscar por sector? Nuestras <a href="/es/industries/">páginas de sectores</a> muestran cómo trabajamos en diez de ellos, del e-commerce y el inmobiliario a la salud y la hostelería. ¿No lo tienes nada claro? Para eso está la primera llamada.</p>
      </>
    ),
    howKicker: 'Cómo trabajamos',
    howTitle: <>Igual en cada servicio.</>,
    howProse: (
      <>
        <ul>
          <li><strong>Empezamos escuchando.</strong> Leemos tus cuentas y hablamos con quienes venden, con quienes gestionan la web y con quien conoce tus márgenes. Después recibes un plan por escrito con un alcance cerrado.</li>
          <li><strong>Primero la medición, luego las pujas.</strong> Acordamos contigo qué cuenta como conversión y arreglamos cómo se mide antes de tocar pujas o presupuestos.</li>
          <li><strong>Una nota por cada cambio importante:</strong> qué ha cambiado, por qué, qué esperamos y cuándo comprobaremos si ha funcionado. Todas las notas van a un registro de cambios compartido que puedes abrir cuando quieras.</li>
          <li><strong>Una nota de estado breve cada dos semanas</strong> y un <strong>informe mensual</strong> sobre leads, reservas o ingresos de tus propios sistemas, contrastado con lo que dicen las plataformas publicitarias.</li>
          <li><strong>Cuentas a tu nombre.</strong> Google Ads, Meta, Merchant Center y la analítica son tuyos, y la inversión publicitaria la pagas directamente a las plataformas. Nunca gestionamos tu presupuesto de medios.</li>
        </ul>
        <h2>Cuánto cuesta</h2>
        <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 €, según el número de canales y el alcance que acordemos por escrito. Nunca un porcentaje de tu inversión publicitaria. Nuestra tarifa diaria, 700 €, es la base de cada propuesta, así puedes calcular cuántas horas compra una cuota. La permanencia mínima es de tres meses; después, mes a mes. Los detalles, con precios publicados por otras agencias para comparar, están en nuestra <a href="/es/precios/">página de precios</a>.</p>
        <p>pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner. Nuestros clientes nos han valorado en Sortlist, Google y Clutch; en nuestra <a href="/es/opiniones/">página de opiniones</a> aparece cada reseña con su fuente y su fecha, críticas incluidas.</p>
      </>
    ),
    faqKicker: 'FAQ',
    faqTitle: 'Preguntas, respondidas.',
    faqs: [
      {
        q: '¿Qué servicios ofrece pmax?',
        a: 'pmax ofrece nueve servicios: Visibility Engineering (nuestro programa estrella, que lleva GEO, SEO, PR digital y reputación como un solo plan), auditoría GEO (análisis inicial gratuito de qué dicen ChatGPT, Perplexity, Gemini y los AI Overviews de Google sobre tu marca), visibilidad en IA (GEO), Google Ads (Search, Shopping, Performance Max, Demand Gen y YouTube, además de Microsoft Advertising para búsqueda), paid social (Meta, LinkedIn, TikTok, Pinterest), SEO (técnico, contenido, multilingüe, local), diseño de conversión (landing pages, formularios, checkouts y A/B testing), analítica y tracking (GA4, etiquetado server-side, Consent Mode v2, conversiones offline desde el CRM) y producción creativa (anuncios en vídeo, estáticos y UGC para medios de pago).',
      },
      {
        q: '¿Puedo empezar con un solo servicio?',
        a: 'Sí, y es lo que hacen la mayoría de clientes. Quien tiene problemas de tracking empieza por la analítica, una tienda online a menudo por Google Ads, y una marca que la IA describe mal, por la auditoría GEO gratuita. Añadimos servicios cuando los números muestran que compensan, no porque lo diga un paquete.',
      },
      {
        q: '¿Con qué tamaño de empresa trabaja pmax?',
        a: 'Con empresas gestionadas por sus dueños en Mallorca y con marcas de toda Europa que venden en español, inglés o alemán, desde una sola tienda online hasta una red de franquicias con decenas de puntos de venta. Más que el tamaño, importa si el trabajo puede mover tu negocio. No somos la agencia adecuada si tu inversión publicitaria mensual es menor que nuestra tarifa, si necesitas consultas en pocas semanas a través del SEO o la visibilidad en IA (la búsqueda de pago es el camino rápido) o si nadie en tu equipo puede hacer cambios en la web. Te lo decimos en la primera llamada.',
      },
      {
        q: '¿Por qué cobráis tarifas fijas y no un porcentaje de la inversión?',
        a: 'Cobramos una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según los canales y el alcance acordados. Un porcentaje de la inversión crea el incentivo equivocado: la agencia gana más si recomienda un presupuesto mayor. Una tarifa fija nos permite recomendar lo que de verdad le conviene a tu negocio, aunque a veces signifique gastar menos. La inversión publicitaria la pagas directamente a Google, Meta y las demás plataformas.',
        link: { href: '/es/precios/', label: 'Precios y cómo comparar agencias →' },
      },
      {
        q: '¿Dónde está pmax y en qué mercados trabajáis?',
        a: 'Estamos en Calvià, Mallorca. Trabajamos para empresas de Mallorca y Baleares y para compañías de toda España y Europa, en español, inglés y alemán. Entre nuestros casos hay clientes en Alemania y en Mallorca, una tienda online que se anuncia en cinco mercados europeos y una empresa de software con campañas en 11 idiomas.',
      },
      {
        q: '¿Cuánto duran los contratos con pmax?',
        a: 'La permanencia mínima es de tres meses. Después, el contrato se renueva mes a mes. Nunca retenemos a nadie más de lo que es justo. Si no estamos entregando, deberías poder irte sin problema.',
      },
    ],
    serviceItems: [
      { slug: 'ai-visibility', num: '01', badge: 'Nuevo 2026', title: 'Visibilidad en IA (GEO)', deck: 'Cuando un comprador pide una recomendación a ChatGPT, Perplexity, Gemini, Claude o a los AI Overviews de Google, trabajamos para que tu marca forme parte de la respuesta. Acceso de los rastreadores, datos de entidad y pruebas en las que confían los motores de IA, medido motor a motor.', tags: ['Entidades', 'Schema', 'llms.txt', 'Seguimiento de citas'], variant: 'is-mint', featured: true },
      { slug: 'google-ads', num: '02', title: 'Google Ads & Performance Max', deck: 'Search, Shopping, Performance Max, Demand Gen y YouTube. Primero nos aseguramos de que Google cuenta clientes reales, después reconstruimos la estructura y luego Smart Bidding escala lo que funciona. La cuenta sigue a tu nombre.', tags: ['Search', 'PMax', 'Shopping', 'YouTube'], variant: 'is-slate' },
      { slug: 'paid-social', num: '03', title: 'Paid social', deck: 'Meta, LinkedIn, TikTok y Pinterest, elegidos según cómo compran tus clientes. Conectados a tu CRM para que cada plataforma aprenda de ventas reales, con creatividades nuevas cada semana, medidos en leads, reservas o margen.', tags: ['Meta', 'LinkedIn', 'TikTok', 'Pinterest'], variant: 'is-outlined' },
      { slug: 'seo', num: '04', title: 'SEO', deck: 'SEO técnico, de contenidos y multilingüe en español, inglés y alemán. Un backlog priorizado en lugar de un PDF de 90 páginas, enlaces ganados y no comprados, y un trabajo que también suma en la búsqueda con IA.', tags: ['Técnico', 'Contenido', 'Multilingüe', 'SEO local'], variant: 'is-violet' },
      { slug: 'conversion-design', num: '05', title: 'Diseño de conversión (CRO)', deck: 'Landing pages, procesos de reserva, formularios y checkouts. Buscamos dónde abandonan los compradores con intención, lo arreglamos antes de que gastes más en tráfico y hacemos A/B tests donde tu tráfico da para un resultado fiable.', tags: ['Landing pages', 'Formularios', 'A/B testing'], variant: 'is-yellow' },
      { slug: 'analytics', num: '06', title: 'Analítica y tracking', deck: 'Etiquetado server-side, Consent Mode v2, APIs de conversiones, conversiones offline desde el CRM y GA4 bien configurado, para que las plataformas publicitarias aprendan de clientes reales. La base sobre la que se apoya todo lo demás.', tags: ['GA4', 'Server-side', 'Consent Mode', 'Dashboards BI'], variant: 'is-outlined' },
      { slug: 'creative', num: '07', title: 'Producción creativa', deck: 'Anuncios en vídeo, estáticos y UGC hechos para medios de pago, con briefings de quienes compran los medios y producción semanal, para que siempre haya algo nuevo que probar.', tags: ['Vídeo', 'Estático', 'UGC', 'Plantillas'], variant: 'is-pink' },
      { slug: 'visibility-engineering', num: '08', badge: 'Estrella', title: 'Visibility Engineering', deck: 'SEO, visibilidad en IA (GEO), PR digital y gestión de la reputación en un solo plan, con un backlog y un informe mensual. Para que la marca que posiciona Google, la que describe la IA y la que comprueban tus compradores sea la misma.', tags: ['GEO', 'SEO', 'PR digital', 'Reputación'], variant: 'is-mint' },
      { slug: 'geo-audit', num: '09', badge: 'Gratis', title: 'Auditoría GEO', deck: 'Gratis: qué dicen ChatGPT, Perplexity, Gemini y los AI Overviews de Google sobre tu marca, en qué fuentes se apoyan y dónde aparecen tus competidores en tu lugar. Un informe escrito y una lista priorizada de qué arreglar primero.', tags: ['GEO', 'Búsqueda con IA', 'Auditoría'], variant: 'is-outlined' },
    ],
  },

  serviceDetail: {
    'ai-visibility': {
      metaTitle: 'Visibilidad en IA (GEO): ChatGPT y Perplexity | pmax',
      metaDesc: 'Que ChatGPT, Perplexity, Gemini y los AI Overviews de Google te citen: rastreo, datos de entidad y pruebas fiables, medido por motor. Tarifa fija.',
      headline: <>Visibilidad<br />en IA <em>(GEO)</em>.</>,
      deck: 'Cuando alguien pide a ChatGPT, Perplexity, Gemini, Claude o a los AI Overviews de Google una recomendación en tu sector, trabajamos para que tu marca forme parte de la respuesta. Con pruebas, no con trucos, y medido motor a motor para que veas qué ha cambiado de verdad.',
      stats: [
        { num: 'Por motor', label: 'líneas base y cuadros de mando separados, porque cada motor de IA cita fuentes distintas' },
        { num: '2.º turno', label: 'comprobamos si tu marca sigue en la respuesta tras la pregunta de seguimiento del comprador, no solo en la primera' },
        { num: '0', label: 'atajos. La visibilidad en IA se gana, no se fuerza.' },
      ],
      prose: (
        <>
          <p>Durante veinte años, «hacer SEO» significaba conseguir enlaces y posicionarse en Google. Eso sigue importando, pero ya no es todo. Hoy la gente le pide a ChatGPT que le recomiende un software B2B, le pide a Perplexity que compare tres instaladores solares y recibe la respuesta de Gemini sin abrir ninguna página de resultados. Cada uno de esos momentos es una venta que tu SEO de siempre quizá no esté ganando.</p>
          <p><strong>La pregunta ya no es «¿posicionamos?», sino «¿nos citan, y es verdad lo que la IA dice de nosotros?».</strong></p>
          <p>La Generative Engine Optimisation (GEO, visibilidad en IA, optimización para la búsqueda con IA) es el trabajo de conseguir que los grandes modelos de lenguaje encuentren tu marca, entiendan lo que haces y te recomienden con confianza. Comparte la base con el SEO y le añade una capa de trabajo sobre los datos de entidad, los datos estructurados y las pruebas de terceros que tienen en cuenta los modelos de IA. En esta página te contamos cómo hacemos ese trabajo, cómo lo medimos y cuándo te diríamos que no lo contrates.</p>

          <h2>Para quién es</h2>
          <p>La visibilidad en IA da resultados antes allí donde los compradores investigan antes de comprar:</p>
          <ul>
            <li><strong>Software B2B y servicios profesionales</strong>, donde la lista de candidatos se arma cada vez más en una ventana de chat.</li>
            <li><strong>Compras de consumo meditadas</strong>: inmobiliaria, energía solar, salud, hostelería, automoción.</li>
            <li><strong>Marcas que venden en más de un idioma.</strong> Trabajamos en español, inglés y alemán, y una marca puede estar bien descrita en un idioma y no aparecer en otro.</li>
          </ul>
          <p>Si vendes algo que la gente busca en Google antes de comprar, ahora también se lo pregunta a la IA.</p>

          <h2>Cómo empieza un proyecto</h2>
          <p>La mayoría de clientes empieza con nuestra <a href="/es/services/geo-audit/">auditoría GEO</a> gratuita: una foto de lo que dicen hoy de ti las plataformas de IA, de qué fuentes tiran y dónde aparecen tus competidores y tú no. Si después trabajamos juntos, empezamos escuchando: a quienes venden, a quienes llevan la web y las preguntas que de verdad hacen tus compradores.</p>
          <p>Con eso montamos el conjunto de prompts, la lista fija de preguntas que seguiremos durante todo el proyecto. Cubre cada fase de la compra, en cada idioma en el que vendes, y cada prompt lleva su propia pregunta de seguimiento. Después recibes un plan por escrito y un alcance cerrado.</p>

          <h2>Cómo medimos: primero el método, después los resultados</h2>
          <p>Medimos la visibilidad en IA con <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, una plataforma de seguimiento de citas en IA. Para que lo sepas desde el principio: nuestro fundador, Philipp Enders, es uno de sus cofundadores. El seguimiento está incluido en todos los retainers de visibilidad en IA, y a pmax.online lo medimos igual que a nuestros clientes.</p>
          <p><strong>Los motores que medimos:</strong> ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google, para todos los clientes. CrunchJunkie cubre además Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek, y los añadimos allí donde los usan tus compradores.</p>
          <p>Las respuestas de la IA no son deterministas: haz la misma pregunta dos veces y puedes recibir marcas distintas. Por eso el método importa más que cualquier medición aislada:</p>
          <ul>
            <li><strong>Ejecuciones repetidas, con el tamaño de la muestra a la vista.</strong> Cada porcentaje de nuestros informes va acompañado del número de respuestas que hay detrás. Una cuota de voz sacada de un puñado de respuestas es una pista, no un resultado.</li>
            <li><strong>Citas y menciones, por separado.</strong> Que te nombren en la respuesta y que te enlacen como fuente son cosas distintas, y se arreglan de forma distinta.</li>
            <li><strong>Precisión, no solo presencia.</strong> Registramos lo que dice cada motor sobre ti (servicios, precios, ubicaciones, datos de la fundación) y anotamos cada error. Una respuesta equivocada dicha con seguridad puede costar más que ninguna respuesta.</li>
            <li><strong>Follow-up Survival.</strong> Los compradores afinan la pregunta dentro de la misma conversación. Enviamos la pregunta de seguimiento de cada prompt y comprobamos si tu marca sigue recomendada en el segundo turno, que dice más que aparecer en el primero.</li>
            <li><strong>Citas de tus canales propios.</strong> Nos indicas tus canales fuera de la web (YouTube, LinkedIn, newsletter) y vemos de cuáles tiran los motores de IA y para qué temas.</li>
            <li><strong>Competidores en los mismos prompts.</strong> A quién nombran en tu lugar, en qué contexto y con qué tono.</li>
          </ul>
          <p>Qué mirar en cualquier herramienta de seguimiento, la nuestra incluida: <a href="/es/blog/ai-visibility-tracking-tools-2026/">seguimiento de la visibilidad en IA: qué comprobar antes de contratar</a> y <a href="/es/blog/probar-herramienta-visibilidad-ia/">cómo probar una herramienta durante la prueba gratuita</a>.</p>

          <h2>Arreglar la base</h2>
          <p>La mayoría de webs fallan en visibilidad en IA antes que en SEO. Por eso empezamos por lo poco vistoso:</p>
          <ul>
            <li><strong>Acceso de los rastreadores.</strong> Revisamos robots.txt y las reglas del cortafuegos para GPTBot, OAI-SearchBot, ClaudeBot y PerplexityBot. Los rastreadores de IA se identifican, y una regla de seguridad que los bloquea vuelve invisible tu contenido por bueno que sea.</li>
            <li><strong>Páginas legibles.</strong> Contenido renderizado en el servidor, respuestas 200 limpias y canonicals con sentido. Si los datos solo aparecen después de ejecutar JavaScript, muchos rastreadores de IA no llegan a verlos.</li>
            <li><strong>Datos estructurados.</strong> Marcado Organization, Service, Product, FAQ y Person donde corresponde, para que cada página diga qué es.</li>
            <li><strong>Una página «Sobre nosotros» que las máquinas puedan leer</strong>, con datos verificados que una IA pueda citar: qué haces, dónde, para quién y desde cuándo.</li>
            <li><strong>llms.txt</strong>, donde añadirlo cuesta poco. Te decimos claramente que es una convención emergente, no una señal de posicionamiento demostrada.</li>
          </ul>
          <p>Ese último punto no es una excepción, es la regla. Cada recomendación que hacemos lleva una etiqueta según lo que la respalda: investigación publicada, documentación de la propia plataforma, una convención emergente o una heurística razonable. Así decides dónde poner el esfuerzo sabiendo qué es cada cosa. La lista completa está en <a href="/es/blog/what-is-a-geo-audit/">qué es una auditoría GEO y cómo hacerla</a>.</p>

          <h2>Construir pruebas en las que la IA confía</h2>
          <p>Los grandes modelos de lenguaje citan fuentes que les parecen creíbles. Eso significa una identidad coherente en toda la web (Wikidata, LinkedIn, Crunchbase y los directorios de tu sector), plataformas de reseñas reconocidas en tu categoría, publicaciones especializadas y, sobre todo para Perplexity, hilos relevantes de Reddit. En tu propia web significa contenido que responde de entrada y se deja citar, casos de éxito con cifras comprobables y autores con nombre y experiencia real.</p>
          <p>Construimos esas pruebas con contenido y relaciones públicas digitales dirigidas a las fuentes que los motores ya citan para tus prompts. Si necesitas el programa más amplio de relaciones públicas, visibilidad de directivos y gestión de la reputación, eso es <a href="/es/services/visibility-engineering/">Visibility Engineering</a>.</p>

          <h2>Cada motor es un canal distinto</h2>
          <p>Los dominios que cita cada motor se solapan sorprendentemente poco, así que aparecer en uno no te garantiza nada en otro. Llevamos líneas base separadas y, a menudo, tácticas separadas:</p>
          <ul>
            <li><strong>Perplexity busca primero.</strong> Consulta la web en directo para casi cada pregunta y cita lo que encuentra, así que lo que más pesa es que tus páginas se puedan rastrear y citar. Más en <a href="/es/blog/perplexity-visibility/">cómo mejorar tu visibilidad en Perplexity</a>.</li>
            <li><strong>ChatGPT</strong> se apoya más en lo que sus fuentes ya dicen de ti, así que las palancas principales son las pruebas de terceros y la coherencia de tu entidad. Más en <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">cómo conseguir que ChatGPT, Perplexity y Gemini te citen</a>.</li>
            <li><strong>Los AI Overviews de Google y Gemini</strong> tiran del propio índice de Google, así que el <a href="/es/services/seo/">SEO</a> clásico es el suelo sobre el que se apoyan.</li>
          </ul>

          <h2>Qué recibes cada mes</h2>
          <ul>
            <li><strong>Un informe mensual de visibilidad en IA</strong> por motor: cuota de voz con el tamaño de la muestra, citas y menciones, Follow-up Survival, tono y competidores en los mismos prompts.</li>
            <li><strong>Un registro de precisión</strong> con lo que los motores de IA dicen mal de ti y lo que estamos haciendo con cada error.</li>
            <li><strong>Un backlog abierto</strong> de correcciones técnicas, contenido y relaciones públicas, con estado y responsable, y cada tarea etiquetada según lo que la respalda.</li>
            <li><strong>El tráfico que llega desde la IA</strong>, sacado de tu analítica, para que el trabajo se vea en visitas y solicitudes, no solo en respuestas.</li>
            <li><strong>Una revisión trimestral de estrategia</strong> con tu equipo, para que el trabajo no se separe de los ingresos.</li>
          </ul>

          <h2>Cuánto tarda</h2>
          <p>Depende de tu sector y de la autoridad que ya tenga tu dominio. Las correcciones técnicas, sobre todo el acceso de los rastreadores, pueden notarse antes en motores que buscan en directo, como Perplexity. Cambiar lo que los modelos dicen de ti a base de pruebas de terceros lleva más tiempo, y los sectores muy competidos (servicios financieros, salud, software empresarial) tardan más que los de nicho. Leemos la tendencia a lo largo de los meses, nunca una medición aislada, y en la primera llamada te damos una visión honesta para tu sector.</p>
          <div className="prose-callout">
            <span className="prose-callout-kicker">Una nota sobre honestidad</span>
            <p>La visibilidad en IA no es un truco y no hay victorias de la noche a la mañana. Las agencias que prometen «primeros puestos en ChatGPT en 30 días» o mienten o están haciendo algo que te perjudicará más adelante. Nadie puede garantizar lo que dice un modelo. Lo que sí podemos hacer es arreglar lo que está en tu mano, medir con honestidad y enseñarte las pruebas.</p>
          </div>

          <h2>Cuándo no te conviene invertir en visibilidad en IA</h2>
          <ul>
            <li><strong>Todavía tienes muy poca presencia en la web.</strong> Los motores de IA no pueden citar lo que no existe. Construye primero la web y una presencia básica en fuentes de terceros; la auditoría GEO te dirá si estás en ese punto.</li>
            <li><strong>Tus compradores no investigan.</strong> En compras por impulso o de precio bajo, los canales de pago suelen rendir más con el mismo dinero.</li>
            <li><strong>Necesitas solicitudes en las próximas semanas.</strong> <a href="/es/services/google-ads/">Google Ads</a> puede traer leads en pocos días. La visibilidad en IA, no.</li>
            <li><strong>Tu web no se puede rastrear ni cambiar.</strong> Si nadie puede arreglar el acceso de los rastreadores ni publicar páginas nuevas, arregla antes ese proceso.</li>
            <li><strong>Quieres una posición garantizada.</strong> No podemos vendértela, y nadie honesto puede.</li>
          </ul>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada de antemano y basada en el alcance: cuántos idiomas, cuántos prompts y motores y cuánto trabajo de contenido y relaciones públicas. Los retainers habituales van de 1.500 a 5.000 € al mes. El seguimiento está incluido. Permanencia mínima: tres meses; después, mes a mes. <a href="/es/blog/agency-pricing-honest/">Por qué cobramos así</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué es la Generative Engine Optimisation (GEO)?', a: 'Es la práctica de hacer que tu marca, tus productos y tu contenido se puedan encontrar dentro de los motores de búsqueda con IA cuando los compradores preguntan por tu sector. Comparte la base con el SEO y añade trabajo sobre los datos de entidad, los datos estructurados y las pruebas de terceros que tienen en cuenta los modelos de IA, para que puedan encontrar tu marca, entender lo que haces y recomendarte con confianza.' },
        { q: '¿Cuánto se tarda en conseguir que ChatGPT o Perplexity te citen?', a: 'Depende de tu sector y de la autoridad que ya tenga tu dominio. Las correcciones técnicas, como el acceso de los rastreadores, pueden notarse antes en motores que buscan en directo, como Perplexity. Cambiar lo que los modelos dicen de ti a base de pruebas de terceros lleva más tiempo, y los sectores muy competidos tardan más que los de nicho. Leemos la tendencia a lo largo de los meses, nunca una medición aislada.' },
        { q: '¿Es distinta la visibilidad en IA del SEO?', a: 'Sí, pero comparten la base. El SEO optimiza para posicionar en los resultados de Google. El GEO optimiza para que te citen y te describan bien en la respuesta que genera un motor de IA. Los AI Overviews de Google y Gemini tiran del propio índice de Google, así que el SEO es el suelo, y trabajamos los dos a la vez porque el esfuerzo se suma.' },
        { q: '¿Qué motores de IA medís?', a: 'ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google, para todos los clientes. CrunchJunkie, la plataforma de seguimiento que usamos, cubre además Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek, y los añadimos allí donde los usan tus compradores. Cada motor tiene su propia línea base, porque las fuentes que citan se solapan sorprendentemente poco.' },
        { q: '¿Cómo medís el éxito?', a: 'Con CrunchJunkie, una plataforma de la que nuestro fundador es cofundador. Lanzamos un conjunto fijo de prompts de forma repetida e informamos por motor: cuota de voz con el número de respuestas detrás de cada porcentaje, citas y menciones por separado, la precisión de lo que cada motor dice de ti, si sigues en la respuesta tras la pregunta de seguimiento del comprador y los competidores en los mismos prompts. El tráfico que llega desde la IA, sacado de tu analítica, lo conecta con visitas y solicitudes.' },
        { q: '¿Podéis garantizar que ChatGPT nos recomiende?', a: 'No, y nadie honesto puede. Las respuestas de la IA no son deterministas y los modelos cambian. Lo que sí podemos hacer es arreglar lo que está en tu mano, desde el acceso de los rastreadores y los datos estructurados hasta las pruebas de terceros que citan los motores de IA, y medir el resultado con honestidad cada mes.' },
        { q: '¿Cuánto cuesta el trabajo de visibilidad en IA?', a: 'Una tarifa mensual fija acordada de antemano, según el número de idiomas, prompts y motores y la cantidad de trabajo de contenido y relaciones públicas. Los retainers habituales van de 1.500 a 5.000 € al mes, con el seguimiento incluido. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Cuándo no conviene invertir en visibilidad en IA?', a: 'Cuando todavía tienes muy poca presencia en la web, cuando tus compradores no investigan antes de comprar, cuando necesitas solicitudes en pocas semanas o cuando nadie puede cambiar tu web. En esos casos te recomendaremos construir primero lo básico, empezar por la búsqueda de pago o arreglar antes la web, y te lo diremos en la primera llamada.' },
      ],
    },
    'google-ads': {
      metaTitle: 'Agencia Google Ads con tarifa fija: Search y PMax | pmax',
      metaDesc: 'Search, Shopping y Performance Max para marcas en toda Europa. Primero el tracking, luego pujas sobre margen. Tarifa fija, nunca un % de tu inversión.',
      headline: <>Agencia de Google Ads.</>,
      deck: 'Gestionamos Search, Shopping, Performance Max, Demand Gen y YouTube para marcas de toda Europa, en español, alemán e inglés. El orden es siempre el mismo: primero nos aseguramos de que Google cuenta clientes reales, después reconstruimos la estructura y solo entonces dejamos que Smart Bidding escale lo que funciona. Tarifa mensual fija, nunca un porcentaje de tu inversión, y la cuenta sigue a tu nombre.',
      stats: [
        { num: '2,2×', label: 'más leads con el mismo presupuesto (centro de formación con tres sedes, mar–jul 2026 frente a 2025)' },
        { num: '+27 %', label: 'de ingresos en Google Ads con el mismo presupuesto (Gabiona, cinco mercados europeos)' },
        { num: '−60 %', label: 'de coste por clic (IMERO, 11 idiomas)' },
        { num: '0 %', label: 'de tu inversión publicitaria cobrado como honorario' },
      ],
      prose: (
        <>
          <h2>Para quién es</h2>
          <p>Gestionamos Google Ads para tres tipos de negocio, la mayoría con ventas en varios países o idiomas:</p>
          <ul>
            <li><strong>Tiendas online</strong> con Shopping y Performance Max, donde el feed y el margen deciden más que las pujas. <a href="/es/cases/gabionas/">Gabiona</a> vende en cinco mercados europeos.</li>
            <li><strong>Negocios que viven de captar solicitudes</strong>: centros de formación, servicios B2B, redes de franquicias. Lo difícil es enseñarle a Google qué solicitud vale algo de verdad.</li>
            <li><strong>SaaS y productos regulados</strong>, con un camino largo del clic al cliente. <a href="/es/cases/imero/">IMERO</a> tiene campañas en 11 idiomas.</li>
          </ul>
          <p>Trabajamos desde Calvià, en Mallorca. Si tus campañas van dirigidas a España en concreto (CPC por regiones, catalán, configuración del Merchant Center para España), consulta nuestra página de <a href="/es/agencia-google-ads-espana/">agencia de Google Ads en España</a>. Para tiendas online, la página de <a href="/es/agencia-google-ads-ecommerce/">agencia de Google Ads para ecommerce</a> entra en detalle en Shopping, Performance Max y el feed. Aquí explicamos cómo llevamos una cuenta, venda donde venda.</p>

          <h2>Lo que casi siempre encontramos al heredar una cuenta</h2>
          <ul>
            <li><strong>Conversiones que no son clientes.</strong> Se cuentan visitas de página como conversiones y faltan solicitudes reales, así que Smart Bidding se vuelve muy bueno comprando lo que no es. En la cuenta de un <a href="/es/cases/centro-formacion-google-ads/">centro de formación</a>, una campaña nacional gastaba más o menos una cuarta parte del presupuesto anual a unos 570 € por conversión. Y eso con la definición antigua, la que maquillaba los números.</li>
            <li><strong>Performance Max quedándose con las búsquedas de marca.</strong> Sin exclusión de marca, PMax compra clics de gente que ya buscaba tu nombre y se apunta ventas que habrían llegado igual. El ROAS parece excelente. Clientes nuevos, pocos.</li>
            <li><strong>Un solo presupuesto para productos muy distintos.</strong> Margen alto y bajo en el mismo grupo de recursos, con un único objetivo basado en ingresos.</li>
            <li><strong>Objetivos que nadie ha vuelto a mirar.</strong> Desde el <a href="/es/blog/performance-max-bidding-change-august-2026/">cambio de pujas de Google del 17 de agosto de 2026</a>, las campañas limitadas por presupuesto se quedan cerca del objetivo fijado en vez de mejorarlo. Un objetivo que nadie ha mirado en meses probablemente te está costando dinero ahora.</li>
          </ul>
          <p>Nada de esto es difícil de arreglar. Hace falta alguien que abra la cuenta cada semana y haga el trabajo poco vistoso.</p>

          <h2>Los primeros 90 días</h2>
          <p>El orden importa más que cualquier táctica. Si tocas las pujas antes de que el tracking esté bien, la cuenta solo mejora en lo equivocado.</p>
          <h3>Días 1–14: acceso y diagnóstico</h3>
          <p>Nos das acceso de lectura a Google Ads, Merchant Center, GA4 y tu CRM si lo tienes. Empezamos escuchando: leemos la cuenta y hablamos con quien conoce tus márgenes y sabe cómo se cierra una venta. En cinco días laborables recibes un diagnóstico de una página con las tres mayores fugas y su tamaño aproximado. Sin presentación.</p>
          <h3>Días 15–45: primero la medición, después las pujas</h3>
          <p>Acordamos contigo qué cuenta como conversión (una compra, una solicitud cualificada, una llamada agendada, un registro) y sacamos todo lo demás de los objetivos de puja. Luego arreglamos la medición (detalles más abajo). El tracking nuevo convive con el antiguo entre cuatro y seis semanas y se cuadra antes de cambiar nada. Cambiar el objetivo de conversión es uno de los pocos cambios que <a href="/es/blog/google-ads-fase-aprendizaje-black-friday-2026/">reinician el aprendizaje de Google</a>, así que lo hacemos una vez y a propósito.</p>
          <h3>Días 15–60: estructura</h3>
          <p>Separamos marca y genéricas, ponemos barreras a Performance Max y apagamos lo que solo gasta. Las campañas antiguas siguen activas hasta que la estructura nueva tiene historial suficiente para pujar bien. En el centro de formación siguieron con «Maximizar clics» hasta abril, así que el flujo de solicitudes nunca se cortó.</p>
          <h3>Días 60–90: objetivos reales y primeras pruebas</h3>
          <p>Los objetivos salen de lo que vale un cliente para ti: ROAS objetivo sobre el margen bruto, no sobre los ingresos, o un CPA objetivo a partir de tu tasa de cierre y tu ticket. Un cambio de objetivo por campaña y ciclo de conversión. Cada cambio se juzga tras dos ciclos de conversión o dos semanas, lo que sea más largo. Solo entonces planteamos pruebas de funciones de PMax o de AI Max. Hacia el día 90 llega la primera revisión trimestral con tu equipo.</p>

          <h2>Cómo estructuramos una cuenta</h2>
          <ul>
            <li><strong>La marca, aparte.</strong> Las búsquedas de marca van en su propia campaña de Search con presupuesto limitado y quedan excluidas de Performance Max. Damos marca y genéricas por separado, porque la marca esconde cómo va el resto. En el centro de formación, los leads sin marca subieron un 114 %.</li>
            <li><strong>Performance Max con barreras.</strong> Lista de exclusión de marca desde el primer día. Grupos de recursos por nivel de margen o categoría, cada uno con su creatividad, su señal de audiencia y su objetivo. Listas de clientes como señal. Temas de búsqueda solo para búsquedas que tus campañas de Search demostrablemente no cubren. Son los <a href="/es/blog/performance-max-2026/">ajustes que cambiamos primero</a>.</li>
            <li><strong>Campañas nuevas revisadas antes de publicarse.</strong> Desde el 4 de diciembre de 2026, las campañas nuevas de PMax usan por defecto imágenes de tus páginas de destino, aunque las imágenes dinámicas estén desactivadas en la cuenta. Lo revisamos en cada campaña nueva, junto con <a href="/es/blog/google-ads-ai-disclosure-label/">el aviso de IA de Google</a>.</li>
            <li><strong>Search donde necesitas control.</strong> Concordancias ajustadas en los términos de mayor intención, revisión semanal de términos de búsqueda y una lista de negativas que crece.</li>
            <li><strong>El feed es el anuncio.</strong> En Shopping y PMax, la calidad de los datos en el Merchant Center y el reparto del catálogo en segmentos rentables deciden lo que puede hacer la puja. En Gabiona, el presupuesto fue a las líneas de producto con demanda real fuera de Alemania, no a partes iguales por todo el catálogo.</li>
            <li><strong>Una estructura que sigue al cliente.</strong> En el centro de formación, una campaña de marca y otra genérica por sede. En la red de distribuidores de Luxaflex: marca, producto genérico, términos locales asignados al distribuidor más cercano y ofertas sincronizadas con su stock.</li>
          </ul>

          <h2>Cómo comprobamos los datos de conversión</h2>
          <ol>
            <li><strong>¿Qué cuenta Google?</strong> Cada acción de conversión, qué la dispara y si significa dinero. Un formulario enviado cuenta. Una visita a la página de contacto, no.</li>
            <li><strong>¿Sobrevive al consentimiento y a los navegadores?</strong> Etiquetado del lado del servidor, Consent Mode v2 y conversiones mejoradas. Cada paso está en la <a href="/es/blog/tracking-setup-guide/">guía de tracking</a>.</li>
            <li><strong>¿Cada conversión lleva un valor?</strong> Sin valores, Smart Bidding cuenta leads en vez de sopesarlos.</li>
            <li><strong>¿Sabe Google qué pasó después del formulario?</strong> En ciclos de venta largos guardamos el ID de clic en tu CRM y devolvemos a Google cada día los leads cualificados y las ventas cerradas, con el importe real. Lo hemos conectado con HubSpot, Salesforce, Pipedrive, Zoho y Dynamics. <a href="/es/blog/crm-conversion-imports/">Por qué cambia lo que compra el algoritmo</a>.</li>
            <li><strong>¿Cuadran los números de Google con tu contabilidad?</strong> Cada mes comparamos los ingresos de la plataforma con tus ventas reales y buscamos menos de un 15 % de diferencia. Si es más, algo en la cadena está roto.</li>
          </ol>
          <p>Cuando cambia el tracking, decimos qué supone para la comparación interanual. En el centro de formación, 2025 todavía contaba visitas de página. Por eso los porcentajes son orientativos y las cifras absolutas van al lado.</p>

          <h2>Cómo probamos Performance Max y AI Max</h2>
          <p>Para AI Max en Search, Google habla de un 14 % más de conversiones o de valor de conversión con un CPA similar. Es una media de anunciantes que decidieron activarlo, no una previsión para tu cuenta. Así que primero probamos:</p>
          <ol>
            <li><strong>¿Hay algo que encontrar?</strong> Qué parte de tus conversiones viene de la marca, qué concordancias usas, qué términos nuevos han convertido en los últimos 90 días y si tus páginas responden a las búsquedas vecinas. Si no hay nada que encontrar, te lo decimos y te ahorras seis semanas.</li>
            <li><strong>Criterios por escrito y todo lo demás congelado.</strong> Métrica y umbral de éxito antes de empezar. Presupuesto, objetivo, estrategia de puja, palabras clave y páginas de destino no se tocan.</li>
            <li><strong>Arranque fuera de la medición.</strong> Unas dos semanas que no cuentan en la evaluación y, después, al menos cuatro semanas de medición.</li>
            <li><strong>Una función, una campaña.</strong> El experimento de AI Max de Google reparte el tráfico dentro de una sola campaña, más limpio que duplicarla y poner a las dos copias a pujar entre sí. Si no está disponible, queda una comparación antes/después con todo congelado, y el informe dice que es una prueba más débil.</li>
            <li><strong>La búsqueda más valiosa, por separado.</strong> En una prueba con una campaña de marca en la primavera de 2026, las conversiones a nivel de campaña bajaron un 9 %. La búsqueda más valiosa perdió un 29 %, y esa sola línea explicaba toda la caída. Cerca del 60 % del tráfico de AI Max solo aparecía como «otros términos de búsqueda». El análisis es una muestra, y así lo contamos.</li>
            <li><strong>Quedarse con lo encontrado.</strong> Los términos nuevos que convierten pasan a ser palabras clave propias, salga como salga la prueba.</li>
          </ol>
          <p>Smart Bidding Exploration en PMax lo tratamos igual: una o dos campañas, conversiones incrementales medidas, nunca en toda la cuenta por un aumento reportado. El método completo: <a href="/es/blog/como-probar-ai-max/">cómo probar AI Max sin engañarte</a>.</p>

          <h2>Qué recibes</h2>
          <ul>
            <li><strong>Cada semana:</strong> los lunes, ritmo de presupuesto, objetivos, negativas y rendimiento de los recursos. Los viernes pausamos lo que queda por debajo del umbral y preparamos el briefing creativo de la semana siguiente, para tu equipo o el nuestro.</li>
            <li><strong>Cada mes:</strong> un informe escrito con qué ha cambiado y por qué, qué hemos aprendido y qué viene después. Medido contra el beneficio bruto y no contra el ROAS de la plataforma, con marca y genéricas por separado.</li>
            <li><strong>Cada trimestre:</strong> una revisión de estrategia con tu equipo comercial.</li>
            <li><strong>Una persona con experiencia en tu cuenta.</strong> El fundador, Philipp Enders, sigue llevando cuentas personalmente. pmax es Google Partner y Microsoft Advertising Partner.</li>
            <li><strong>Transparencia total.</strong> La cuenta es tuya y nosotros entramos como administradores. Cada cambio queda en el historial, y si te vas, todo se queda contigo.</li>
          </ul>

          <h2>Cuándo te desaconsejamos Google Ads</h2>
          <ul>
            <li><strong>Todavía nadie busca lo que vendes.</strong> Google es el sitio más barato para encontrar a quien ya quiere tu producto. Crear demanda se le da mal. Por eso en IMERO añadimos Display y YouTube para compradores que aún no sabían que tenían el problema. Para algunas marcas, Meta funciona mejor: <a href="/es/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs. Meta vs. TikTok</a>.</li>
            <li><strong>Tu tracking no distingue un lead de una visita.</strong> Entonces primero el tracking. Si quieres, nuestro <a href="/es/services/analytics/">servicio de analítica</a> se encarga solo de eso.</li>
            <li><strong>El presupuesto no da para el algoritmo.</strong> En un mercado local pequeño, nuestro mínimo ronda los 800 € al mes de inversión. Con 500 €, las campañas limitadas por presupuesto rara vez generan datos suficientes para Smart Bidding. Lo que da de sí cada presupuesto: <a href="/es/blog/was-kostet-google-ads/">cuánto cuesta Google Ads</a>.</li>
            <li><strong>La página de destino no convierte el clic.</strong> A veces el <a href="/es/services/conversion-design/">diseño de conversión</a> tiene que ir antes que más inversión.</li>
            <li><strong>Performance Max no encaja con tu catálogo.</strong> Si los márgenes varían mucho, necesitas controlar palabras clave concretas o solo tienes formularios como conversión, trabajamos con Search y Shopping, con más control.</li>
            <li><strong>Lo correcto es gastar menos.</strong> Recortar gasto inútil en PMax, pausar campañas de poco margen o pasar presupuesto a SEO le cuesta dinero a una agencia que cobra un porcentaje. A nosotros no, así que lo decimos.</li>
          </ul>

          <h2>Resultados de cuentas que gestionamos</h2>
          <ul>
            <li><strong><a href="/es/cases/centro-formacion-google-ads/">Centro de formación con tres sedes, Alemania</a>:</strong> 250 leads de marzo a julio de 2026, frente a 115 un año antes, con un gasto casi idéntico (10.272 € frente a 10.552 €). Coste por lead de 92 € a 41 € (−55 %).</li>
            <li><strong><a href="/es/cases/gabionas/">Gabiona, e-commerce de jardín y exterior</a>:</strong> +27 % de ingresos en Google Ads, +33 % de ticket medio y +79 % de clics interanual, con el mismo presupuesto, en cinco mercados europeos.</li>
            <li><strong><a href="/es/cases/imero/">IMERO e-label, SaaS</a>:</strong> −60 % de CPC y +307 % de registros interanual, en 11 idiomas.</li>
            <li><strong><a href="/es/cases/luxaflex/">Red de distribuidores Luxaflex</a>:</strong> en tres años, el coste por lead bajó un 93 % y las solicitudes de contacto mensuales subieron un 3.191 %, con un +184 % de visitas a showrooms en una red de más de 60 franquiciados.</li>
          </ul>
          <p>Más en nuestros <a href="/es/cases/">casos de éxito</a>.</p>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada antes de empezar, nunca un porcentaje de tu inversión. Los retainers habituales van de 1.500 a 5.000 € al mes según el alcance y el número de canales. La inversión se la pagas tú directamente a Google, y nosotros no tocamos ese dinero. Como nuestro honorario no sube con tu gasto, no tenemos ningún motivo para empujarte a invertir más, y a veces te recomendamos menos. <a href="/es/blog/agency-pricing-honest/">Por qué cobramos así</a>. Tarifa por día, precios publicados en el mercado y cómo comparar ofertas: <a href="/es/precios/">Precios</a>.</p>
          <p>Permanencia mínima: tres meses; después, mes a mes.</p>
        </>
      ),
      faqs: [
        { q: '¿Cuánto cobra pmax por gestionar Google Ads?', a: 'Una tarifa mensual fija, acordada antes de empezar. Los retainers habituales van de 1.500 a 5.000 € al mes según el alcance y el número de canales. Nunca cobramos un porcentaje de tu inversión, y la inversión se la pagas tú directamente a Google. Como nuestro honorario no sube con tu presupuesto, no tenemos motivo para recomendarte gastar más.' },
        { q: '¿La cuenta de Google Ads sigue siendo nuestra?', a: 'Siempre. La cuenta es tuya desde el primer día y nosotros entramos como administradores. Cada cambio queda en el historial. Si te vas, te quedas con todo: estructura, datos y aprendizajes.' },
        { q: '¿Cuánto se tarda en ver resultados?', a: 'El diagnóstico de una página lo tienes en cinco días laborables. Los arreglos de estructura (tracking, exclusiones de marca, presupuesto por margen) van primero y suelen ser los que más desbloquean. Juzgamos cada cambio tras dos ciclos de conversión o dos semanas, lo que sea más largo. El crecimiento que se va acumulando lleva más tiempo, y en la primera llamada te decimos qué es realista para tu cuenta.' },
        { q: '¿Usáis Performance Max? ¿Cómo evitáis que se apunte las búsquedas de marca?', a: 'Sí, con barreras. Cada campaña de PMax lleva una lista de exclusión de marca desde el primer día, y la marca va en su propia campaña de Search. Separamos los grupos de recursos por nivel de margen o categoría, cada uno con su objetivo, y calculamos los objetivos sobre el margen bruto, no sobre los ingresos. Damos marca y genéricas por separado para que el tráfico de marca no maquille los números.' },
        { q: '¿Deberíamos activar AI Max en nuestras campañas de Search?', a: 'Solo después de una prueba. Primero miramos si hay demanda sin descubrir fuera de tu lista de palabras clave. Si la mayoría de conversiones viene de términos de marca, normalmente no la hay. Si la hay, ponemos los criterios de éxito por escrito, congelamos presupuesto y objetivos, dejamos fuera unas dos semanas de arranque, medimos al menos cuatro semanas y damos tu búsqueda más valiosa por separado. Los términos que encuentre y conviertan pasan a ser palabras clave en cualquier caso.' },
        { q: '¿Hay un presupuesto mínimo o una permanencia mínima?', a: 'La permanencia mínima es de tres meses; después puedes irte cuando quieras, mes a mes. En presupuesto, en un mercado local pequeño nuestro mínimo ronda los 800 € al mes de inversión, porque por debajo Smart Bidding no recibe datos de conversión suficientes. Si tu presupuesto se queda corto para lo que quieres conseguir, te lo decimos en la primera llamada.' },
        { q: '¿Cuándo nos desaconsejaríais Google Ads?', a: 'Cuando todavía nadie busca lo que vendes, porque Google capta demanda mejor de lo que la crea. Cuando tu tracking no distingue un lead real de una visita de página. Cuando el presupuesto no da para Smart Bidding o la página de destino no convierte el clic. En esos casos te lo decimos, y te decimos qué arreglar primero o qué canal probar antes.' },
      ],
      relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Centro de formación: 2,2× más leads con el mismo presupuesto' },
    },
    'paid-social': {
      metaTitle: 'Agencia de paid social — Meta, LinkedIn y TikTok | pmax',
      metaDesc: 'Agencia de paid social para Meta, LinkedIn, TikTok y Pinterest: canal según cómo vendes, tracking conectado al CRM, creatividad semanal y tarifa fija.',
      headline: <>Agencia de paid social.</>,
      deck: 'Meta, LinkedIn, TikTok y Pinterest, elegidos según cómo compran tus clientes. Conectamos cada plataforma a tu CRM para que aprenda de ventas reales, y la alimentamos con creatividades nuevas cada semana. Lo medimos en leads, reservas o margen, no en alcance.',
      stats: [
        { num: 'Tarifa fija', label: 'nunca un porcentaje de tu inversión publicitaria' },
        { num: '+9,4 %', label: 'de recuerdo publicitario estimado, campaña de marca en Meta para Jaguar Land Rover (2020, dirigida por nuestro fundador antes de pmax)' },
        { num: '−48 %', label: 'de CPM frente al benchmark global de LinkedIn, campaña de eventos para un inversor de capital riesgo (2020, dirigida por nuestro fundador antes de pmax)' },
        { num: '3', label: 'APIs de conversiones que conectamos en las plataformas que gestionamos: Meta, LinkedIn y TikTok' },
      ],
      prose: (
        <>
          <p>La mayoría de cuentas de paid social que nos piden revisar no fallan por falta de presupuesto, sino por estructura. La plataforma no encaja con cómo compra el cliente. El tracking le dice al algoritmo que un formulario es una venta. Y no hay creatividades nuevas suficientes para que la plataforma encuentre compradores nuevos. Aquí explicamos cómo resolvemos cada punto, y cuándo te recomendaríamos no hacer paid social.</p>
          <p>Estamos en Calvià, Mallorca. Nuestro fundador, Philipp Enders, sigue llevando cuentas él mismo y escribe la mayor parte de nuestro blog. Los artículos enlazados profundizan más de lo que puede una página de servicio.</p>

          <h2>Qué plataforma, para qué negocio</h2>
          <p>Partimos de cómo compra tu cliente, no de dónde fue el presupuesto el año pasado. Google capta la demanda que ya existe. Meta, TikTok y Pinterest la crean. LinkedIn es la única en la que segmentas por cargo y sabes que llegas a esa persona.</p>
          <div className="cmp-table-wrap">
            <table className="cmp-table">
              <thead><tr><th>Tu negocio</th><th>Por dónde solemos empezar</th><th>Normalmente no</th></tr></thead>
              <tbody>
                <tr><th>Tienda online, productos de impulso o precio bajo</th><td>Meta y TikTok, junto a Google</td><td>Pinterest</td></tr>
                <tr><th>Tienda online, ticket medio por encima de ~200 €</th><td>Primero Google; Meta para remarketing</td><td>TikTok</td></tr>
                <tr><th>Hotel, chárter o experiencia en Mallorca</th><td>Meta antes de la temporada; TikTok si puedes grabar vídeo</td><td>—</td></tr>
                <tr><th>Servicio B2B donde un cliente vale 5.000 € o más</th><td>LinkedIn, junto a Google Search</td><td>TikTok</td></tr>
                <tr><th>Interiorismo, protección solar, bodas</th><td>Pinterest, como una capa más del retargeting</td><td>—</td></tr>
                <tr><th>Servicio local para residentes (dentista, gimnasio, despacho)</th><td>Meta con segmentación por radio, todo el año</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Meta (Facebook e Instagram)</h3>
          <p>En Meta, las marcas de consumo crean demanda a escala, siempre que puedan seguir aportando creatividades. Además, sigue siendo el canal de remarketing más fuerte del e-commerce: anuncios dinámicos de producto alimentados con datos propios a través de la API de Conversiones.</p>
          <p>En el turismo de Mallorca, el momento importa más que la segmentación. Los viajeros germanohablantes están activos en Instagram entre cuatro y ocho semanas antes de viajar, así que las campañas para turistas arrancan en febrero y marzo, tienen su pico en mayo y junio y siguen hasta octubre. Los negocios que atienden a residentes necesitan otra cosa: segmentación por radio y un presupuesto estable todo el año.</p>
          <h3>LinkedIn</h3>
          <p>LinkedIn segmenta por lo que los miembros declaran de sí mismos: cargo, nivel, tamaño de empresa, sector. Si te diriges a socios directores de despachos de abogados en España, llegas a ellos. Esa precisión cuesta. El CPM en España ronda los 25–65 €, frente a 8–15 € para una audiencia B2B parecida en Meta, así que lo que decide es el coste por lead <em>cualificado</em>. Nuestra regla práctica: si un cliente nuevo vale 5.000 € o más, LinkedIn suele compensar. Por debajo de unos 2.000 € por operación, rara vez, y es mejor empezar por Google Search. Más en <a href="/es/blog/linkedin-ads-b2b-spain/">LinkedIn Ads para B2B en España</a>.</p>
          <h3>TikTok</h3>
          <p>TikTok reparte los vídeos según lo que cada persona ha visto antes, no según a quién sigue. Por eso funciona bien para descubrir: 20 segundos de un catamarán fondeado pueden meterle la idea de un viaje a alguien que no buscaba nada. Tiene el CPM más barato de las grandes plataformas, y también es donde más fácil se pierde dinero si no puedes producir vídeo a buen ritmo. Para tiendas online con un ticket medio por encima de unos 200 €, rara vez es rentable; las cifras están en nuestra <a href="/es/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">comparativa Google vs. Meta vs. TikTok</a>. Ver también <a href="/es/blog/tiktok-ads-mallorca-tourism/">TikTok Ads para el turismo en Mallorca</a> y <a href="/es/blog/tiktok-organic-paid/">por qué los Spark Ads funcionan mejor que promocionar publicaciones</a>.</p>
          <h3>Pinterest</h3>
          <p>Pinterest funciona para compras que la gente planifica visualmente durante semanas: interiorismo y protección solar, muebles, bodas, moda, cocina y bricolaje. Los clics son baratos, con CPC de unos 0,10–1,50 €, y ahí está la trampa: es fácil comprar alcance que nunca convierte. A Pinterest lo juzgamos solo por el coste por venta o por visita cualificada al showroom. Más en <a href="/es/blog/pinterest-ads-home-interiors-local-2026/">para quién funcionan realmente los Pinterest Ads</a>.</p>

          <h2>Cuándo el paid social no es el canal adecuado</h2>
          <p>Preferimos perder un encargo a gestionar un canal que no se va a pagar. Te lo desaconsejamos cuando:</p>
          <ul>
            <li><strong>Tus clientes ya buscan lo que vendes.</strong> <a href="/es/services/google-ads/">Google Ads</a> capta esa intención más barato. Una búsqueda de «abogado inmobiliario Palma» es una señal de compra más fuerte que cualquier impresión en LinkedIn.</li>
            <li><strong>Nadie puede aportar creatividades.</strong> Los anuncios de Meta se desgastan en semanas y los de TikTok en días. Si nadie (ni tú, ni nosotros, ni tu agencia) puede producir piezas nuevas cada semana, mejor no empezar.</li>
            <li><strong>El presupuesto es demasiado pequeño para que la plataforma aprenda.</strong> Sobre todo LinkedIn necesita suficiente inversión en medios para dar datos útiles. Por debajo de eso es un ejercicio de aprendizaje, no un canal de rendimiento, y te lo diremos en la primera llamada.</li>
            <li><strong>Quieres hacer TikTok solo en verano.</strong> El algoritmo no recuerda nada de una temporada a otra. Un presupuesto pequeño y continuo desde febrero funciona. Ocho semanas en julio, no.</li>
            <li><strong>Vendes B2B y alguien te propone TikTok.</strong> Los responsables de decisión están ahí, pero no en modo compra.</li>
            <li><strong>Tu tracking no distingue un lead de una venta.</strong> Eso va primero. Hasta entonces, cualquier veredicto sobre un canal es una suposición.</li>
          </ul>
          <p>Lo mismo vale para la pregunta de si nos necesitas. Con un presupuesto publicitario pequeño, un retainer de agencia rara vez sale a cuenta para ninguna de las partes, así que gestiónalo tú. Con un presupuesto muy grande en Meta, un equipo propio suele iterar más rápido. Entre medias, una agencia suele salir más a cuenta, porque llevar bien una cuenta de Meta requiere de 8 a 12 horas semanales. En la primera llamada te decimos cuál es tu caso.</p>

          <h2>Cómo montamos las cuentas</h2>
          <h3>Meta</h3>
          <p>Separamos captación y retargeting, cada uno con sus audiencias, creatividades y límite de frecuencia. En tiendas online suele significar Advantage+ Shopping para captación y anuncios dinámicos de producto para retargeting. Dividimos las audiencias por origen del lead, zona e idioma. Las audiencias germanohablantes reciben creatividades escritas en alemán, no traducidas. El retargeting funciona como una secuencia, para que el mensaje encaje con el momento de la reserva o de la compra.</p>
          <p>Cuando un hotel boutique de Calvià nos pasó su cuenta de Meta, que hasta entonces llevaba su propio equipo, encontramos audiencias que nunca se habían renovado, creatividades recicladas de Instagram, un píxel que contaba dos veces las reservas en las que intervenía una OTA y ningún límite de frecuencia. Parte de la solución fue la API de Conversiones, conectada al sistema de gestión del hotel (PMS). <a href="/es/blog/meta-ads-agency-vs-in-house/">El caso completo</a>.</p>
          <h3>LinkedIn</h3>
          <ul>
            <li><strong>Objetivo: generación de leads</strong>, con los formularios Lead Gen de LinkedIn ya rellenados con los datos del perfil. No «visitas al sitio web», la configuración que más encontramos en las cuentas que heredamos.</li>
            <li><strong>Audiencias de unos 80.000–400.000 miembros para España.</strong> Por encima del millón, el lead casi siempre sale demasiado caro. Por debajo de 50.000, la frecuencia se convierte enseguida en un problema.</li>
            <li><strong>De tres a cinco cargos concretos para empezar.</strong> Directores y niveles superiores van separados de los mandos intermedios, porque la creatividad y la llamada a la acción son distintas.</li>
            <li><strong>Exclusiones:</strong> tu lista de clientes como audiencia de exclusión, además de estudiantes y puestos de entrada.</li>
            <li><strong>Segmentación por cargo y una Matched Audience</strong> (visitantes de la web o lista del CRM) en paralelo. La que gane marca cómo escalamos.</li>
            <li><strong>Campañas separadas de awareness, consideración y conversión</strong>, cada una con su audiencia y su formato.</li>
          </ul>
          <p>Mallorca sola es una audiencia sénior pequeña, así que combinamos la isla con toda España y usamos el idioma del perfil para llegar por separado a directivos germanohablantes o angloparlantes.</p>
          <h3>TikTok</h3>
          <p>No invertimos en TikTok hasta que el contenido orgánico nos dice qué funciona: cuatro semanas, tres vídeos por semana. Después elegimos los tres mejores por tiempo medio de visualización y tasa de finalización, no por likes, y los lanzamos como Spark Ads con unos 50 € al día entre los tres. Un test de cuatro semanas sale así por unos 1.400 €. Las tres primeras semanas no tocamos nada mientras la campaña aprende. Los vídeos de creadores, con los derechos de uso acordados, funcionan igual. En cuanto el píxel registra reservas o compras, optimizamos hacia ese evento, no hacia el tráfico.</p>
          <h3>Pinterest</h3>
          <p>La etiqueta de Pinterest (o la API de Conversiones) se instala antes de gastar el primer euro. Sin ella no hay audiencias de visitantes de la web ni forma de saber si algo ha funcionado. Para un showroom, limitamos la entrega a su zona de influencia y ponemos la dirección en la creatividad. Los pines son verticales (2:3), con poco texto, y llevan a una página que coincide con el pin.</p>

          <h2>Tracking: enseñar a la plataforma qué es una venta</h2>
          <p>Si le dices a una plataforma que el objetivo es un formulario, te traerá los formularios más baratos: la menor intención, las empresas más pequeñas, los cargos equivocados. Por eso el tracking va antes de escalar:</p>
          <ul>
            <li><strong>Etiquetado server-side</strong> en un subdominio tuyo (normalmente track.tudominio.com), para que los datos lleguen a las plataformas desde tu servidor y no desde un navegador que los bloquea.</li>
            <li><strong>APIs de conversiones</strong> (la Conversions API de Meta, la de LinkedIn y la Events API de TikTok) que envían datos propios cifrados con hash, con consentimiento.</li>
            <li><strong>Conversiones desde tu CRM.</strong> El identificador del clic (fbclid en Meta, li_fat_id en LinkedIn) se guarda con el lead. Cuando el lead se cualifica o se cierra, ese evento vuelve a la plataforma con su valor real. Así el algoritmo busca compradores, no gente que rellena formularios.</li>
            <li><strong>Una conciliación mensual</strong> de los ingresos que declaran las plataformas con tu contabilidad. Buscamos menos de un 15 % de diferencia. Si es mayor, algo en la cadena está roto.</li>
          </ul>
          <p>Todas las plataformas se atribuyen más de lo que les toca. En nuestras propias mediciones trimestrales, Meta se sobreatribuye en torno a un 25–40 % y TikTok un 35–55 %. Por eso informamos con los datos de tu CRM y usamos las cifras de las plataformas para dirigir, no para juzgar. La parte técnica forma parte de nuestro <a href="/es/services/analytics/">servicio de analítica y tracking</a>. El método está en <a href="/es/blog/crm-conversion-imports/">conversiones offline desde el CRM</a>.</p>

          <h2>Creatividad: qué probamos y con qué frecuencia</h2>
          <ul>
            <li><strong>El equipo de medios hace el briefing creativo, no al revés.</strong> El brief dice para qué grupo de anuncios es la pieza, qué gancho hay que probar, con qué prueba abre y qué tiene que conseguir la llamada a la acción. La marca entra después.</li>
            <li><strong>Una variable por test.</strong> Si cambias a la vez el gancho, la imagen y la oferta, no aprendes nada. Los ganchos van primero, porque los primeros segundos deciden casi todo el resultado, así que a menudo probamos el mismo cuerpo con distintos arranques.</li>
            <li><strong>Cada viernes</strong> apagamos lo que está por debajo del umbral. <strong>Una vez al mes</strong> elegimos los tres patrones más fuertes y preparamos el brief del mes siguiente a partir de ellos. La biblioteca de lo que funciona para tu marca gana valor con cada ronda.</li>
            <li><strong>El desgaste marca el ritmo.</strong> Los anuncios de Meta suelen agotarse en dos a cuatro semanas y los de TikTok en cinco a catorce días, así que tiene que llegar creatividad nueva cada semana.</li>
            <li><strong>Probamos donde sale más barato.</strong> Un gancho que gana en TikTok suele funcionar también en Meta.</li>
          </ul>
          <p>Podemos producir las creatividades con nuestro <a href="/es/services/creative/">servicio de producción creativa</a> (plantillas de marca, creadores con derechos de uso acordados, edición) o hacer el brief para tu equipo o tu agencia. En la campaña de Jaguar Land Rover que nuestro fundador dirigió en 2020, antes de pmax, la agencia de la propia marca rodó el material y él lo convirtió en una biblioteca de anuncios para los feeds de Facebook e Instagram y para Stories. Más sobre el método: <a href="/es/blog/creative-testing-framework/">tests creativos que se van sumando</a> y <a href="/es/blog/meta-creative-volume/">cómo montar un pipeline creativo para Meta</a>.</p>

          <h2>Dos campañas que nuestro fundador dirigió antes de pmax</h2>
          <p>Las dos campañas que siguen las dirigió en 2020 nuestro fundador, Philipp Enders, antes de fundar pmax en 2023. Las mostramos porque el método es el que seguimos usando.</p>
          <p><strong><a href="/es/cases/automocion/">Jaguar Land Rover: campaña de marca en Meta</a>.</strong> Ocho meses de campañas de awareness en Facebook e Instagram, de abril a noviembre de 2020. La métrica se acordó antes del lanzamiento: recuerdo publicitario, con cada audiencia y formato probados frente a un grupo de control. Funcionaron las ubicaciones automáticas de Meta y después el presupuesto siguió a donde el recuerdo salía más barato, que acabó en torno a 60/40 a favor de Facebook. Resultado: <strong>+9,4 %</strong> de recuerdo publicitario estimado, <strong>−8,5 %</strong> de coste por persona con recuerdo publicitario y <strong>−68 %</strong> de coste por visita a la landing page.</p>
          <p><strong><a href="/es/cases/inversor-capital-riesgo/">Inversor de capital riesgo early-stage: inscripciones a eventos en LinkedIn</a>.</strong> Seis semanas en tres fases: awareness entre CTOs, CEOs y fundadores junto con las listas del propio fondo; después, retargeting a quien había visto el 50 % o el 75 % del primer vídeo; por último, el grupo más reducido. La tasa de visualización completa quedó un <strong>50 % por encima</strong> del benchmark global de LinkedIn y el CPM un <strong>48 % por debajo</strong>. El CTR de la fase de conversión fue un <strong>250 % mayor</strong> que en la de awareness. Hay un resultado que sigue sin explicación: quienes habían visto el 75 % del vídeo respondieron mejor que quienes habían visto el 97 %. El caso lo recoge igualmente.</p>

          <h2>Qué recibes cada mes</h2>
          <ul>
            <li><strong>Una sesión de trabajo semanal</strong> en la que ves qué ha cambiado en la cuenta y por qué.</li>
            <li><strong>La revisión creativa de los viernes:</strong> qué se ha apagado, qué está ganando, qué se prepara a continuación.</li>
            <li><strong>Un informe mensual por escrito</strong> sobre leads, reservas o ingresos de tu CRM, conciliado con las plataformas: qué ha cambiado, qué hemos aprendido, qué probamos después.</li>
            <li><strong>Una revisión trimestral</strong> con tu equipo comercial.</li>
            <li><strong>Una tarifa mensual fija</strong>, acordada antes de empezar, normalmente entre 1.500 y 5.000 € según el número de canales y el alcance. Nunca un porcentaje de la inversión, así que no ganamos nada recomendándote más presupuesto. La inversión publicitaria la pagas tú directamente a las plataformas; nosotros nunca la gestionamos.</li>
            <li><strong>Tu Meta Business Manager sigue siendo tuyo.</strong> Trabajamos dentro como gestores, no como propietarios de la cuenta.</li>
            <li><strong>Permanencia mínima:</strong> tres meses; después, mes a mes.</li>
            <li><strong>Meta Business Partner.</strong> pmax es Meta Business Partner.</li>
          </ul>

          <h2>Cómo empezamos</h2>
          <p>Danos acceso de lectura a tus cuentas publicitarias y te enviamos un diagnóstico de una página con tres cosas concretas que arreglar. Gratis y sin presentación. Si después trabajamos juntos, empezamos escuchando (primero el negocio, luego los datos, luego las plataformas) antes de escribir un plan con un alcance fijo. Lo primero que se arregla suele ser el tracking. La mayoría de cuentas dan datos útiles entre dos y cuatro semanas después del lanzamiento. Una imagen completa del coste por venta y de la saturación de audiencias lleva de seis a doce semanas, y más si el ciclo de venta es largo.</p>
        </>
      ),
      faqs: [
        { q: '¿Con qué plataforma deberíamos empezar?', a: 'Depende de cómo compran tus clientes. Las marcas de consumo y los negocios de hostelería en Mallorca suelen empezar por Meta. Los servicios B2B donde un cliente vale 5.000 € o más empiezan por LinkedIn. TikTok solo tiene sentido si puedes producir vídeo a buen ritmo. Pinterest encaja con compras que se planifican visualmente, como interiorismo, protección solar o bodas. Si tus clientes ya buscan lo que vendes, muchas veces Google Ads va primero.' },
        { q: '¿Qué presupuesto publicitario necesitamos?', a: 'Depende de la plataforma y del objetivo. Un test útil en TikTok son unos 50 € al día durante cuatro semanas, unos 1.400 € en total. En Meta y LinkedIn dimensionamos el presupuesto según lo que quieras conseguir, y si se queda demasiado corto para dar datos útiles, te lo decimos en la primera llamada. La inversión la pagas directamente a las plataformas, aparte de nuestra tarifa.' },
        { q: '¿Cuánto cuesta la gestión de paid social con vosotros?', a: 'Una tarifa mensual fija acordada de antemano, normalmente entre 1.500 y 5.000 € según el número de canales y el alcance. Nunca cobramos un porcentaje de tu inversión, así que no tenemos ningún motivo para empujarte a gastar más. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Producís también las creatividades o solo gestionáis los anuncios?', a: 'Las dos cosas son posibles. Podemos producirlas con nuestro servicio de producción creativa (plantillas de marca, creadores con derechos de uso acordados, edición) o preparar el brief para tu equipo o tu agencia. En ambos casos el brief sale de los datos de medios: qué gancho probar, con qué prueba abrir, qué tiene que conseguir la llamada a la acción.' },
        { q: '¿Cómo sabéis que los resultados son reales si todas las plataformas se atribuyen de más?', a: 'Enviamos las conversiones server-side a través de la Conversions API de Meta, la Conversions API de LinkedIn y la Events API de TikTok, y devolvemos desde tu CRM los leads cualificados y las ventas con su valor real. Una vez al mes conciliamos los ingresos que declaran las plataformas con tu contabilidad y buscamos menos de un 15 % de diferencia. En nuestras mediciones, Meta se sobreatribuye un 25–40 % y TikTok un 35–55 %, por eso informamos con los datos de tu CRM.' },
        { q: '¿Cuánto se tarda en ver resultados?', a: 'La mayoría de cuentas dan datos útiles en dos a cuatro semanas. Una imagen completa del coste por venta y de la saturación de audiencias lleva de seis a doce semanas, y más si el ciclo de venta es largo. En TikTok publicamos primero cuatro semanas en orgánico y después dejamos los primeros Spark Ads tres semanas sin tocar.' },
        { q: '¿Nos conviene más contratar a alguien in-house?', a: 'A veces. Con un presupuesto publicitario pequeño, gestionarlo tú mismo suele tener más sentido que pagar un retainer. Con un presupuesto muy grande en Meta, un equipo propio suele iterar más rápido. Entre medias, una agencia suele salir más a cuenta, porque llevar bien una cuenta de Meta requiere de 8 a 12 horas semanales entre tests creativos, frecuencia, audiencias y atribución.' },
      ],
      relatedCase: { slug: 'automotive', variant: 'is-mint', title: 'Jaguar Land Rover: +9,4 % de recuerdo publicitario en Meta (2020, dirigida por nuestro fundador antes de pmax)' },
    },
    'seo': {
      metaTitle: 'Agencia SEO — técnico, multilingüe y de contenidos | pmax',
      metaDesc: 'SEO para marcas en toda Europa: auditoría técnica, contenido con tus expertos y hreflang bien hecho en ES, EN y DE. Tarifa fija mensual, sin atajos.',
      headline: <>Agencia SEO.</>,
      deck: 'SEO técnico, contenido y SEO multilingüe para marcas de toda Europa, desde Calvià, en Mallorca. Aquí verás qué revisamos, qué recibes cada mes, cuánto tarda y cuándo el SEO no es el canal adecuado para ti.',
      stats: [
        { num: '+365 %', label: 'de ingresos mensuales en ocho meses para LEDXpress (e-commerce, DACH)' },
        { num: '193', label: 'keywords en página 1 para PRIMUNDUS tras rehacer su SEO regional' },
        { num: '0,8 % → 1,9 %', label: 'de CTR orgánico para Unisono Luxury Homes, interanual' },
        { num: 'ES · EN · DE', label: 'idiomas en los que escribimos, implementamos y medimos SEO (en Mallorca, también catalán)' },
      ],
      prose: (
        <>
          <p>Casi todas las agencias SEO enumeran las mismas cuatro cosas: técnico, contenido, enlaces y local. Nosotros también. La diferencia está en lo que hay debajo de cada título, y en los casos en que te diríamos que inviertas el dinero en otra cosa.</p>
          <p>Estamos en Calvià, Mallorca, y trabajamos para marcas de toda Europa. La mayoría de nuestros clientes de SEO venden en mercados de habla alemana, inglesa o española, a menudo en los tres. Cada resultado de esta página sale de un caso de éxito que puedes leer completo.</p>

          <h2>Cómo empieza un proyecto</h2>
          <p>Todo proyecto empieza con una fase de escucha. Necesitamos acceso de lectura a Google Search Console y Analytics (y a Google Ads, si inviertes en él). Hablamos con quienes venden y con quienes mantienen la web. Después recibes un plan por escrito y un alcance cerrado.</p>

          <h2>La auditoría técnica: qué revisamos y cómo</h2>
          <p>Rastreamos la web como lo hace un buscador. Luego lo comparamos con lo que Search Console dice que Google tiene realmente indexado. En la diferencia entre ambos suelen estar los problemas. En una web típica revisamos:</p>
          <ul>
            <li><strong>Rastreo e indexación.</strong> URLs con parámetros, navegación por filtros que genera miles de páginas casi duplicadas, cadenas de canonicals y páginas que consumen presupuesto de rastreo sin convertir nunca.</li>
            <li><strong>Velocidad por plantilla.</strong> Core Web Vitals por tipo de página (categoría, producto, artículo), porque una plantilla lenta arrastra cientos de páginas. Los culpables habituales son el procesado de imágenes y las etiquetas de terceros.</li>
            <li><strong>Enlazado interno.</strong> Si la autoridad pasa de las páginas que reciben enlaces a las páginas que generan ingresos. En e-commerce suele ser el camino de la categoría al producto.</li>
            <li><strong>Datos estructurados.</strong> Marcado Product, Offer, BreadcrumbList, Organization y Review donde es cierto y útil, comprobado con la prueba de resultados enriquecidos de Google.</li>
            <li><strong>Versiones de idioma.</strong> Etiquetas hreflang, una URL propia por idioma y si alguna redirección automática por ubicación le oculta versiones a Google.</li>
            <li><strong>Formularios y medición.</strong> Si un formulario de contacto falla sin que nadie lo note, ninguna mejora de posiciones se convertirá en ventas. Comprobamos que los eventos sobre los que vamos a informar se registran de verdad.</li>
          </ul>
          <p>El resultado es un backlog priorizado, no un PDF de 90 páginas. Cada tarea tiene un responsable, un impacto esperado y un estado, y tus desarrolladores trabajan con la misma lista.</p>
          <p>A veces la conclusión honesta es que el freno es la propia plataforma. En <a href="/es/cases/unisono/">Unisono Luxury Homes</a>, una marca de villas de lujo en Mallorca, el sistema antiguo tenía malos Core Web Vitals y formularios que fallaban con carga. Además, el hreflang chocaba con la detección de idioma de la propia web. Mantuvimos el diseño idéntico, migramos a una tecnología más rápida y solo entonces optimizamos.</p>

          <h2>Investigación de keywords: primero ingresos, luego volumen</h2>
          <p>Una herramienta de keywords te dice cuánta gente busca, pero no si compra. Por eso puntuamos cada objetivo con tres criterios: intención de compra, potencial de tráfico y el margen de lo que vendería la página. Después agrupamos las búsquedas por intención. Así una página sólida cubre todo un grupo de búsquedas, en lugar de cinco páginas flojas compitiendo entre sí.</p>
          <p>Si usas Google Ads, lo convertimos en un banco de pruebas permanente para el SEO. Los términos que ya convierten en tu cuenta de pago nos dicen en pocas semanas qué objetivos orgánicos merecen meses de trabajo. Así ordenamos la hoja de ruta de <a href="/es/cases/ledxpress/">LEDXpress</a>.</p>
          <p>Dos lecciones más del trabajo con clientes:</p>
          <ul>
            <li><strong>Quien busca no siempre es el cliente.</strong> En <a href="/es/cases/primundus/">PRIMUNDUS</a>, un proveedor alemán de cuidados 24 horas, casi nunca busca la persona que necesita los cuidados. Busca la hija, el hijo o la pareja, con otras palabras y otras preocupaciones. La web antigua estaba escrita para el paciente, así que la reescribimos para la familia.</li>
            <li><strong>Algunas categorías aún no tienen demanda de búsqueda.</strong> <a href="/es/cases/preo/">PREO Software AG</a> comercia con licencias de software de segunda mano, una categoría que muchos departamentos de compras ni conocen. Casi nadie busca el producto. Por eso el contenido empieza por los problemas que resuelve y lleva paso a paso hasta las búsquedas con intención de compra.</li>
          </ul>

          <h2>Contenido hecho con quien conoce el tema</h2>
          <p>Identificamos las preguntas que hacen los compradores en cada fase, decidimos qué página responde a cada una y preparamos briefings para las personas de tu empresa que de verdad conocen las respuestas. Nosotros nos encargamos del SEO, los briefings, la edición y la publicación. Tu equipo aporta el conocimiento. Cada pieza lleva un autor real y una fecha.</p>
          <p>El contenido no son solo artículos nuevos:</p>
          <ul>
            <li>En LEDXpress supuso reescribir las páginas de categoría en torno a lo que necesita ver quien compra ese producto. Donde faltaban grupos enteros de búsquedas comerciales, añadimos categorías.</li>
            <li>En PRIMUNDUS supuso una red de páginas regionales. Solo las creamos para localidades con demanda real, porque una página por cada pueblo habría competido consigo misma.</li>
            <li>En Unisono supuso eliminar páginas flojas que no respondían a ninguna intención útil. Las impresiones bajaron a propósito, y las páginas que quedaron subieron de posición.</li>
          </ul>
          <p>No cambiamos la fecha de una página que no ha cambiado. La guía de Google sobre contenido útil lo señala como mala práctica. Cuando cambia algo real (precios, normas, la temporada), actualizamos la página y mostramos un «Última actualización» visible.</p>

          <h2>SEO internacional y multilingüe</h2>
          <p>Aquí es donde tenemos más experiencia práctica. Nuestra propia web funciona en español, inglés y alemán, igual que la de Unisono.</p>
          <p>Lo básico:</p>
          <ul>
            <li>una URL por idioma</li>
            <li>etiquetas hreflang que le indican a Google qué páginas son versiones de la misma</li>
            <li>un selector de idioma visible en cada página</li>
            <li>ninguna redirección automática por IP (Google dice que el análisis de ubicación por IP es «difícil y, por lo general, poco fiable»)</li>
            <li>cada versión escrita o revisada por un hablante nativo, nunca traducida automáticamente</li>
          </ul>
          <p>Lo que casi todas las agencias se saltan es comprobar qué hace Google con todo eso, porque el hreflang es una indicación, no una orden. El 9 de noviembre de 2026 hicimos nuestra comprobación semanal de posiciones desde España, con Google en inglés. pmax.online apareció ocho veces para keywords en inglés, y seis de esos resultados eran nuestras páginas en español. Nuestro hreflang estaba bien. Un informe de posiciones normal habría mostrado ocho posiciones razonables y habría ocultado que la mayoría estaban en el idioma equivocado.</p>
          <p>Por eso medimos cada mercado de idioma por separado y comprobamos qué página posiciona, no solo dónde. El análisis completo está en <a href="/es/blog/posicion-google-lo-que-ve-tu-cliente/">Tu posición en Google no es lo que ve tu cliente</a>. En Shopify, Markets puede gestionar el hreflang, pero la configuración por defecto suele estar mal (más en <a href="/es/blog/shopify-seo-2026/">nuestra checklist de SEO para Shopify</a>).</p>

          <h2>SEO local</h2>
          <p>Para negocios con locales o zonas de servicio, el perfil de Google Business hace gran parte del trabajo. Mantenemos al día categorías, horarios y zonas de servicio. Cuidamos que nombre, dirección y teléfono coincidan en todos los directorios y respondemos las reseñas en el idioma en que se escribieron. Si tienes varias ubicaciones, solo creamos páginas locales donde hay demanda real, como hicimos con PRIMUNDUS. Si tu negocio está en la isla, nuestra página de <a href="/es/agencia-seo-mallorca/">agencia SEO en Mallorca</a> explica el mercado local en cuatro idiomas.</p>

          <h2>Enlaces y autoridad: ganados, no comprados</h2>
          <p>Ganamos enlaces con relaciones públicas digitales, colaboraciones y contenido que merece ser citado, desde fuentes que pesan en tu sector. En PRIMUNDUS fueron fuentes del sector sanitario y de cuidado de mayores en Alemania. En PREO, el ecosistema alemán de software B2B. Nada de redes privadas de blogs ni enlaces de pago: son la forma más rápida de perder meses de trabajo con el siguiente core update.</p>
          <p>La autoridad también se construye en tu propia web: autores con nombre y experiencia real, reseñas auténticas y fechas fiables. Google dice que el E-E-A-T no es en sí un factor de posicionamiento, así que para nosotros describe una página fiable, no una lista de trucos.</p>

          <h2>Qué recibes cada mes</h2>
          <ul>
            <li><strong>Un responsable de SEO sénior</strong> al frente de tu programa, con sesiones de trabajo semanales en las que ves lo que se está haciendo.</li>
            <li><strong>Un backlog abierto</strong> que tu equipo puede consultar: cada corrección y cada contenido, con su estado y su responsable.</li>
            <li><strong>Producción de contenido</strong>, por nuestra parte o junto con tu equipo, como prefieras.</li>
            <li><strong>Un informe mensual por escrito</strong>: qué se ha publicado, qué se ha movido y qué viene después.</li>
            <li><strong>Una revisión trimestral</strong> que relaciona el crecimiento orgánico con los ingresos, no solo con las posiciones.</li>
          </ul>

          <h2>Cómo informamos de los resultados</h2>
          <p>Cada mes informamos de tres niveles y dejamos claro cuál importa:</p>
          <ol>
            <li><strong>Posiciones: un indicador adelantado.</strong> Medidas por mercado de idioma y leídas como tendencia semanal, con la URL que posiciona junto a la posición.</li>
            <li><strong>Tráfico y su calidad:</strong> clics, CTR y qué hacen esas visitas, desde Search Console y Analytics, filtrado por país y búsqueda. Si Search Console y la herramienta de posiciones no coinciden, Search Console está más cerca de lo que vieron tus clientes.</li>
            <li><strong>Contactos, pipeline e ingresos del orgánico: el objetivo real.</strong> Solo funciona si la medición es correcta, y por eso la auditoría la revisa. La configuración a fondo es parte de nuestro servicio de <a href="/es/services/analytics/">analítica y medición</a>.</li>
          </ol>
          <p>Comparamos lo comparable: el mismo periodo del año anterior, o los últimos seis meses frente a los seis anteriores. Y lo decimos cuando una cifra es pequeña. Los clics orgánicos de Unisono solo pasaron de 354 a 381. El cambio de verdad estuvo en el CTR y la posición (más abajo), en una categoría de lujo en la que cada clic vale miles de euros.</p>

          <h2>Resultados de nuestros programas de SEO</h2>
          <ul>
            <li><strong><a href="/es/cases/ledxpress/">LEDXpress</a></strong>, e-commerce de iluminación LED: +365 % de ingresos mensuales en ocho meses. Los clics orgánicos pasaron de 1.030 a 3.430 al mes, la tasa de conversión del 1,45 % al 2,30 % y la posición media de 41,6 a 22,3.</li>
            <li><strong><a href="/es/cases/primundus/">PRIMUNDUS</a></strong>, cuidados 24 horas en Alemania: +535 % de impresiones y +182 % de clics en los últimos seis meses frente a los seis anteriores. 193 keywords en página 1, 79 en el top 3 y 22 en primera posición.</li>
            <li><strong><a href="/es/cases/preo/">PREO Software AG</a></strong>, software B2B: +72,2 % de clics orgánicos interanual y +143 % de keywords en página 1. 132 keywords en página 1, 41 en el top 5 y 25 en el top 3.</li>
            <li><strong><a href="/es/cases/empresa-energetica/">Empresa energética B2B</a></strong>, Alemania: +31 % de impresiones orgánicas interanual y una mejora del 24,4 % en la posición media.</li>
            <li><strong><a href="/es/cases/unisono/">Unisono Luxury Homes</a></strong>, Mallorca: CTR orgánico del 0,8 % al 1,9 % y posición media de 34,9 a 20,2, interanual, con hreflang en inglés, alemán y español.</li>
          </ul>

          <h2>Cuánto tarda</h2>
          <p>Las correcciones técnicas pueden notarse en pocas semanas. Los programas de contenido tardan meses en dar fruto, y un crecimiento orgánico estable y sólido lleva más tiempo todavía.</p>
          <p>Los casos de arriba encajan con eso: las cifras de LEDXpress son a los ocho meses, las de PRIMUNDUS cubren seis meses, y las de PREO y la energética son interanuales.</p>
          <p>Lo que más frena el SEO son los cambios que no se pueden publicar. En la energética, las correcciones técnicas eran lo fácil. Lo difícil era aprobarlas en una empresa cotizada y regulada, y el ritmo lo marcaba la aprobación más lenta. Quien te prometa la primera página en pocas semanas, o miente o está asumiendo riesgos.</p>

          <h2>Cuándo el SEO no es el canal adecuado</h2>
          <p>Preferimos decírtelo antes de firmar que a los seis meses. Probablemente el SEO no sea la primera inversión adecuada si:</p>
          <ul>
            <li><strong>Necesitas contactos en las próximas semanas.</strong> La búsqueda de pago puede traer leads a los pocos días del lanzamiento si la cuenta está bien montada. El SEO no puede. Empieza con <a href="/es/services/google-ads/">Google Ads</a> y construye el orgánico en paralelo.</li>
            <li><strong>Tu temporada empieza antes de que el contenido pueda posicionar.</strong> Las posiciones tienen que estar antes del pico de demanda. Si la temporada alta llega en dos meses, el SEO trabaja para la del año que viene.</li>
            <li><strong>Nadie busca todavía lo que vendes y no puedes comprometerte a un año de contenido.</strong> En ese caso el contenido tiene que educar primero al mercado. Así se abrió la categoría de PREO, y sus resultados se miden interanualmente.</li>
            <li><strong>Nadie puede cambiar la web.</strong> Si cada cambio tarda un trimestre en aprobarse, cuenta con ese ritmo o arregla antes el proceso.</li>
            <li><strong>La propia web está rota.</strong> Si los formularios fallan o las páginas se caen con carga, arregla la plataforma antes de pagar SEO encima.</li>
          </ul>
          <p>Muchas veces la respuesta es ambas cosas: pago para la demanda que existe hoy y orgánico para el margen de los próximos dos años. Te diremos cuál es tu caso en la primera llamada.</p>

          <h2>SEO y búsqueda con IA</h2>
          <p>ChatGPT, Perplexity, Gemini y los AI Overviews de Google se apoyan en buena parte en la misma base: páginas rastreables, datos claros, datos estructurados y una identidad de marca coherente en toda la web. La auditoría técnica ayuda también ahí. Lo que el SEO no cubre es comprobar qué dicen realmente esos sistemas de IA sobre tu marca y corregirlo. Eso es otro programa: consulta <a href="/es/services/ai-visibility/">visibilidad en búsqueda con IA</a> y <a href="/es/blog/what-is-generative-engine-optimisation/">¿Qué es la Generative Engine Optimisation (GEO)?</a>.</p>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa fija mensual, acordada de antemano y basada en el alcance: cuántos idiomas, el tamaño de la web y cuánto contenido producimos. Los retainers habituales van de 1.500 a 5.000 € al mes. Nunca un porcentaje de tu inversión publicitaria. Permanencia mínima: tres meses; después, mes a mes. <a href="/es/blog/agency-pricing-honest/">Por qué cobramos tarifas fijas</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Cuánto tarda el SEO en dar resultados?', a: 'Las correcciones técnicas pueden notarse en pocas semanas. Los programas de contenido tardan meses en dar fruto, y un crecimiento orgánico estable lleva más tiempo todavía. Nuestros casos se midieron a los ocho meses (LEDXpress), en una ventana de seis meses (PRIMUNDUS) e interanualmente (PREO). Quien prometa la primera página en pocas semanas, o miente o está asumiendo riesgos.' },
        { q: '¿Qué hace exactamente una agencia SEO cada mes?', a: 'Con nosotros, un responsable de SEO sénior dirige el programa y trabaja con tu equipo cada semana. Las correcciones técnicas y el contenido avanzan en un backlog que puedes consultar. Cada mes recibes un informe por escrito: qué se ha publicado, qué se ha movido y qué viene después. Cada trimestre hacemos una revisión que relaciona los resultados orgánicos con los ingresos.' },
        { q: '¿Cuánto cuesta el SEO con pmax?', a: 'Una tarifa fija mensual acordada de antemano, según el alcance: número de idiomas, tamaño de la web y cantidad de contenido. Los retainers habituales van de 1.500 a 5.000 € al mes y nunca cobramos un porcentaje de la inversión publicitaria. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Hacéis SEO en español, alemán e inglés?', a: 'Sí. Nuestra propia web funciona en los tres idiomas. Creamos una página propia por idioma con un hreflang correcto, y cada versión la escribe o revisa un hablante nativo. Medimos las posiciones por mercado de idioma, porque Google no siempre muestra la versión que esperas. En nuestra propia comprobación desde España, las búsquedas en inglés devolvían sobre todo nuestras páginas en español.' },
        { q: '¿Compráis enlaces?', a: 'No. Ganamos enlaces con relaciones públicas digitales, colaboraciones y contenido que merece ser citado. Los enlaces de pago y las redes privadas de blogs son la forma más rápida de perder meses de trabajo con un core update.' },
        { q: '¿Cómo medís el éxito del SEO?', a: 'En tres niveles, cada mes. Las posiciones son un indicador adelantado y se miden por mercado de idioma. El tráfico y su calidad salen de Search Console y Analytics. Los contactos, el pipeline y los ingresos del orgánico son el objetivo real.' },
        { q: '¿Cuándo no conviene invertir en SEO?', a: 'Cuando necesitas contactos en pocas semanas, cuando tu temporada empieza antes de que el contenido pueda posicionar o cuando nadie puede cambiar la web. En esos casos te recomendaremos empezar por la búsqueda de pago o por arreglar la web, y te lo diremos en la primera llamada.' },
      ],
      relatedCase: { slug: 'ledxpress', variant: 'is-mint', title: 'LEDXpress: +365 % de ingresos con SEO en ocho meses' },
    },
    'conversion-design': {
      metaTitle: 'Agencia CRO: landing pages, formularios y checkout | pmax',
      metaDesc: 'Landing pages, reservas, formularios y checkouts: vemos dónde abandonan los compradores, lo arreglamos antes de comprar tráfico y probamos si hay datos.',
      headline: <>Diseño de conversión <em>(CRO)</em>.</>,
      deck: 'Landing pages, procesos de reserva, formularios y checkouts. Buscamos dónde abandonan los compradores con intención, lo arreglamos antes de que gastes más en tráfico y solo hacemos A/B tests donde tu tráfico da para un resultado fiable. Construido en WordPress, Shopify o HTML a medida, documentado y entregado para que tu equipo pueda seguir editándolo.',
      stats: [
        { num: '+183 %', label: 'clics en el número de teléfono frente al año anterior en Unisono Luxury Homes, tras reconstruir la web junto con SEO y búsqueda de pago' },
        { num: '+59 %', label: 'tasa de conversión (del 1,45 % al 2,30 %) en LEDXpress, en un programa SEO que reescribió todas las páginas de categoría y las landing pages clave' },
        { num: 'A prueba', label: 'solo donde tu tráfico puede llegar a un resultado. Si no, arreglamos lo que está claramente roto y te lo decimos' },
        { num: 'Tuyo', label: 'páginas en tu CMS, a tu nombre, con la documentación entregada' },
      ],
      prose: (
        <>
          <p>A la mayoría de las cuentas publicitarias que nos piden revisar no les falta tráfico. Pierden al visitante después del clic: una landing page que no encaja con el anuncio, un formulario que pide demasiado demasiado pronto, un proceso de reserva que falla en el móvil, un checkout que añade costes en el último paso. Cada euro que inviertes en medios pasa por esas páginas, así que arreglarlas suele dar más que subir el presupuesto.</p>
          <p>Llamamos diseño de conversión a ese trabajo: averiguar dónde abandonan los compradores con intención, arreglarlo y probar cambios donde hay tráfico suficiente para distinguir una diferencia real del azar. Aquí te contamos cómo lo hacemos, con qué construimos, qué recibes y cuándo te diríamos que gastes el dinero en otra cosa.</p>

          <h2>Para quién es</h2>
          <ul>
            <li><strong>Empresas que ya pagan por tráfico</strong> en <a href="/es/services/google-ads/">Google Ads</a>, Microsoft Ads o <a href="/es/services/paid-social/">paid social</a>, donde la landing page decide cuánto vale cada clic.</li>
            <li><strong>Negocios que viven de captar leads</strong>, con formularios de contacto, de presupuesto o de valoración. El objetivo: que las personas adecuadas terminen el formulario y las que no encajan se queden fuera pronto.</li>
            <li><strong>Hoteles, alquileres vacacionales, chárteres y experiencias</strong> con proceso de reserva. Un huésped que abandona tu web muchas veces reserva la misma estancia en un portal. Lee <a href="/es/blog/hotel-direct-bookings/">cómo consiguen los hoteles más reservas directas</a>.</li>
            <li><strong>Tiendas online</strong> con fichas de producto y checkout, sobre todo si venden en más de un país o idioma.</li>
            <li><strong>Negocios donde lo que cuenta es la llamada</strong>, no el formulario.</li>
          </ul>
          <p>Trabajamos en español, inglés y alemán, desde Calvià, en Mallorca, para clientes de toda Europa y de fuera.</p>

          <h2>Lo que solemos encontrar</h2>
          <ul>
            <li><strong>El anuncio promete una cosa y la página habla de otra.</strong> Una búsqueda de un servicio concreto aterriza en la home, o la oferta del anuncio ni siquiera aparece en la página.</li>
            <li><strong>Formularios que lo piden todo a la vez.</strong> Campos que el equipo comercial nunca usa, un teléfono obligatorio, un CAPTCHA que falla en el móvil, un mensaje de error que borra todo lo escrito.</li>
            <li><strong>Teléfonos que no se pueden pulsar.</strong> En los negocios de servicios la llamada suele ser la conversión, y aun así el número está en el pie de página, a veces como imagen, y nadie mide el toque.</li>
            <li><strong>El móvil, en segundo plano.</strong> Páginas diseñadas en un ordenador que, en el móvil, dejan la llamada a la acción varias pantallas más abajo. Y es ahí donde llega la mayor parte del tráfico de paid social.</li>
            <li><strong>Páginas lentas.</strong> Imágenes enormes, sliders, widgets de chat y un montón de scripts de seguimiento que cargan antes que el contenido. Las Core Web Vitals de visitantes reales suelen señalar directamente la causa.</li>
            <li><strong>Checkouts con sorpresas.</strong> Gastos de envío que solo aparecen en el último paso, cuenta de cliente obligatoria o un método de pago que los compradores de uno de tus mercados esperan y no encuentran.</li>
            <li><strong>Formularios que fallan en silencio.</strong> En la web antigua de <a href="/es/cases/unisono/">Unisono</a>, el envío de formularios se rompía con carga y se perdían consultas sin que nadie se diera cuenta. Eso no lo arregla un rediseño ni un test. Hay que encontrarlo.</li>
            <li><strong>Sin medición de los pasos intermedios.</strong> La cuenta sabe cuántas personas convirtieron, pero no dónde se fueron las demás.</li>
          </ul>
          <p>Casi todo esto es barato de arreglar en cuanto alguien lo mira. Lo difícil es mirar las páginas como lo hace un comprador: en el móvil, en su idioma y con el anuncio que acaba de pulsar todavía en la cabeza.</p>

          <h2>Cómo trabajamos</h2>
          <h3>1. Escuchar y revisar la medición</h3>
          <p>Empezamos por quienes venden: qué consultas se convierten en clientes, qué preguntas salen en cada llamada, qué objeciones se repiten una y otra vez. Después comprobamos si cada paso del embudo está medido. Si el tracking no ve dónde se van los visitantes, lo arreglamos primero, dentro de este trabajo o con nuestro servicio de <a href="/es/services/analytics/">analítica y tracking</a>. Sin eso, cada decisión posterior es una suposición.</p>
          <h3>2. Diagnóstico</h3>
          <p>Analizamos los pasos del embudo en GA4, la analítica de formularios (en qué campo abandona la gente), grabaciones de sesión y mapas de calor en Microsoft Clarity o Hotjar, las Core Web Vitals con datos de usuarios reales y las búsquedas y anuncios que envían tráfico a cada página. Vemos grabaciones de visitas reales, en el móvil y en cada idioma en el que vendes. Cuando ayuda, preguntamos directamente a tus clientes: una encuesta breve después de la compra o la consulta, o unas cuantas conversaciones con compradores recientes sobre qué casi les frenó.</p>
          <p>Recibes un diagnóstico por escrito: dónde abandonan los compradores, qué pruebas hay de la causa y una lista de arreglos ordenada según cuánto tráfico e ingresos pasan por cada página. Cada arreglo lleva una etiqueta: error evidente, buena práctica consolidada o hipótesis que necesita un test. Así sabes en qué se apoya cada recomendación.</p>
          <h3>3. Arreglar lo que está claramente roto</h3>
          <p>Formularios rotos, teléfonos sin clic para llamar, pasos sin medir, plantillas lentas, mensajes de error que borran lo escrito. Esto no necesita un A/B test. Necesita arreglarse, y lo arreglamos primero.</p>
          <h3>4. Diseñar y construir</h3>
          <p>Landing pages, formularios por pasos, procesos de consulta y de reserva, fichas de producto y mejoras del checkout. Construimos en tu CMS para que tu equipo pueda editar las páginas después del lanzamiento. La mayoría de nuestras webs están en WordPress, algunas en Shopify y otras son desarrollos en HTML a medida, cuando la velocidad y el control importan más que un maquetador visual. Si tu web funciona con otro sistema, trabajamos con tus desarrolladores y les entregamos diseños, textos y una especificación por escrito.</p>
          <h3>5. Hacer tests donde el tráfico lo permite</h3>
          <p>Un A/B test necesita suficientes conversiones en cada variante para separar una diferencia real del azar. Antes de empezar, calculamos si tu tráfico puede llegar a un resultado en un plazo razonable. Si puede, dejamos por escrito la hipótesis, la métrica principal, el efecto más pequeño que merece la pena detectar y el tamaño de muestra necesario, y no paramos un test antes de tiempo porque una variante parezca ir ganando a los pocos días. La herramienta se elige para cada web, por ejemplo VWO, AB Tasty o una solución server-side.</p>
          <p>Si tu tráfico no da para un test válido, te lo decimos. Entonces trabajamos con evidencia cualitativa y comparaciones de antes y después, y el informe dice claramente que es una evidencia más débil que un test controlado.</p>
          <h3>6. Documentar y entregar</h3>
          <p>Cada test va a un registro, también los que pierden, con lo que esperábamos y lo que pasó. Las plantillas y los componentes quedan documentados para que tu equipo pueda construir la siguiente página sin nosotros.</p>

          <h2>Landing pages para tráfico de pago</h2>
          <ul>
            <li><strong>Una página por intención.</strong> Quien busca una reparación urgente necesita otra página que quien compara contratos de mantenimiento, aunque los dos compren a la misma empresa.</li>
            <li><strong>Coherencia con el anuncio.</strong> El titular repite la promesa del anuncio o la búsqueda que trajo al visitante. Si el anuncio menciona una oferta, la página la muestra arriba del todo.</li>
            <li><strong>Una acción principal.</strong> Llamar, consultar, reservar o comprar. Lo demás no estorba.</li>
            <li><strong>Pruebas junto a la decisión.</strong> Opiniones, garantías, envío y devoluciones, precios si los publicas y respuestas a las objeciones que más oye tu equipo comercial.</li>
            <li><strong>Escrita en cada idioma.</strong> Un visitante alemán y uno español reciben páginas escritas en su idioma, no traducciones automáticas de la página en inglés.</li>
            <li><strong>Indexación decidida página a página.</strong> Algunas páginas de campaña deben posicionar; otras duplican tus páginas SEO y es mejor dejarlas fuera del índice. Lo decidimos pensando en tu <a href="/es/services/seo/">SEO</a>.</li>
          </ul>
          <p>En Google Ads, la experiencia en la página de destino es uno de los componentes del nivel de calidad, así que una página mejor también puede bajar lo que pagas por clic. En paid social, la página tiene que continuar la historia que empezó el anuncio, con el mismo tono y la misma oferta.</p>

          <h2>Formularios y procesos de reserva</h2>
          <ul>
            <li><strong>Solo los campos que el equipo comercial usa de verdad.</strong> Cada campo de más cuesta envíos. Las preguntas de cualificación se quedan solo donde ahorran tiempo a tu equipo.</li>
            <li><strong>Por pasos, cuando ayuda.</strong> En formularios largos, primero las preguntas fáciles y al final los datos de contacto. Suele funcionar mejor que un formulario largo, aunque no siempre; por eso lo probamos donde el tráfico lo permite.</li>
            <li><strong>Detalles del móvil.</strong> El teclado adecuado para teléfono y email, autocompletado, botones grandes, validación al escribir y mensajes de error que conservan lo que el visitante ya escribió.</li>
            <li><strong>Protección contra spam que no bloquea a personas.</strong> Primero comprobaciones invisibles y filtros en el servidor; un reto visible, solo si hace falta.</li>
            <li><strong>Cada paso medido.</strong> Cada paso y el envío final se registran con un valor, y el lead llega a tu CRM con su ID de clic, para que Google, Meta y Microsoft aprendan qué consultas acabaron en cliente. Más en <a href="/es/blog/crm-conversion-imports/">conversiones offline desde el CRM</a>.</li>
            <li><strong>Una confirmación que responde a «¿y ahora qué?».</strong> Quién se pondrá en contacto y cómo, o qué puede esperar el huésped a continuación.</li>
          </ul>

          <h2>Checkouts y fichas de producto</h2>
          <p>En una tienda online las preguntas son más sencillas y el dinero está más cerca. ¿Ve el comprador el coste total antes del último paso? ¿Puede comprar como invitado? ¿Están disponibles en cada mercado los métodos de pago que allí se esperan? ¿Están el envío y las devoluciones junto al botón de compra? ¿Coinciden el precio y la disponibilidad de la página con lo que mostró Google Shopping, para que el anuncio, la ficha y el checkout cuenten lo mismo?</p>
          <p>Los datos de producto pesan tanto como el diseño. Si los títulos, las imágenes y los atributos del feed de Merchant Center son pobres, los anuncios son flojos antes de que nadie llegue a la página. Este trabajo se solapa con <a href="/es/agencia-google-ads-ecommerce/">Google Ads para e-commerce</a>, y tratamos página y feed como un solo trabajo.</p>

          <h2>Velocidad y accesibilidad</h2>
          <p>Revisamos las Core Web Vitals con datos de visitantes reales, no solo con un test de laboratorio en un portátil rápido, y quitamos lo que frena la página: imágenes sobredimensionadas, scripts que no se usan, widgets de terceros que nadie necesita, etiquetas de seguimiento que cargan antes que el contenido. Pasar las etiquetas a <a href="/es/blog/tracking-setup-guide/">etiquetado server-side</a> suele ayudar, porque en el navegador se ejecutan menos scripts.</p>
          <p>Construimos con WCAG 2.1 AA como objetivo: contraste suficiente, navegación con teclado, campos de formulario etiquetados, mensajes de error que los lectores de pantalla pueden anunciar y textos alternativos que describen lo importante. Desde junio de 2025 se aplica la Ley Europea de Accesibilidad (European Accessibility Act) a muchas tiendas online y servicios para consumidores en la UE. Construimos teniéndola en cuenta y te enseñamos dónde se quedan cortas tus páginas actuales. Si la ley se aplica a tu negocio y cómo, es una pregunta para tu asesor legal; nosotros no damos asesoramiento jurídico.</p>

          <h2>Webs recientes</h2>
          <p>Dos webs que hemos construido se lanzaron en diciembre de 2026. Los dos clientes han aceptado que los nombremos, y las dos son demasiado nuevas para tener resultados, así que no citamos ninguno. Puedes verlas.</p>
          <ul>
            <li><strong>Mobile Tyre World</strong> (<a href="https://mobiletyreworld.com/" target="_blank" rel="noopener noreferrer">mobiletyreworld.com</a>), un servicio móvil de neumáticos en Sídney que atiende las 24 horas, todos los días. Migramos la web de Duda a un desarrollo en HTML a medida. Está pensada para la llamada: el teléfono es la acción principal en cada página, y el tráfico de Google Ads aterriza en páginas escritas para las búsquedas de las que viene.</li>
            <li><strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">nielsenhouse.co.uk/shop</a>), Certified QLOCKTWO Expert en Windermere. Construimos la tienda a medida junto a su web en WordPress, con checkout de Stripe y 38 productos, un feed de Google Merchant Center y la medición funcionando desde el día del lanzamiento. Describimos la configuración en nuestra página de <a href="/es/services/analytics/">analítica y tracking</a>.</li>
          </ul>

          <h2>Resultados donde la conversión formó parte del programa</h2>
          <p>En estos casos las páginas fueron una parte de un trabajo más amplio, así que no atribuimos las cifras solo al diseño de conversión.</p>
          <ul>
            <li><strong><a href="/es/cases/unisono/">Unisono Luxury Homes</a></strong>, una marca de villas en Mallorca: reconstruimos la web sobre una base técnica más rápida manteniendo el diseño, pusimos el teléfono visible arriba en todas las páginas, rehicimos los formularios de consulta como formularios por pasos que se envían de forma fiable y arreglamos el cambio de idioma. Junto con SEO, Google Ads y Microsoft Ads, los clics en el número de teléfono subieron un 183 % frente al año anterior.</li>
            <li><strong><a href="/es/cases/ledxpress/">LEDXpress</a></strong>, una tienda online de iluminación LED: dentro de un programa SEO se reescribieron todas las páginas de categoría y las landing pages clave pensando en la intención de compra, y se aceleraron las plantillas. La tasa de conversión pasó del 1,45 % al 2,30 % (+59 %) en ocho meses.</li>
            <li><strong><a href="/es/cases/imero/">IMERO e-label</a></strong>, un producto SaaS: las landing pages se rehicieron pensando primero en el móvil y con llamadas a la acción claras, como parte de una reconstrucción de Google Ads que aumentó los registros un 307 % frente al año anterior.</li>
          </ul>

          <h2>Cuándo te lo desaconsejaríamos</h2>
          <ul>
            <li><strong>El problema es la oferta.</strong> Si el precio, el producto o la disponibilidad no convencen a los compradores, una página mejor no lo cambia. Te lo diremos.</li>
            <li><strong>El tráfico no es el adecuado.</strong> Si las campañas traen a gente que nunca iba a comprar, primero hay que arreglar la segmentación. Una página no convierte un desajuste.</li>
            <li><strong>El tracking no ve las conversiones.</strong> Entonces nadie puede saber si un cambio ha funcionado. Eso va primero.</li>
            <li><strong>No tienes tráfico suficiente para un programa de experimentación.</strong> Arreglar errores sigue mereciendo la pena. Pagar meses de A/B tests que no pueden llegar a un resultado, no.</li>
            <li><strong>Nadie puede publicar cambios.</strong> Si cada cambio necesita un trimestre de aprobaciones, planifica con ese ritmo o arregla antes el proceso.</li>
            <li><strong>Quieres un diseño nuevo solo por tenerlo.</strong> Un rediseño no es una estrategia de conversión. En Unisono mantuvimos el diseño y cambiamos lo que había debajo.</li>
          </ul>

          <h2>Qué recibes</h2>
          <ul>
            <li><strong>Un diagnóstico por escrito</strong> con los arreglos ordenados por los ingresos en juego, cada uno etiquetado según la evidencia que lo respalda.</li>
            <li><strong>Páginas, formularios y checkouts diseñados y construidos</strong> en tu CMS, revisados en móviles reales y en cada idioma en el que vendes.</li>
            <li><strong>Un plan de tests y un registro de tests</strong> donde tu tráfico lo permite, con los tests perdidos anotados con el mismo cuidado que los ganados.</li>
            <li><strong>Una nota escrita el mismo día laborable</strong> por cada cambio importante (una página publicada, un test que empieza o termina), todas en un registro de cambios compartido que puedes consultar cuando quieras, y una nota de estado breve cada dos semanas, además del informe mensual. <a href="/es/opiniones/">Por qué trabajamos así</a>.</li>
            <li><strong>Todo a tu nombre.</strong> Tu CMS, tu cuenta en la herramienta de tests, tu analítica. Las plantillas y la documentación se entregan, nada depende de nosotros.</li>
            <li><strong>Un mismo equipo para la página y el tráfico.</strong> pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, así que quien construye la página también ve qué prometen los anuncios y cuánto cuestan los clics.</li>
          </ul>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada antes de empezar, de entre 1.500 y 5.000 € al mes según el alcance. Nunca un porcentaje de tu inversión publicitaria. Muchos clientes combinan el diseño de conversión con Google Ads o paid social en una misma cuota, porque página y tráfico funcionan mejor cuando un solo equipo se ocupa de los dos. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €, para que veas cuánto tiempo compra una cuota. Permanencia mínima: tres meses; después, mes a mes. Detalles y cómo comparar ofertas: <a href="/es/precios/">Precios</a>.</p>

          <h2>Cómo empezamos</h2>
          <p>Envíanos la página que recibe más tráfico de pago y acceso de lectura a tu analítica. Te devolvemos un diagnóstico de una página con las tres mayores fugas que vemos. Gratis y sin presentaciones. Si después trabajamos juntos, empezamos escuchando a tu equipo comercial antes de tocar una sola página. Si antes quieres revisarlo tú: nuestra <a href="/es/blog/conversion-rate-optimisation-checklist/">checklist de optimización de la conversión</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué incluye el diseño de conversión?', a: 'Averiguar dónde abandonan los compradores entre el clic y la venta, y arreglarlo: landing pages, formularios de consulta y de reserva, fichas de producto y checkouts. Empieza con un diagnóstico por escrito, sigue con arreglos y páginas nuevas construidas en tu CMS, e incluye A/B tests donde tu tráfico da para llegar a un resultado.' },
        { q: '¿Cuánto tráfico necesitamos para hacer A/B tests?', a: 'Suficientes conversiones en cada variante para distinguir una diferencia real del azar. Antes de cada test calculamos la muestra que necesita y si tu tráfico puede alcanzarla en un plazo razonable. Si no, te lo decimos, arreglamos sin test los errores evidentes y etiquetamos cualquier comparación de antes y después como evidencia más débil.' },
        { q: '¿Qué herramientas usáis?', a: 'GA4 para los pasos del embudo, Microsoft Clarity o Hotjar para grabaciones de sesión y mapas de calor, y datos reales de Core Web Vitals para la velocidad. Para los A/B tests elegimos según la web, por ejemplo VWO, AB Tasty o una solución server-side. Construimos sobre todo en WordPress, algo en Shopify y en HTML a medida cuando importan la velocidad y el control. Con otros sistemas, trabajamos con tus desarrolladores.' },
        { q: '¿Necesitamos una web nueva?', a: 'Normalmente no. La mayor parte de la mejora viene de arreglar páginas, formularios y pasos concretos de la web que ya tienes. Solo recomendamos reconstruirla cuando la propia plataforma es el freno, como en Unisono, donde mantuvimos el diseño y sustituimos la tecnología de debajo.' },
        { q: '¿Os ocupáis de la accesibilidad?', a: 'Sí. Construimos con WCAG 2.1 AA como objetivo: contraste, navegación con teclado, campos de formulario etiquetados y mensajes de error comprensibles. Desde junio de 2025 se aplica la Ley Europea de Accesibilidad a muchas tiendas online y servicios para consumidores en la UE, y construimos teniéndola en cuenta. Si se aplica a tu negocio es una pregunta para tu asesor legal; nosotros no damos asesoramiento jurídico.' },
        { q: '¿Cómo decidís si un test ha ganado?', a: 'La hipótesis, la métrica principal y el tamaño de muestra quedan por escrito antes de empezar, y no paramos el test porque una variante vaya por delante. El resultado se presenta con su incertidumbre. Los tests que pierden también van al registro, porque saber qué no funciona con tus compradores vale casi lo mismo.' },
        { q: '¿Cuánto cuesta el diseño de conversión?', a: 'Una tarifa mensual fija acordada antes de empezar, de entre 1.500 y 5.000 € al mes según el alcance, nunca un porcentaje de la inversión publicitaria. A menudo va junto con Google Ads o paid social en una misma cuota. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Gestionáis también los anuncios que llevan tráfico a las páginas?', a: 'Sí, si quieres. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, y llevar la página y el tráfico a la vez suele ser donde más se gana. Si tus medios los gestiona otra agencia, trabajamos con ella y compartimos lo que encontramos.' },
        { q: '¿De quién son las páginas y los datos?', a: 'Tuyos. Las páginas están en tu CMS, las herramientas de tests y la analítica funcionan en tus cuentas, y las plantillas y la documentación se entregan. Si dejamos de trabajar juntos, todo se queda contigo.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes — web reconstruida junto con SEO y búsqueda de pago, +183 % de clics en el teléfono' },
    },
    'analytics': {
      metaTitle: 'Analítica y tracking: GA4, server-side, Consent Mode | pmax',
      metaDesc: 'GA4, etiquetado server-side, Consent Mode v2, APIs de conversiones e importación desde el CRM, para que las plataformas aprendan de clientes reales.',
      headline: <>Analítica y<br />tracking.</>,
      deck: 'Etiquetado server-side, Consent Mode v2, APIs de conversiones, conversiones offline desde el CRM y GA4 bien configurado, para que Google, Meta y Microsoft aprendan de clientes reales y no de páginas vistas. Todo queda a tu nombre y documentado, para que nada dependa de nosotros.',
      stats: [
        { num: '2,2×', label: 'leads con el mismo presupuesto, tras rehacer primero el tracking en torno a consultas reales y después la estructura de la cuenta — centro de formación, marzo–julio 2026 frente a 2025' },
        { num: 'Server-side', label: 'etiquetado en tu propio subdominio, con Consent Mode v2 y conversiones mejoradas' },
        { num: 'A tu nombre', label: 'cada contenedor, propiedad y cuenta publicitaria sigue siendo tuya, con la documentación entregada' },
        { num: 'Partner', label: 'Google Partner, Meta Business Partner y Microsoft Advertising Partner' },
      ],
      prose: (
        <>
          <p>Google, Meta y Microsoft optimizan hacia lo que les digas que es una conversión. Diles que cuenta una página vista y te encontrarán más páginas vistas. En la cuenta de un <a href="/es/cases/centro-formacion-google-ads/">centro de formación</a> que asumimos, las páginas vistas contaban como conversión mientras algunas consultas reales ni se registraban, y una campaña nacional gastó cerca de una cuarta parte del presupuesto del año a unos 570 € por conversión, y eso con la definición generosa. Arreglar la medición fue lo primero, antes de tocar una sola puja.</p>
          <p>Eso es lo que hace este servicio: que las cifras de las que aprenden tus plataformas publicitarias, y con las que tú decides, describan clientes reales. Aquí te contamos qué revisamos, qué construimos, cómo encaja el consentimiento, qué recibes y dónde tiene límites el tracking.</p>

          <h2>Para quién es</h2>
          <ul>
            <li><strong>Anunciantes en Google Ads, Meta, Microsoft Ads, LinkedIn o TikTok</strong> cuyas pujas dependen de datos de conversión de los que no terminan de fiarse.</li>
            <li><strong>Negocios que viven de captar leads</strong>, donde el formulario enviado es solo el principio y las plataformas deberían aprender qué leads acabaron siendo clientes.</li>
            <li><strong>Tiendas online</strong> que necesitan que los eventos de e-commerce de GA4, las conversiones de compra y el remarketing cuadren con el feed de productos y con los pedidos reales.</li>
            <li><strong>Empresas que venden en la UE</strong> y necesitan gestionar bien el consentimiento sin perder todas las señales de quien lo rechaza.</li>
            <li><strong>Equipos que han heredado una configuración de etiquetas</strong> de una agencia o un desarrollador anterior y no saben qué se dispara, dónde ni de quién es.</li>
          </ul>

          <h2>Lo que solemos encontrar</h2>
          <ul>
            <li><strong>Conversiones que no son clientes.</strong> Páginas vistas, clics en botones o visitas a la página de contacto cuentan como conversión, y Smart Bidding se vuelve muy bueno comprando lo que no es.</li>
            <li><strong>Conversiones duplicadas.</strong> La misma compra la cuenta la etiqueta de Google Ads y otra vez una importación de GA4, o la página de gracias se dispara de nuevo cada vez que alguien la recarga.</li>
            <li><strong>Un consentimiento que no funciona como se pensó.</strong> Etiquetas que se disparan antes de que el visitante elija, o un banner que lo bloquea todo, incluidas las señales de consentimiento que Google necesita para modelar conversiones.</li>
            <li><strong>Conversiones sin valor.</strong> Todos los leads valen lo mismo y el algoritmo no distingue una consulta valiosa de una barata.</li>
            <li><strong>Pasos de pago y de reserva que rompen la atribución.</strong> El visitante sale a una pasarela de pago o a un motor de reservas externo, vuelve, y la venta se atribuye a la pasarela en lugar de a la campaña.</li>
            <li><strong>Del CRM no vuelve nada.</strong> El ID de clic nunca se guarda con el lead, así que las plataformas nunca saben qué consultas generaron ingresos.</li>
            <li><strong>El contenedor no es de nadie.</strong> Google Tag Manager, GA4 o el píxel de Meta están en la cuenta de una agencia anterior, sin documentación.</li>
          </ul>

          <h2>Cómo trabajamos</h2>
          <h3>1. Auditoría</h3>
          <p>Mapeamos cada etiqueta, activador y acción de conversión en Google Tag Manager, GA4, Google Ads, Meta, Microsoft Advertising y cualquier otra plataforma que uses, y comparamos lo que reportan con lo que registró tu tienda, tu motor de reservas o tu CRM. Recibes una lista por escrito: qué está roto, qué se cuenta dos veces, qué falta y qué supone cada problema para tus pujas, ordenada por el dinero en juego.</p>
          <h3>2. Acordar qué cuenta</h3>
          <p>Antes de construir nada, acordamos contigo qué es una conversión (una compra, una consulta cualificada, una llamada agendada, un registro) y cuánto vale cada una. Eso se convierte en un plan de medición por escrito: cada evento, su nombre, su valor, qué plataforma lo recibe y si se usa para pujar o solo para informes.</p>
          <h3>3. Construir</h3>
          <p>Un contenedor web limpio en Google Tag Manager, un contenedor server-side en un subdominio tuyo (normalmente <code>track.tudominio.es</code>), el consentimiento gestionado con tu plataforma de gestión de consentimiento, GA4 configurado según el plan de medición y, en cada plataforma publicitaria, acciones de conversión que encajan con él. Paso a paso en nuestra <a href="/es/blog/tracking-setup-guide/">guía de configuración del tracking</a>.</p>
          <h3>4. En paralelo y después el cambio</h3>
          <p>La nueva configuración funciona junto a la antigua hasta que las dos se han cuadrado con tus pedidos o leads reales. Solo entonces cambiamos los objetivos de puja. Cambiar aquello para lo que optimiza una campaña reinicia la fase de aprendizaje de Google, así que lo hacemos una vez, de forma deliberada, y te explicamos antes qué supone para las comparaciones interanuales.</p>
          <h3>5. Conectar el CRM</h3>
          <p>En ciclos de venta largos, el ID de clic se guarda con cada lead, y los leads cualificados y las ventas cerradas vuelven a las plataformas con su valor real (detalles más abajo).</p>
          <h3>6. Documentar y entregar</h3>
          <p>Un diccionario de datos con cada evento y parámetro, un esquema de qué datos van a dónde y acceso a todo a tu nombre. Tu equipo, o la siguiente agencia, puede mantenerlo sin nosotros.</p>

          <h2>Consentimiento y RGPD</h2>
          <p>El consentimiento va primero, y el etiquetado server-side no cambia eso. Configuramos tu plataforma de gestión de consentimiento (por ejemplo Cookiebot, Usercentrics u OneTrust, o la que ya uses) para que las etiquetas esperen a la elección del visitante, y pasamos esa elección a Google con Consent Mode v2 y a Microsoft con el modo de consentimiento de su etiqueta UET.</p>
          <ul>
            <li><strong>Consent Mode básico o avanzado.</strong> En el modo básico, las etiquetas de Google no cargan hasta que hay consentimiento. En el avanzado, cargan y, si se rechaza, envían pings sin cookies ni identificadores, lo que permite a Google modelar parte de las conversiones que faltan. Te explicamos qué se gana y qué se cede, y lo decides con tu asesor de protección de datos.</li>
            <li><strong>El server-side no se salta el consentimiento.</strong> El contenedor de servidor respeta el mismo estado de consentimiento que el navegador. Su ventaja es el control: decides exactamente qué campos van a cada plataforma y puedes quitar lo que no necesitan.</li>
            <li><strong>Cada flujo de datos documentado.</strong> Qué plataforma recibe qué, cifrado con hash o no, y bajo qué consentimiento. Así tu delegado de protección de datos o tu asesor legal tiene algo concreto que revisar.</li>
          </ul>
          <p>No somos abogados y no damos asesoramiento jurídico. La política de privacidad, la base legal y los contratos de encargo de tratamiento son cosa de tu asesor legal; nosotros nos aseguramos de que la configuración técnica hace lo que se ha decidido.</p>

          <h2>Etiquetado server-side</h2>
          <p>En lugar de que el script de cada plataforma se ejecute en el navegador del visitante, el navegador envía los eventos a un contenedor de servidor en tu propio subdominio, y ese servidor los reenvía a Google, Meta, Microsoft y las demás. Menos scripts en el navegador ayudan a la velocidad. Los datos enviados en un contexto propio (first-party) resisten mejor las restricciones de los navegadores. Y como todo pasa por un punto que controlas tú, puedes quitar los datos personales que una plataforma no necesita antes de que salgan.</p>
          <p>El contenedor de servidor funciona en un proveedor cloud a tu nombre, normalmente Google Cloud o un servicio gestionado de etiquetado server-side. El proveedor te factura el alojamiento directamente y el coste depende de tu tráfico; lo estimamos contigo antes de montarlo. No todas las webs lo necesitan. Para una web pequeña, con pocas conversiones y una sola plataforma publicitaria, puede bastar una configuración limpia en el navegador con Consent Mode y conversiones mejoradas, y te lo diremos.</p>

          <h2>APIs de conversiones y conversiones mejoradas</h2>
          <ul>
            <li><strong>Google:</strong> conversiones mejoradas, que envían con consentimiento el email o el teléfono cifrados con hash, para que Google pueda atribuir conversiones que de otro modo perdería.</li>
            <li><strong>Meta:</strong> la API de conversiones junto al píxel, con IDs de evento para que cada evento cuente una vez y no dos.</li>
            <li><strong>Microsoft Advertising:</strong> la etiqueta UET con modo de consentimiento, conversiones mejoradas e importación de conversiones offline.</li>
            <li><strong>LinkedIn y TikTok:</strong> la API de conversiones de LinkedIn y la Events API de TikTok, si usas esas plataformas.</li>
          </ul>
          <p>pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, y montamos todo esto en las cuentas que gestionamos a diario, así que el tracking lo construye gente que lo usa para pujar. Cómo funciona en <a href="/es/services/paid-social/">paid social</a> lo explicamos en esa página.</p>

          <h2>Conversiones desde tu CRM</h2>
          <p>Si le dices a una plataforma que el objetivo es un formulario enviado, te encontrará los formularios más baratos. En ciclos de venta largos, cerramos el círculo:</p>
          <ol>
            <li>El ID de clic (gclid, gbraid o wbraid en Google, fbclid en Meta, msclkid en Microsoft, li_fat_id en LinkedIn) se captura con la consulta y se guarda en el lead dentro de tu CRM.</li>
            <li>Cuando el lead se cualifica o la venta se cierra, ese evento vuelve a la plataforma con su valor real, mediante una subida programada o una integración directa.</li>
            <li>Los objetivos de puja pasan de «formulario enviado» a «lead cualificado» o «cliente» en cuanto han llegado suficientes de esos eventos.</li>
          </ol>
          <p>Lo hemos conectado con HubSpot, Salesforce, Pipedrive, Zoho y Microsoft Dynamics, y con sistemas propios mediante webhooks o una API. En <a href="/es/cases/unisono/">Unisono</a> sirvió para que Google optimizara hacia estancias reservadas y no hacia formularios. El método en detalle: <a href="/es/blog/crm-conversion-imports/">conversiones offline desde el CRM</a>.</p>

          <h2>Un ejemplo de e-commerce: Nielsen House</h2>
          <p><a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">Nielsen House</a>, Certified QLOCKTWO Expert en Windermere, lanzó su nueva tienda en diciembre de 2026. La construimos junto a su web en WordPress, con checkout de Stripe, y dejamos la medición lista desde el primer día:</p>
          <ul>
            <li>Google Tag Manager con Consent Mode v2.</li>
            <li>Eventos de e-commerce de GA4 en todo el embudo, desde la vista de producto hasta la compra.</li>
            <li>Conversiones de compra en Google Ads con conversiones mejoradas.</li>
            <li>Un feed de Google Merchant Center con los 38 productos, con IDs de producto que coinciden con el tracking, para que el remarketing dinámico muestre a cada persona los productos que de verdad vio.</li>
          </ul>
          <p>La tienda es demasiado nueva para tener resultados y no citamos ninguno. La enseñamos porque es una configuración completa que puedes ver, montada antes del primer euro de inversión publicitaria.</p>

          <h2>Informes con los que se puede trabajar</h2>
          <p>GA4 configurado según tu negocio: eventos con los nombres del plan de medición, eventos clave que coinciden con aquello por lo que se puja, tráfico interno y pasarelas de pago excluidos, y medición entre dominios cuando el motor de reservas o la tienda están en otro dominio. Los errores más habituales están en <a href="/es/blog/ga4-mistakes/">los errores de GA4 que más corregimos</a>.</p>
          <p>Encima, un dashboard (a menudo en Looker Studio) construido sobre las definiciones acordadas, con marca y no marca por separado y las cifras de las plataformas junto a las tuyas. Una vez al mes comparamos lo que dicen las plataformas con lo que registró tu tienda o tu CRM. Cuando la diferencia crece, algo se ha roto en la cadena, y lo encontramos.</p>

          <h2>Lo que el tracking no puede hacer</h2>
          <ul>
            <li><strong>No recupera a quien rechazó el consentimiento.</strong> Las conversiones modeladas son estimaciones, no recuentos, y las etiquetamos como tales.</li>
            <li><strong>Todas las plataformas se atribuyen de más.</strong> Cada una se apunta ventas en las que también participaron otras. Por eso informamos con tus propios sistemas y usamos las cifras de las plataformas para dirigir, no para juzgar.</li>
            <li><strong>Un dashboard no toma decisiones.</strong> Preferimos tres cifras con las que tu equipo actúe a treinta que nadie lee.</li>
            <li><strong>Medir sin cookies tiene límites.</strong> Qué sigue funcionando y qué no, en nuestro artículo sobre <a href="/es/blog/cookieless-tracking/">tracking sin cookies</a>.</li>
          </ul>

          <h2>Qué recibes</h2>
          <ul>
            <li><strong>Una auditoría</strong> de tu configuración actual, ordenada por el dinero en juego.</li>
            <li><strong>Un plan de medición por escrito</strong>, acordado contigo antes de construir nada.</li>
            <li><strong>Una configuración que funciona:</strong> consentimiento, contenedores web y de servidor de GTM, GA4, APIs de conversiones y conversiones mejoradas en cada plataforma que uses, e importaciones desde el CRM donde tu ciclo de venta lo pide.</li>
            <li><strong>Una nota escrita el mismo día laborable</strong> por cada cambio importante, en un registro de cambios compartido que puedes consultar cuando quieras, y una nota de estado breve cada dos semanas, además del informe mensual. <a href="/es/opiniones/">Por qué trabajamos así</a>.</li>
            <li><strong>Todo a tu nombre.</strong> Contenedores, propiedad de GA4, proyecto cloud y cuentas publicitarias son tuyos. La documentación y el diccionario de datos se entregan, para que la configuración no dependa de nosotros.</li>
          </ul>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada antes de empezar, de entre 1.500 y 5.000 € al mes según el alcance: cuántas plataformas, cuántos dominios y si hay un CRM de por medio. Nunca un porcentaje de tu inversión publicitaria. El tracking suele formar parte de una cuota de Google Ads o paid social, pero también se puede contratar por separado. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €. Permanencia mínima: tres meses; después, mes a mes. Más en <a href="/es/precios/">Precios</a>.</p>

          <h2>Cómo empezamos</h2>
          <p>Danos acceso de lectura a Google Tag Manager, GA4 y tus cuentas publicitarias. Te devolvemos un diagnóstico de una página: qué se está contando, qué falta y los tres arreglos que más importan. Gratis y sin presentaciones.</p>
        </>
      ),
      faqs: [
        { q: '¿Cumple con el RGPD?', a: 'Configuramos tu plataforma de gestión de consentimiento para que las etiquetas esperen a la elección del visitante, pasamos esa elección a Google con Consent Mode v2 y a Microsoft con su modo de consentimiento, y documentamos cada flujo de datos. El etiquetado server-side respeta el mismo consentimiento. Si tu configuración es legal en su conjunto lo confirma tu asesor de protección de datos; nosotros no damos asesoramiento jurídico, pero le damos todo lo que necesita para revisarlo.' },
        { q: '¿Esto romperá nuestros informes actuales?', a: 'No sin avisar. La nueva configuración funciona junto a la antigua hasta que las dos se han cuadrado con tus pedidos o leads reales, y solo entonces hacemos el cambio. Como las nuevas cifras cuentan de otra forma, las comparaciones interanuales cambian; te explicamos cómo antes del cambio y mostramos las cifras absolutas junto a los porcentajes.' },
        { q: '¿Necesitamos etiquetado server-side?', a: 'No siempre. Ayuda sobre todo si usas varias plataformas publicitarias, dependes de las pujas automáticas o te importan la velocidad y el control sobre qué datos salen de tu web. Para una web pequeña con una sola plataforma puede bastar una configuración limpia en el navegador con Consent Mode y conversiones mejoradas, y te lo diremos.' },
        { q: '¿Cuánto cuesta el alojamiento del servidor?', a: 'El contenedor funciona en un proveedor cloud a tu nombre, normalmente Google Cloud o un servicio gestionado de etiquetado server-side, que te factura directamente. El coste depende de tu tráfico, así que lo estimamos contigo antes de montarlo.' },
        { q: '¿Con qué CRM os conectáis?', a: 'Hemos conectado HubSpot, Salesforce, Pipedrive, Zoho y Microsoft Dynamics, y sistemas propios mediante webhooks o una API. Necesitamos un campo donde guardar el ID de clic con cada lead y un estado que marque un lead como cualificado o ganado.' },
        { q: '¿El tracking server-side se salta los bloqueadores o el consentimiento?', a: 'El consentimiento no se lo salta, y no lo construimos para eso. Lo que sí hace es que los datos de quien ha dado su consentimiento sean más fiables, porque los eventos se envían en un contexto propio desde tu subdominio y no mediante scripts de terceros en el navegador.' },
        { q: '¿De quién es la configuración?', a: 'Tuya. Los contenedores de Tag Manager, la propiedad de GA4, el proyecto cloud y las cuentas publicitarias están a tu nombre, y nosotros trabajamos en ellos con nuestro propio acceso. La documentación y el diccionario de datos se entregan. Si dejamos de trabajar juntos, todo se queda contigo y sigue funcionando.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa mensual fija acordada antes de empezar, de entre 1.500 y 5.000 € al mes según el número de plataformas y dominios y si hay un CRM de por medio, nunca un porcentaje de la inversión publicitaria. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €. La permanencia mínima es de tres meses; después, mes a mes.' },
      ],
      relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Centro de formación — primero el tracking, después 2,2× leads con el mismo presupuesto' },
    },
    'creative': {
      metaTitle: 'Producción creativa: vídeo, UGC y estáticos | pmax',
      metaDesc: 'Anuncios en vídeo, estáticos y UGC con briefing de quien compra los medios, adaptados a cada plataforma, probados de uno en uno y escritos en ES, EN y DE.',
      headline: <>Producción creativa.</>,
      deck: 'Anuncios en vídeo, estáticos y UGC hechos para medios de pago. Con el briefing de quienes compran los medios, adaptados a cada plataforma, probados cambiando una sola variable cada vez y escritos de origen en español, inglés y alemán. Producción semanal, para que tus cuentas siempre tengan algo nuevo que probar.',
      stats: [
        { num: 'Desde medios', label: 'los briefings salen de los datos de la cuenta: qué gancho probar, con qué prueba abrir' },
        { num: 'ES · EN · DE', label: 'textos y locuciones escritos de origen en cada idioma, no traducidos' },
        { num: '+50 %', label: 'de tasa de visualización completa por encima del benchmark global de LinkedIn, con un montaje nuevo por fase — inversor de capital riesgo (2020, dirigida por nuestro fundador antes de pmax)' },
        { num: 'Derechos', label: 'derechos de uso acordados por escrito antes de publicar nada' },
      ],
      prose: (
        <>
          <p>En Meta y TikTok, y cada vez más en las campañas Performance Max, Demand Gen y YouTube de Google, la segmentación está en gran parte automatizada. Hoy buena parte de la segmentación la hace el propio anuncio: quién se detiene, quién lo mira y quién hace clic le dice al algoritmo a quién enseñárselo después. Eso convierte la creatividad en la palanca que todavía controlas, y la mayoría de los anunciantes producen poca, o la producen por los motivos equivocados.</p>
          <p>Casi toda la creatividad de agencia está hecha para que la aprueben en una reunión. La creatividad de performance tiene otro trabajo: frenar el scroll, transmitir una sola idea y darle a la plataforma algo nuevo que probar cada semana. Nosotros la producimos desde el lado de los medios, y por eso va muy ligada a nuestro trabajo en <a href="/es/services/paid-social/">paid social</a> y <a href="/es/services/google-ads/">Google Ads</a>.</p>

          <h2>Para quién es</h2>
          <ul>
            <li><strong>Marcas en Meta, TikTok, LinkedIn, Pinterest, Performance Max o Demand Gen</strong> a las que les faltan anuncios nuevos para que las cuentas sigan aprendiendo.</li>
            <li><strong>Equipos con una agencia de marca</strong> cuyo material de vídeo y foto es bueno, pero no está montado para feeds, Reels o Shorts.</li>
            <li><strong>Marcas que venden en varios idiomas</strong> y necesitan versiones en español, alemán e inglés que suenen escritas allí, porque lo están.</li>
            <li><strong>Anunciantes cuyos medios gestiona otra empresa</strong> y que quieren creatividad con briefing basado en datos de rendimiento. Trabajamos también con tu agencia de medios.</li>
          </ul>

          <h2>El briefing sale de los medios</h2>
          <p>Cada pieza empieza con un briefing escrito por quienes llevan la cuenta, no al revés. El briefing recoge:</p>
          <ul>
            <li>la campaña y la audiencia a la que va, y en qué punto de la decisión de compra está esa audiencia;</li>
            <li>el gancho que se prueba y la única idea que el anuncio tiene que transmitir;</li>
            <li>la prueba con la que abre: una opinión, una demostración, un dato de tus propios números, una garantía;</li>
            <li>la objeción que debe responder, tal como la oye tu equipo comercial;</li>
            <li>qué tiene que conseguir la llamada a la acción y a qué landing page lleva;</li>
            <li>los formatos y ubicaciones en los que se va a publicar;</li>
            <li>lo que aprendimos en la ronda anterior.</li>
          </ul>
          <p>Las pautas de marca vienen después, a través de las plantillas, para que los anuncios se parezcan a ti sin que cada idea necesite su propia ronda de aprobación.</p>

          <h2>Primero, el gancho</h2>
          <p>En un feed, los primeros segundos deciden si alguien ve el resto. Por eso probamos los ganchos antes que nada: el mismo cuerpo con varios arranques distintos, una pregunta frente a una afirmación, una cara frente al producto, un problema frente a un resultado. Cuando un gancho gana, construimos nuevos cuerpos y ofertas a su alrededor. Si cambias a la vez el gancho, la imagen y la oferta, no aprendes nada; nosotros cambiamos una cosa cada vez.</p>

          <h2>Formatos adaptados a cada plataforma</h2>
          <ul>
            <li><strong>Meta (Facebook e Instagram).</strong> Vídeo vertical para Reels y Stories con el texto dentro de las zonas seguras, una versión para el feed, subtítulos porque mucha gente lo ve sin sonido, y estáticos para ofertas y retargeting. Los anuncios dinámicos de producto de una tienda necesitan imágenes de producto limpias en el feed.</li>
            <li><strong>TikTok.</strong> Vídeos que parecen de TikTok, normalmente grabados con el móvil por una persona y no en un estudio, y muchas veces publicados como Spark Ads desde la cuenta de un creador o desde la tuya. Más en <a href="/es/blog/tiktok-organic-paid/">por qué los Spark Ads funcionan mejor que las publicaciones promocionadas</a>.</li>
            <li><strong>YouTube y Google.</strong> Anuncios in-stream que se pueden saltar y que nombran la marca pronto, Shorts en vertical y conjuntos completos de recursos para Performance Max y Demand Gen: imágenes en cada proporción, titulares, descripciones y vídeo. Sin vídeo propio, Google puede generar uno a partir de tus imágenes, y el resultado rara vez muestra tu marca en su mejor versión.</li>
            <li><strong>LinkedIn.</strong> Imágenes, vídeos cortos y anuncios de documento que transmiten una idea B2B con una prueba que un comprador pueda reenviar a un compañero.</li>
            <li><strong>Pinterest.</strong> Pines verticales, con poco texto, que llevan a una página que encaja con ellos.</li>
            <li><strong>Estáticos, carruseles y animaciones.</strong> Formatos de producto, comparación, testimonio y oferta que se producen rápido a partir de plantillas.</li>
          </ul>
          <p>Cada anuncio lleva a una landing page que continúa la misma historia. Cuando la página es el eslabón débil, lo arregla nuestro <a href="/es/services/conversion-design/">diseño de conversión</a>.</p>

          <h2>UGC y creadores</h2>
          <p>Cuando una marca necesita contenido de personas reales, contratamos creadores por proyecto. Buscamos gente a la que tus compradores creerían, les damos los puntos que deben tocar en lugar de un guion para leer y revisamos el material en bruto antes de montar. Los derechos de uso se acuerdan por escrito antes de grabar: qué canales, qué mercados, durante cuánto tiempo y si el contenido puede publicarse como Spark Ad o como anuncio de colaboración desde la cuenta del creador. Las colaboraciones pagadas se señalan como exige cada plataforma.</p>
          <p>Los honorarios de creadores, rodajes, locuciones y música con licencia te los presupuestamos antes de contratar nada, y los apruebas tú. Si tienes clientes contentos dispuestos a grabarse, ese suele ser el material más convincente de todos.</p>

          <h2>Plantillas que mantienen la marca</h2>
          <p>Construimos un sistema de plantillas para tu marca: tipografía, colores, posición del logo, cierres, estilo de subtítulos y maquetas para los formatos principales, en archivos editables. Así las variaciones se producen rápido y no se salen de la marca, y tu propio equipo también puede usar las plantillas. Se entregan con documentación.</p>

          <h2>Cómo probamos y qué conservamos</h2>
          <ul>
            <li><strong>Una variable por test.</strong> Gancho, imagen, oferta o formato, de uno en uno, para que cada resultado enseñe algo.</li>
            <li><strong>Una convención de nombres</strong> que recoge el concepto, el gancho y el formato en el nombre de cada anuncio, para poder leer los resultados entre campañas y plataformas.</li>
            <li><strong>Una revisión semanal.</strong> Lo que queda por debajo del umbral se apaga, y la siguiente ronda se plantea en torno a lo que está ganando.</li>
            <li><strong>Variedad real.</strong> El sistema de entrega de Meta trata los anuncios casi idénticos en gran medida como uno solo. Diez versiones de color de una misma imagen aportan poco; conceptos y ángulos nuevos aportan más.</li>
            <li><strong>Una biblioteca de aprendizajes.</strong> Qué ganchos, pruebas y formatos funcionan con tus compradores, por escrito y actualizada cada mes, para que cada ronda empiece más adelante.</li>
          </ul>
          <h2>Cómo es una ronda</h2>
          <ol>
            <li><strong>Leer los datos.</strong> Qué anuncios se están agotando, qué ganchos retienen la atención, dónde sube el coste por resultado.</li>
            <li><strong>Briefing.</strong> Un briefing por idea, escrito a partir de esos datos, con el gancho, la prueba y el formato.</li>
            <li><strong>Producir.</strong> Con plantillas, tu material existente, un rodaje nuevo o contenido de creadores, según lo que pida el briefing.</li>
            <li><strong>Revisar.</strong> Ves cada pieza antes de que se publique. Se comprueban afirmaciones, precios y textos legales.</li>
            <li><strong>Publicar.</strong> Con el nombre según la convención y en la campaña adecuada, con una nota de cambio por escrito el mismo día laborable.</li>
            <li><strong>Aprender.</strong> Los resultados van a la biblioteca y el siguiente briefing parte de ahí.</li>
          </ol>
          <p>Más sobre el método: <a href="/es/blog/creative-testing-framework/">tests creativos que se apoyan unos en otros</a> y <a href="/es/blog/meta-creative-volume/">cómo montar una cadena de producción creativa para Meta</a>.</p>

          <h2>Localización en español, inglés y alemán</h2>
          <p>Escribimos en español, inglés y alemán, y cada versión la escribe o revisa un hablante nativo. Va más allá de las palabras: el comprador alemán suele querer más detalle y más pruebas, un anuncio en español puede ser más cercano y directo, y los ejemplos, precios, fechas y festivos cambian según el mercado. Los textos en pantalla, los subtítulos y las locuciones se producen por idioma. Si un concepto no funciona en un mercado, lo decimos y planteamos otro en lugar de traducirlo.</p>

          <h2>Herramientas de IA, con cuidado</h2>
          <p>Usamos herramientas de IA donde ahorran tiempo sin engañar a nadie: adaptar formatos, ampliar fondos, transcripciones y subtítulos, primeros borradores de variaciones de texto. No presentamos personas generadas con IA como clientes reales, y etiquetamos el contenido generado con IA cuando una plataforma lo exige. Las reglas de Google están en <a href="/es/blog/google-ads-ai-disclosure-label/">la etiqueta de IA de Google</a>.</p>

          <h2>Sectores regulados</h2>
          <p>Salud, finanzas, alcohol y sectores parecidos tienen normas sobre lo que un anuncio puede afirmar. Esas restricciones entran en el briefing antes de escribir nada, cada pieza se revisa frente a las políticas publicitarias de la plataforma y tú apruebas las afirmaciones antes de publicar. La responsabilidad final sobre las afirmaciones reguladas sigue siendo tuya y de tu equipo de cumplimiento.</p>

          <h2>Trabajo que nuestro fundador dirigió antes de pmax</h2>
          <p>Las dos campañas siguientes las llevó en 2020 nuestro fundador, Philipp Enders, antes de fundar pmax en 2023. Las mostramos porque el método creativo es el que seguimos usando.</p>
          <ul>
            <li><strong><a href="/es/cases/inversor-capital-riesgo/">Inversor de capital riesgo en fase temprana, LinkedIn</a>.</strong> Una campaña de eventos de seis semanas en tres fases, con un montaje nuevo del vídeo en cada fase y montajes más cortos después del primero. La tasa de visualización completa fue un 50 % superior al benchmark global de LinkedIn, y la tasa de finalización de los vídeos pasó del 7,92 % en la fase de notoriedad al 25,2 % en la fase de conversión. Hay un resultado que todavía no tiene explicación: quienes habían visto el 75 % de un vídeo respondieron mejor que quienes habían visto el 97 %. El caso lo cuenta igualmente.</li>
            <li><strong><a href="/es/cases/automocion/">Jaguar Land Rover, Meta</a>.</strong> La agencia de la marca grabó el material, y con él se montó una biblioteca de anuncios para el feed de Facebook e Instagram y para Stories, con los formatos probados frente a un grupo de control. En ocho meses, el aumento estimado del recuerdo publicitario fue del +9,4 %.</li>
          </ul>

          <h2>Cuándo te lo desaconsejaríamos</h2>
          <ul>
            <li><strong>El presupuesto de medios no da para probar.</strong> Si una plataforma solo puede mostrar un par de anuncios lo suficiente como para aprender, producir cada semana es tirar el dinero. Haríamos un conjunto más pequeño y lo probaríamos bien.</li>
            <li><strong>Nadie puede aprobar rápido.</strong> Si cada anuncio necesita semanas de visto bueno, la producción semanal no funciona. Te ayudamos a acordar reglas para que los anuncios hechos con plantilla salgan sin una revisión completa.</li>
            <li><strong>Necesitas una película de marca o un spot de televisión.</strong> Es otro oficio, y una agencia de marca es mejor opción. Después podemos montar ese material para medios de pago.</li>
            <li><strong>Nadie ve los resultados.</strong> Si tus medios los gestiona otra empresa y no nos llegan datos, los briefings se debilitan en cada ronda. Por eso pedimos acceso de lectura antes de empezar.</li>
          </ul>

          <h2>Qué recibes</h2>
          <ul>
            <li><strong>Anuncios nuevos con regularidad</strong>, adaptados a cada plataforma que uses y en cada idioma en el que vendas.</li>
            <li><strong>Los briefings y el registro de tests</strong>, para que veas por qué existe cada anuncio y qué nos enseñó.</li>
            <li><strong>Un sistema de plantillas</strong> para tu marca, documentado y entregado.</li>
            <li><strong>Todos los archivos en tu almacenamiento</strong>: anuncios terminados, archivos de proyecto, material en bruto cuando la licencia lo permite y los acuerdos de derechos de uso por escrito.</li>
            <li><strong>Una nota escrita el mismo día laborable</strong> por cada cambio importante en las cuentas que gestionamos, en un registro de cambios compartido, y una nota de estado breve cada dos semanas, además del informe mensual. <a href="/es/opiniones/">Por qué trabajamos así</a>.</li>
          </ul>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada antes de empezar, de entre 1.500 y 5.000 € al mes según el alcance: cuántas plataformas, formatos e idiomas. Nunca un porcentaje de tu inversión publicitaria. La producción creativa suele ir junto con paid social o Google Ads en una misma cuota, aunque también funciona sola. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €. Los costes de terceros, como honorarios de creadores, rodajes, locuciones y licencias de música, se presupuestan aparte y los apruebas antes de contratarlos. Permanencia mínima: tres meses; después, mes a mes. Más en <a href="/es/precios/">Precios</a>.</p>

          <h2>Cómo empezamos</h2>
          <p>Danos acceso de lectura a tus cuentas publicitarias. Miramos qué está funcionando, qué se ha agotado y qué ganchos van bien, y te enviamos un diagnóstico de una página con tres ideas creativas que merece la pena probar primero. Gratis y sin presentaciones.</p>
        </>
      ),
      faqs: [
        { q: '¿Solo producís creatividad o también gestionáis los medios?', a: 'Las dos cosas. La mayoría de los clientes combinan la producción creativa con nuestro trabajo en paid social o Google Ads, porque el briefing sale de los datos de la cuenta. También producimos para marcas cuyos medios gestiona otra empresa, siempre que tengamos acceso de lectura para ver cómo funcionan los anuncios.' },
        { q: '¿Cuánta creatividad necesitamos?', a: 'Depende de tu presupuesto, de las plataformas y de lo rápido que se agoten tus anuncios. La idea es que cada campaña tenga siempre candidatos nuevos que probar mientras funcionan los ganadores actuales. Lo dimensionamos en la primera llamada según lo que tu presupuesto puede probar de verdad. Preferimos pocos anuncios que se prueben bien a muchos que nunca se muestren.' },
        { q: '¿Trabajáis con creadores para UGC?', a: 'Sí, contratados por proyecto cuando una marca necesita contenido de personas reales. Les damos los puntos que deben tocar en lugar de un guion y acordamos por escrito los derechos de uso antes de grabar: canales, mercados, duración y si el contenido puede publicarse desde la cuenta del creador. Sus honorarios te los presupuestamos y los apruebas antes de contratar.' },
        { q: '¿Podemos usar la creatividad fuera de los medios de pago?', a: 'Lo que hacemos nosotros, sí. En el contenido de creadores y la música con licencia depende de los derechos acordados, así que preguntamos desde el principio dónde quieres usarlo, por ejemplo en tu web, en el email o en redes orgánicas, y acordamos los derechos en consecuencia.' },
        { q: '¿Cómo hacéis las versiones en español, inglés y alemán?', a: 'Cada versión la escribe o revisa un hablante nativo, adaptada al mercado en ejemplos, precios y tono. Los textos en pantalla, los subtítulos y las locuciones se producen por idioma. Si un concepto no funciona en un mercado, planteamos otro en lugar de traducirlo.' },
        { q: '¿Podéis trabajar con nuestros diseñadores o nuestra agencia de marca?', a: 'Sí. Podemos escribir los briefings y montar el material de tu agencia para cada plataforma, crear plantillas para que las usen tus diseñadores o producirlo todo nosotros. Muchas marcas lo combinan: material de marca de su agencia y montajes de performance y variaciones nuestros.' },
        { q: '¿Usáis IA para hacer anuncios?', a: 'Para algunas tareas: adaptar formatos, ampliar fondos, subtítulos y primeros borradores de variaciones de texto. No presentamos personas generadas con IA como clientes reales y etiquetamos el contenido generado con IA cuando una plataforma lo exige. Una persona revisa cada pieza antes de que se publique.' },
        { q: '¿Cuánto cuesta la producción creativa?', a: 'Una tarifa mensual fija acordada antes de empezar, de entre 1.500 y 5.000 € al mes según plataformas, formatos e idiomas, nunca un porcentaje de la inversión publicitaria. Nuestras propuestas se calculan a partir de una tarifa diaria de 700 €. Los honorarios de creadores, rodajes, locuciones y licencias de música se presupuestan aparte y los apruebas tú. La permanencia mínima es de tres meses; después, mes a mes.' },
      ],
      relatedCase: { slug: 'vc-investor', variant: 'is-mint', title: 'Inversor de capital riesgo — un montaje de vídeo por fase, visualización completa un 50 % sobre el benchmark de LinkedIn (2020, dirigida por nuestro fundador antes de pmax)' },
    },
    'visibility-engineering': {
      metaTitle: 'Visibility Engineering: SEO, GEO y PR digital | pmax',
      metaDesc: 'SEO, visibilidad en IA (GEO), PR digital y reputación en un solo plan, con un backlog y un informe mensual. Tarifa fija de 1.500 a 5.000 € al mes.',
      headline: <>Visibility <br />Engineering.</>,
      deck: 'SEO, visibilidad en IA, PR digital y gestión de la reputación, llevados como un solo plan por un solo equipo, para que la marca que posiciona Google, la que describen los motores de IA y la que comprueban los compradores sea la misma. Los medios de pago y el tracking se suman cuando sirven al mismo objetivo.',
      stats: [
        { num: '51 %', label: 'de los consumidores dice que la IA generativa ha cambiado su forma de informarse — Gartner' },
        { num: '+52 %', label: 'de conversiones en búsqueda de pago junto a +31 % de impresiones orgánicas — empresa energética B2B, un solo programa de búsqueda' },
        { num: '+184 %', label: 'de visitas a showrooms en la red de más de 60 franquiciados de Luxaflex, con anuncios, páginas y showrooms contando lo mismo' },
        { num: '1', label: 'plan, backlog e informe mensual para Google, búsqueda con IA, PR y medios de pago' },
      ],
      prose: (
        <>
          <h2>Qué es Visibility Engineering</h2>
          <p>Visibility Engineering reúne en un solo programa, en lugar de cuatro, el trabajo que decide si una marca es encontrada, genera confianza y acaba siendo elegida: SEO, visibilidad en búsqueda con IA (GEO), relaciones públicas digitales y gestión de la reputación. Cuando los medios de pago o el tracking sirven al mismo objetivo, van dentro del mismo plan.</p>
          <p>El motivo es cómo investigan hoy los compradores. Buscan en Google, le piden a ChatGPT que compare tres proveedores, leen reseñas, miran el perfil de LinkedIn del fundador y solo entonces se ponen en contacto. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Según un estudio de Gartner, el 51 % de los consumidores dice que la IA generativa ha cambiado su forma de informarse</a>.</p>
          <p>Cada uno de esos puntos de contacto se alimenta de las mismas pruebas: tu web, lo que otros publican sobre ti, tus reseñas y los perfiles que describen tu empresa. Google posiciona páginas, los motores de IA construyen respuestas a partir de fuentes que consideran creíbles y los compradores se forman una opinión con todo ello. Si esas pruebas son escasas o se contradicen, ningún canal por sí solo puede compensarlo.</p>

          <h2>Qué reúne</h2>
          <p>Cada disciplina tiene su propia página con el método completo. Esto es lo que aporta cada una:</p>
          <ul>
            <li><strong><a href="/es/services/seo/">SEO</a>:</strong> la base técnica, contenido que responde a las preguntas de los compradores y versiones de idioma bien configuradas. Los AI Overviews de Google y Gemini tiran del índice de Google, así que este es el suelo.</li>
            <li><strong><a href="/es/services/ai-visibility/">Visibilidad en búsqueda con IA (GEO)</a>:</strong> acceso de los rastreadores, datos de entidad y datos estructurados, y un conjunto fijo de preguntas de compradores que seguimos motor a motor. Empieza con nuestra <a href="/es/services/geo-audit/">auditoría GEO</a> gratuita.</li>
            <li><strong>PR digital y visibilidad de directivos:</strong> lo describimos más abajo, porque no tiene página propia.</li>
            <li><strong>Gestión de la reputación:</strong> también más abajo.</li>
            <li><strong><a href="/es/services/google-ads/">Google Ads</a> y <a href="/es/services/paid-social/">paid social</a>, cuando ayudan:</strong> solicitudes mientras se construye la autoridad, pruebas de qué mensajes convierten y pruebas sociales, como los casos de éxito, delante de los compradores adecuados.</li>
            <li><strong><a href="/es/services/analytics/">Analítica y tracking</a>:</strong> para que las solicitudes y los ingresos se puedan atribuir al trabajo hecho.</li>
          </ul>
          <p>No todos los clientes necesitan todas las piezas. El alcance se decide después de la auditoría.</p>

          <h2>PR digital y visibilidad de directivos</h2>
          <p>Google y los motores de IA se apoyan en lo que otros dicen de ti, así que aquí las relaciones públicas apuntan a fuentes concretas, no al alcance por el alcance.</p>
          <ul>
            <li><strong>Partir del mapa de fuentes.</strong> El seguimiento muestra qué publicaciones, directorios, webs de reseñas y foros citan los motores para las preguntas de tus compradores, incluidos los que nombran a tus competidores y a ti no. Esos son los objetivos.</li>
            <li><strong>Corregir lo que ya está publicado.</strong> Direcciones antiguas, años de fundación equivocados y descripciones desfasadas en directorios, Wikidata, Crunchbase, LinkedIn y plataformas de reseñas. Las contradicciones entre fuentes son el origen de las respuestas equivocadas de la IA.</li>
            <li><strong>Dar a los editores algo que valga la pena usar.</strong> Datos propios, comentarios de expertos y casos de éxito con cifras comprobables, ofrecidos a las publicaciones especializadas de tu sector y en los idiomas en los que vendes.</li>
            <li><strong>Hacer visibles a tus expertos.</strong> Autores con nombre, con página de autor y marcado Person, perfiles de LinkedIn que coinciden con la web, y artículos firmados o charlas cuando encajan. Los compradores se fijan en las personas, y los motores de IA tienen en cuenta quién respalda una afirmación.</li>
          </ul>
          <p>No compramos enlaces ni apariciones, y no prometemos cobertura. Ninguna agencia honesta puede.</p>

          <h2>Gestión de la reputación</h2>
          <p>Las reseñas y las valoraciones también son pruebas, para los compradores y para los motores que las resumen.</p>
          <ul>
            <li><strong>Las plataformas que importan:</strong> Google Business Profile para todo lo local, además de las webs de reseñas que leen tus compradores y citan los motores de IA.</li>
            <li><strong>Una forma constante de pedir reseñas</strong>, integrada en tu proceso y no como una campaña puntual.</li>
            <li><strong>Una respuesta a cada reseña,</strong> buena o mala, en el idioma en que se escribió.</li>
            <li><strong>Vigilar las respuestas de la IA.</strong> El registro de precisión recoge lo que dice de ti cada motor de IA: precios equivocados, servicios que no ofreces, una confusión con una empresa de nombre parecido. Cada error se rastrea hasta su fuente probable y se corrige ahí.</li>
          </ul>

          <h2>En qué se diferencia de contratar los servicios por separado</h2>
          <p>Contratar SEO, GEO, PR y anuncios a cuatro proveedores funciona si alguien de tu lado tiene tiempo para coordinarlos. Esto es lo que cambia cuando van juntos:</p>
          <ul>
            <li><strong>Un único conjunto de datos de marca.</strong> Qué haces, dónde, para quién y desde cuándo, escrito una vez y usado en la web, en los datos estructurados, en los perfiles de directorios, en el material de prensa y en los anuncios. El nuestro es «una agencia de performance marketing en Calvià, Mallorca, fundada en 2023»: breve, comprobable y fácil de citar para un motor de IA.</li>
            <li><strong>PR dirigido a donde cuenta para la búsqueda.</strong> Las apariciones se eligen según las fuentes que citan los motores y en las que confía Google en tu sector.</li>
            <li><strong>Los datos de pago alimentan el orgánico.</strong> En <a href="/es/cases/ledxpress/">LEDXpress</a>, la cuenta de Google Ads fue nuestro banco de pruebas para el SEO: el pago mostraba qué keywords convertían y el orgánico se construyó sobre las ganadoras. Los ingresos mensuales crecieron un 365 % en ocho meses.</li>
            <li><strong>Un solo backlog.</strong> Correcciones técnicas, contenido, PR y anuncios priorizados entre sí, cada tarea con su responsable y una etiqueta según la solidez de lo que la respalda.</li>
            <li><strong>Un solo informe.</strong> Todos los canales lado a lado con las solicitudes, para que el solapamiento se vea y no se cuente dos veces. En una <a href="/es/cases/empresa-energetica/">empresa energética B2B</a>, llevar la búsqueda orgánica y la de pago como un solo programa mostró un solapamiento de al menos un 5 % en las conversiones; las impresiones orgánicas subieron un 31 % y las conversiones en búsqueda de pago un 52 %.</li>
          </ul>
          <p>Si lo que falla está en un solo sitio, por ejemplo una cuenta de anuncios o un tracking que no cuenta las solicitudes, contrata ese servicio por separado. Te lo diremos en la primera llamada.</p>

          <h2>Para quién es</h2>
          <ul>
            <li><strong>Marcas cuyos compradores investigan antes de comprar</strong> y arman su lista de candidatos a partir de lo que dicen otros: software B2B y servicios profesionales, inmobiliaria, hostelería, salud, energía solar y otras compras meditadas.</li>
            <li><strong>Marcas que venden en más de un idioma.</strong> Trabajamos en español, inglés y alemán, y una marca puede estar bien descrita en un idioma y no aparecer, o aparecer mal, en otro.</li>
            <li><strong>Negocios en los que las personas son parte del producto:</strong> fundadores, socios y especialistas cuya reputación comprueban los compradores antes de contactar.</li>
            <li><strong>Negocios con varias ubicaciones y franquicias</strong>, donde cada local tiene que contar lo mismo. La búsqueda de pago local en la red de más de 60 franquiciados de <a href="/es/cases/luxaflex/">Luxaflex</a> funcionó porque el anuncio, la landing page, el stock del showroom y el equipo de teléfono decían lo mismo; las visitas a los showrooms subieron un 184 %.</li>
            <li><strong>Marcas tras un cambio de marca, una fusión o la entrada en un mercado nuevo</strong>, donde los datos antiguos siguen apareciendo en los resultados de búsqueda y en las respuestas de la IA.</li>
          </ul>

          <h2>Para quién no es</h2>
          <ul>
            <li><strong>Necesitas solicitudes en las próximas semanas.</strong> <a href="/es/services/google-ads/">Google Ads</a> puede traer leads en pocos días. La autoridad y las respuestas de la IA, no.</li>
            <li><strong>Todavía tienes muy poca presencia en la web.</strong> Los motores de IA no pueden citar lo que no existe. Construye primero la web y una presencia básica; la auditoría GEO te dirá si estás en ese punto.</li>
            <li><strong>Nadie de tu lado tiene tiempo.</strong> El PR necesita la aportación de tus expertos y a alguien que pueda aprobar citas y cambios en la web. En organizaciones grandes, la aprobación suele ser el verdadero freno, como pasó en la empresa energética de arriba.</li>
            <li><strong>Quieres cobertura garantizada o una recomendación de la IA garantizada.</strong> Nadie honesto puede venderte ninguna de las dos.</li>
          </ul>

          <h2>Cómo funciona un proyecto</h2>
          <ol>
            <li><strong>Una auditoría gratuita como línea base.</strong> La mayoría de clientes empieza con nuestra <a href="/es/services/geo-audit/">auditoría GEO</a>: qué dicen de ti las plataformas de IA, de qué fuentes tiran y dónde aparecen tus competidores en tu lugar.</li>
            <li><strong>Fase de escucha.</strong> Hablamos con quienes venden, con quienes llevan la web y con quienes podrían hablar en tu nombre como expertos, y recogemos las preguntas que hacen los compradores. De ahí salen el conjunto de preguntas que seguimos y tu ficha de datos de marca.</li>
            <li><strong>Plan por escrito y alcance cerrado.</strong> Qué disciplinas, idiomas y mercados, a qué fuentes y publicaciones apuntamos y qué se hace primero.</li>
            <li><strong>Primero la base.</strong> Un tracking que cuente solicitudes reales, acceso de los rastreadores, datos estructurados y datos de marca corregidos en toda la web. Poco vistoso, y todo lo demás depende de ello.</li>
            <li><strong>Pruebas, mes a mes.</strong> Contenido, PR, reseñas y visibilidad de expertos, más medios de pago si entran en el alcance, con las prioridades revisadas cada mes según lo que muestra el seguimiento.</li>
            <li><strong>Revisión trimestral de estrategia</strong> con tu equipo, ligada a las solicitudes y los ingresos.</li>
          </ol>

          <h2>Qué incluye el informe</h2>
          <p>Un informe al mes, que cubre:</p>
          <ul>
            <li><strong>Visibilidad en IA por motor:</strong> cuota de voz con el número de respuestas detrás de cada porcentaje, citas y menciones por separado, Follow-up Survival (¿sigues recomendado tras la pregunta de seguimiento del comprador?), competidores en las mismas preguntas y el registro de precisión con lo que cada motor dice mal. Seguimos ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google para todos los clientes, y añadimos Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek allí donde los usan tus compradores.</li>
            <li><strong>Búsqueda orgánica:</strong> clics, impresiones y posiciones de Search Console, con marca y genéricas por separado.</li>
            <li><strong>Autoridad:</strong> apariciones, menciones y enlaces conseguidos, perfiles corregidos, y reseñas y valoraciones en las plataformas incluidas.</li>
            <li><strong>Medios de pago</strong>, si entran en el alcance: inversión, solicitudes y coste por solicitud.</li>
            <li><strong>Solicitudes e ingresos por origen</strong>, incluido el tráfico que llega desde la IA según tu analítica.</li>
            <li><strong>El backlog abierto</strong>, con estado y responsable para cada tarea.</li>
          </ul>
          <p>Seguimos las respuestas de la IA con <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, una plataforma de seguimiento de citas en IA. Para que lo sepas desde el principio: nuestro fundador, Philipp Enders, es uno de sus cofundadores. El seguimiento está incluido, y a pmax.online lo medimos de la misma forma.</p>
          <p>Las posiciones pesan menos de lo que cabría esperar: Google adapta los resultados a cada persona según el idioma, la ubicación y el historial, así que una posición en un informe no es lo que ve cada comprador. Lo explicamos en <a href="/es/blog/posicion-google-lo-que-ve-tu-cliente/">tu posición en Google no es lo que ve tu cliente</a>.</p>

          <h2>Cuánto tarda</h2>
          <p>Depende de tu sector y de la autoridad de la que partes, así que no prometemos plazos. Las correcciones técnicas y los datos corregidos pueden notarse antes, sobre todo en motores que buscan en directo, como Perplexity; conseguir apariciones y cambiar lo que dicen los modelos de IA lleva más tiempo. Leemos la tendencia a lo largo de los meses y en la primera llamada te damos una visión honesta para tu sector.</p>

          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, acordada de antemano y basada en el alcance: qué disciplinas, cuántos idiomas y mercados y cuánto trabajo de contenido y PR. Los retainers habituales van de 1.500 a 5.000 € al mes. El seguimiento de la visibilidad en IA está incluido. Cuando los medios de pago entran en el alcance, la inversión publicitaria se paga a Google o a Meta desde tus propias cuentas, y nunca cobramos un porcentaje de la inversión. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner. Permanencia mínima: tres meses; después, mes a mes. <a href="/es/blog/agency-pricing-honest/">Por qué cobramos así</a>.</p>

          <h2>Para seguir leyendo</h2>
          <ul>
            <li><a href="/es/blog/what-is-generative-engine-optimisation/">Qué es la Generative Engine Optimisation</a></li>
            <li><a href="/es/blog/how-to-get-mentioned-by-chatgpt/">Cómo conseguir que ChatGPT, Perplexity y Gemini te citen</a></li>
            <li><a href="/es/blog/perplexity-visibility/">Cómo mejorar tu visibilidad en Perplexity</a></li>
            <li><a href="/es/blog/what-is-a-geo-audit/">Qué es una auditoría GEO y cómo hacerla tú mismo</a></li>
            <li><a href="/es/blog/ai-visibility-tracking-tools-2026/">Seguimiento de la visibilidad en IA: qué comprobar antes de pagar por una herramienta</a></li>
            <li><a href="/es/blog/performance-marketing-agency-vs-in-house/">Agencia o equipo interno: nuestra opinión sincera</a></li>
          </ul>

          <h2>Empieza con una auditoría gratuita</h2>
          <p>Envíanos tu dominio y las preguntas que hacen tus compradores. Recibes la auditoría GEO gratuita como línea base: qué dice la IA de ti, de qué fuentes tira y dónde aparecen tus competidores en tu lugar. Además te diremos, sin rodeos, qué partes de Visibility Engineering necesitarías de verdad. Sin compromiso. <a href="/es/contact/?topic=visibility-engineering">Solicitar la auditoría</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué es Visibility Engineering?', a: 'Es el programa de pmax que lleva el SEO, la visibilidad en búsqueda con IA (GEO), el PR digital y la gestión de la reputación como un solo plan, con un backlog y un informe mensual. La búsqueda de pago, el paid social y el tracking se suman cuando sirven al mismo objetivo, para que la marca que posiciona Google, la que describen los motores de IA y la que comprueban los compradores sea la misma marca, bien respaldada.' },
        { q: '¿En qué se diferencia de contratar SEO, GEO y PR por separado?', a: 'Se usa un único conjunto de datos de marca en todas partes, el PR apunta a las fuentes en las que se apoyan los motores de IA y Google en tu sector, los datos de pago alimentan las decisiones del orgánico y un solo informe muestra todos los canales junto a tus solicitudes. Si lo que falla está en un solo sitio, contrata solo ese servicio; te lo diremos.' },
        { q: '¿Es pmax una agencia de Generative Engine Optimisation?', a: 'Sí. El GEO se puede contratar por separado como nuestro servicio de visibilidad en búsqueda con IA y forma parte de todos los programas de Visibility Engineering. Visibility Engineering añade PR digital, visibilidad de directivos y trabajo de reputación, y coordina el SEO y los medios de pago en torno al mismo plan.' },
        { q: '¿Sigo necesitando SEO si invierto en GEO?', a: 'Sí. Los AI Overviews de Google y Gemini tiran del propio índice de Google, y los motores de IA citan muchas de las mismas fuentes creíbles y bien estructuradas que posicionan en la búsqueda. Dejar el SEO para centrarse en el GEO suele debilitar los dos.' },
        { q: '¿Cómo medís los resultados?', a: 'Las respuestas de la IA las seguimos con CrunchJunkie, una plataforma de seguimiento de citas en IA de la que nuestro fundador, Philipp Enders, es cofundador: ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google para todos los clientes, y además Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek allí donde los usan tus compradores, con el número de respuestas detrás de cada porcentaje. Search Console y tu analítica cubren el resto, todo en un informe mensual.' },
        { q: '¿Visibility Engineering incluye Google Ads y paid social?', a: 'Cuando sirven al mismo objetivo, sí, dentro del mismo plan, y la tarifa refleja ese alcance. La inversión publicitaria se paga a Google o a Meta desde tus propias cuentas; nunca cobramos un porcentaje de la inversión. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner.' },
        { q: '¿Cuánto cuesta Visibility Engineering?', a: 'Una tarifa mensual fija acordada de antemano, normalmente entre 1.500 y 5.000 € al mes, según las disciplinas incluidas, el número de idiomas y mercados y la cantidad de trabajo de contenido y PR. El seguimiento de la visibilidad en IA está incluido. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Cuánto tarda y podéis garantizar resultados?', a: 'No prometemos plazos ni posiciones. Las correcciones técnicas y los datos corregidos pueden notarse antes; conseguir apariciones y cambiar lo que dicen de ti los modelos de IA lleva más tiempo, y más aún en sectores muy competidos. Nadie puede garantizar cobertura en prensa ni una recomendación de la IA. Arreglamos lo que está en tu mano y te contamos la tendencia con honestidad cada mes.' },
      ],
    },
    'geo-audit': {
      metaTitle: 'Auditoría GEO gratuita: tu marca en búsqueda con IA | pmax',
      metaDesc: 'Auditoría GEO gratuita: qué dicen de ti ChatGPT, Perplexity, Gemini y los AI Overviews de Google. Cinco capas, informe escrito y llamada de 30 minutos.',
      headline: <>Auditoría GEO.</>,
      deck: 'Descubre qué dicen ChatGPT, Perplexity, Gemini y los AI Overviews de Google sobre tu marca, si algo de eso es correcto y qué conviene arreglar primero.',
      stats: [
        { num: '51 %', label: 'de los consumidores dice que la IA generativa ha cambiado su forma de informarse — Gartner' },
        { num: '5', label: 'capas revisadas, desde el acceso de los rastreadores hasta tu posición frente a la competencia' },
        { num: '5–7', label: 'días laborables, desde tu lista de preguntas hasta el informe escrito' },
        { num: '0 €', label: 'por la auditoría inicial, con una llamada de resultados de 30 minutos incluida' },
      ],
      prose: (
        <>
          <h2>Qué es una auditoría GEO</h2>
          <p>Una auditoría GEO es un análisis estructurado de cómo representan tu marca las plataformas de IA. No de lo que dice tu web sobre ti, sino de lo que dicen <em>ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google</em> cuando un comprador pregunta por ti o por tu sector. Las dos cosas suelen estar más lejos de lo que las marcas esperan, y la sorpresa más habitual no es que la IA se equivoque en algo. Es que no dice nada.</p>
          <p>Una auditoría SEO pregunta si los buscadores pueden encontrar y posicionar tus páginas. Una auditoría GEO pregunta qué creen las plataformas de IA sobre tu marca, de dónde lo han sacado y si es verdad. Los modelos de IA no posicionan páginas: construyen respuestas a partir de fuentes que consideran creíbles. Si pocas de esas fuentes hablan de ti, una web técnicamente impecable seguirá sin aparecer en la respuesta.</p>
          <p>Esto importa porque los compradores ya han empezado a preguntar. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Según un estudio de Gartner, el 51 % de los consumidores dice que la IA generativa ha cambiado su forma de informarse</a>. La auditoría te enseña lo que oyen cuando preguntan por ti.</p>

          <h2>Para quién es</h2>
          <p>La auditoría es más útil donde los compradores investigan antes de comprar: software B2B y servicios profesionales, inmobiliaria, hostelería, salud, energía solar y otras compras meditadas. Buenos momentos para hacerla:</p>
          <ul>
            <li><strong>Antes de gastar dinero en visibilidad en IA</strong>, para que el plan parta de una línea base y no de una suposición.</li>
            <li><strong>Después de un cambio de marca, de la entrada en un mercado nuevo o del lanzamiento de un servicio importante.</strong> Las respuestas de la IA reflejan la web tal como era, y los datos antiguos tardan en desaparecer.</li>
            <li><strong>Cuando vendes en más de un idioma.</strong> Trabajamos en español, inglés y alemán, y una marca puede estar bien descrita en un idioma y no aparecer en otro.</li>
          </ul>

          <h2>Cómo empieza</h2>
          <p>Necesitamos dos cosas: tu dominio y las cinco a diez preguntas que crees que hacen tus clientes antes de comprar. Todo lo demás lo buscamos nosotros. Si sabes con qué competidores pierdes operaciones, cuéntanoslo; si no, la auditoría te dirá a quién nombra la IA en tu lugar.</p>
          <p>La auditoría lleva de cinco a siete días laborables desde que tenemos las dos cosas. El informe escrito y la llamada de resultados llegan esa misma semana.</p>

          <h2>Qué revisamos: cinco capas</h2>
          <h3>1. Rastreabilidad para la IA</h3>
          <p>¿Pueden los bots de IA llegar de verdad a tu contenido? Revisamos el <code>robots.txt</code> para los bots de recuperación que traen páginas para respuestas en directo (<code>OAI-SearchBot</code>, <code>PerplexityBot</code>, <code>Claude-SearchBot</code>), los que se activan cuando un usuario pregunta por una página (<code>ChatGPT-User</code>, <code>Claude-User</code>) y los rastreadores de entrenamiento (<code>GPTBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>). Después revisamos lo que el <code>robots.txt</code> no enseña: las reglas del cortafuegos y de gestión de bots, que pueden bloquear a los rastreadores de IA sin que el equipo de marketing lo sepa. Por eso pedimos tus páginas clave con el user agent de cada bot, en lugar de limitarnos a leer el archivo.</p>
          <h3>2. Citabilidad del contenido</h3>
          <p>Los modelos de IA citan lo que se puede citar. «Una agencia líder en soluciones innovadoras» nunca llega a una respuesta; «una agencia de performance marketing en Calvià, Mallorca, fundada en 2023», sí puede. Buscamos un párrafo que defina con claridad cada servicio principal, afirmaciones concretas que se puedan comprobar, preguntas frecuentes que respondan a dudas reales y datos de marca que digan lo mismo en todas las páginas. También comprobamos si hay contenido clave que solo aparece después de ejecutar JavaScript: muchos rastreadores de IA no lo ejecutan, así que para ellos ese contenido no existe.</p>
          <h3>3. Cobertura de entidad</h3>
          <p>Una entidad es algo que los modelos de IA pueden identificar y sobre lo que pueden razonar: tu empresa, tu fundador, tus productos. Revisamos tu marcado schema.org (Organization o LocalBusiness, Service, FAQPage, Person), si tu nombre, dirección y teléfono coinciden en Google Business Profile y en los directorios, y cómo apareces en las fuentes de terceros que citan los motores de IA en tu sector: LinkedIn, Wikidata, Crunchbase, plataformas de reseñas y publicaciones especializadas. Las contradicciones entre ellas, como dos años de fundación distintos, son el origen de las respuestas equivocadas. Anotamos cada una y dónde está.</p>
          <h3>4. Representación en la IA</h3>
          <p>La capa que la mayoría de marcas se salta. A partir de tus preguntas montamos un conjunto estructurado de prompts y lo lanzamos en ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google: el nombre de tu marca a secas, consultas de categoría («mejor [servicio] en [lugar]»), comparaciones con competidores concretos y las preguntas sobre el problema que hacen los compradores antes de conocer ninguna marca. En cada respuesta registramos si apareces, cómo te describen, qué datos se dan, qué fuentes se citan y qué está mal.</p>
          <p>Lo que solemos encontrar: una fecha de fundación o una ubicación equivocadas, una descripción que te confunde con una empresa de nombre parecido, capacidades que se te atribuyen y son de otro, o ninguna mención.</p>
          <h3>5. Posición frente a la competencia</h3>
          <p>¿A quién nombran donde no te nombran a ti, en qué contexto y con qué tono? ¿Qué fuentes de terceros pesan más en tu sector? Esto muestra cómo ven tu mercado los motores de IA y dónde construir pruebas dará fruto antes. Suele ser el hallazgo que más impacta.</p>

          <h2>Cómo medimos</h2>
          <p>Usamos <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, una plataforma de seguimiento de citas en IA, tanto para la revisión de la web como para las respuestas de la IA. Para que lo sepas desde el principio: nuestro fundador, Philipp Enders, es uno de sus cofundadores.</p>
          <p>La revisión de la web se hace con la auditoría GEO de CrunchJunkie. Puntúa una web de 0 a 100 en cinco categorías, ponderadas según la solidez de las pruebas de que cada una influye en las citas: acceso de los rastreadores de IA (30), accesibilidad del contenido (30), datos estructurados (20), higiene técnica de SEO (15) y <code>llms.txt</code> (5). Pasamos la misma auditoría a pmax.online. Una puntuación es un punto de partida, no un veredicto, así que comprobamos a mano cada hallazgo antes de incluirlo en tu informe.</p>
          <p>Las respuestas de la IA requieren más cuidado, porque no son deterministas: haz la misma pregunta dos veces y puedes recibir marcas distintas. Por eso:</p>
          <ul>
            <li><strong>Ejecuciones repetidas, con el tamaño de la muestra a la vista.</strong> Cada porcentaje va acompañado del número de respuestas que hay detrás. Una cifra sacada de un puñado de respuestas es una pista, no un resultado.</li>
            <li><strong>Menciones y citas, por separado.</strong> Que te nombren en la respuesta y que te enlacen como fuente tienen causas distintas y se arreglan de forma distinta.</li>
            <li><strong>Con fecha y repetible.</strong> Cada prompt, motor y fecha queda registrado, para poder repetir la auditoría más adelante contra la misma línea base.</li>
          </ul>

          <h2>Qué recibes</h2>
          <ul>
            <li><strong>Un informe escrito</strong> con los hallazgos de cada una de las cinco capas, en un lenguaje claro con el que puedan trabajar tanto tus desarrolladores como tu equipo de marketing.</li>
            <li><strong>Un registro de precisión:</strong> qué dice cada motor sobre ti, qué datos son erróneos y de dónde sale con más probabilidad la versión equivocada.</li>
            <li><strong>Un mapa de fuentes:</strong> las páginas y plataformas de las que tiran los motores de IA para hablar de tu marca y de tu sector, incluidas las que citan a tus competidores y a ti no.</li>
            <li><strong>Una lista de correcciones priorizada.</strong> Cada tarea tiene un responsable (desarrollo, contenido o relaciones públicas) y una etiqueta según lo que la respalda: investigación publicada, documentación de la propia plataforma, una convención emergente o una heurística razonable. Así decides dónde poner el esfuerzo sabiendo qué es cada cosa.</li>
            <li><strong>Una visión honesta de los plazos.</strong> Un rastreador bloqueado o un marcado que falta se arreglan rápido. Cambiar lo que los modelos dicen de ti a base de pruebas de terceros lleva mucho más tiempo, y cuánto depende de la autoridad que ya tengas.</li>
            <li><strong>Una llamada de resultados de 30 minutos</strong> para repasar los hallazgos y responder tus preguntas.</li>
          </ul>

          <h2>Qué pasa después de la auditoría</h2>
          <p>La línea base es tuya decidas lo que decidas. Hay tres pasos siguientes razonables:</p>
          <ul>
            <li><strong>Hacerlo internamente.</strong> El informe está escrito para que tu equipo pueda trabajar con él sin nosotros.</li>
            <li><strong>Trabajar con nosotros en las correcciones.</strong> Eso es nuestro programa de <a href="/es/services/ai-visibility/">visibilidad en búsqueda con IA</a>: la base técnica, pruebas en las que confían los motores de IA y un seguimiento mensual contra la línea base de la auditoría. Una tarifa mensual fija acordada de antemano, normalmente entre 1.500 y 5.000 € al mes según idiomas, prompts, motores y la cantidad de trabajo de contenido y relaciones públicas. El seguimiento está incluido. Permanencia mínima: tres meses; después, mes a mes.</li>
            <li><strong>Ir más allá.</strong> Si lo que falta es reputación y autoridad más que algo técnico, el trabajo de relaciones públicas, visibilidad de directivos y reputación está en <a href="/es/services/visibility-engineering/">Visibility Engineering</a>.</li>
          </ul>
          <p>Los modelos se actualizan y la forma de citar cambia, así que una auditoría es una foto de un momento. Como regla general: una auditoría a fondo cada trimestre y una revisión más ligera de las respuestas de la IA cada mes.</p>

          <h2>Cuándo una auditoría GEO no es el paso adecuado</h2>
          <ul>
            <li><strong>Todavía tienes muy poca presencia en la web.</strong> La auditoría solo confirmaría que la IA no dice nada de ti. Construye primero la web y una presencia básica en fuentes de terceros. Si estás en ese punto, te lo diremos desde el principio.</li>
            <li><strong>Tus compradores no investigan.</strong> En compras por impulso o de precio bajo, los canales de pago suelen rendir más con el mismo dinero.</li>
            <li><strong>Necesitas solicitudes en las próximas semanas.</strong> <a href="/es/services/google-ads/">Google Ads</a> puede traer leads en pocos días. Ni la auditoría ni las correcciones que vienen después pueden.</li>
            <li><strong>Quieres una posición garantizada.</strong> Ninguna auditoría y ninguna agencia puede hacer que ChatGPT te recomiende. Lo que muestra la auditoría es lo que está en tu mano.</li>
          </ul>

          <h2>¿Prefieres revisarlo tú primero?</h2>
          <p>Nuestra guía <a href="/es/blog/what-is-a-geo-audit/">qué es una auditoría GEO y cómo hacerla</a> tiene la lista completa. Para correcciones por motor, mira <a href="/es/blog/perplexity-visibility/">cómo mejorar tu visibilidad en Perplexity</a> y <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">cómo conseguir que ChatGPT, Perplexity y Gemini te citen</a>. Para la disciplina en conjunto, lee <a href="/es/blog/what-is-generative-engine-optimisation/">qué es la Generative Engine Optimisation</a> y, antes de pagar por cualquier herramienta de seguimiento, la nuestra incluida, <a href="/es/blog/ai-visibility-tracking-tools-2026/">qué comprobar antes de contratar</a>.</p>

          <h2>Empieza con la auditoría gratuita</h2>
          <p>Envíanos tu dominio y las preguntas que hacen tus compradores. En cinco a siete días laborables recibes un informe escrito y una llamada de 30 minutos: qué dice la IA de ti, de qué fuentes tira y dónde nombra a tus competidores en tu lugar. Sin compromiso. <a href="/es/contact/?topic=geo-audit">Solicitar la auditoría gratuita</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué incluye una auditoría GEO de pmax?', a: 'Cinco capas: rastreabilidad para la IA (si los bots de IA llegan a tus páginas), citabilidad del contenido (si tus datos clave se pueden citar), cobertura de entidad (si te describen de forma coherente en toda la web), representación en la IA (qué dicen de ti ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google) y posición frente a la competencia (a quién nombran donde no te nombran a ti). Recibes un informe escrito con un registro de precisión, un mapa de fuentes y una lista de correcciones priorizada, además de una llamada de resultados de 30 minutos.' },
        { q: '¿En qué se diferencia una auditoría GEO de una auditoría SEO?', a: 'Una auditoría SEO comprueba si los buscadores pueden encontrar, entender y posicionar tus páginas. Una auditoría GEO comprueba qué creen las plataformas de IA sobre tu marca, de dónde lo han sacado y si es verdad. La base se solapa, pero una web técnicamente impecable puede estar mal descrita o no aparecer en absoluto, porque los modelos de IA construyen sus respuestas a partir de fuentes que consideran creíbles, no a partir de posiciones.' },
        { q: '¿Cuánto tarda una auditoría GEO?', a: 'De cinco a siete días laborables desde que tenemos tu dominio y tu lista de preguntas de clientes. El informe escrito y la llamada de resultados de 30 minutos llegan esa misma semana.' },
        { q: '¿La auditoría GEO inicial es de verdad gratuita?', a: 'Sí. La auditoría inicial, con el informe escrito y la llamada de resultados, no cuesta nada, sin compromiso y sin discurso de venta. La hacemos con CrunchJunkie, la plataforma de seguimiento de citas en IA que usamos en todo nuestro trabajo de visibilidad en IA. Nuestro fundador, Philipp Enders, es uno de sus cofundadores.' },
        { q: '¿Qué necesitáis de nosotros para hacer la auditoría?', a: 'Tu dominio y las cinco a diez preguntas que crees que hacen tus clientes antes de comprar. Todo lo demás lo buscamos nosotros. También nos ayuda saber con qué competidores pierdes operaciones y en qué idiomas vendes.' },
        { q: '¿Qué motores de IA cubre la auditoría?', a: 'ChatGPT, Perplexity, Gemini, Claude y los AI Overviews de Google, los mismos motores que seguimos para todos nuestros clientes de visibilidad en IA. CrunchJunkie cubre además Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek, y los añadimos allí donde los usan tus compradores.' },
        { q: '¿Qué pasa después de la auditoría? ¿Tengo que contratar un retainer?', a: 'No. Puedes llevarte el informe y trabajarlo internamente; está escrito para que tu equipo pueda hacerlo sin nosotros. Si quieres que hagamos nosotros el trabajo, eso es nuestro programa de visibilidad en búsqueda con IA: una tarifa mensual fija acordada de antemano, normalmente entre 1.500 y 5.000 € al mes, con el seguimiento incluido y la auditoría como línea base. La permanencia mínima es de tres meses; después, mes a mes.' },
        { q: '¿Tiene sentido una auditoría GEO para una marca que está empezando?', a: 'Depende. Con muy poca presencia en la web, la auditoría solo confirmará que la IA no dice nada de ti; construye primero la web y una presencia básica en fuentes de terceros. Si ya tienes una presencia consolidada que nunca has revisado, suele ser muy reveladora. Te lo diremos con honestidad desde el principio.' },
      ],
    },
  } as Record<string, ServiceDetail>,

  industries: {
    metaTitle: 'Sectores: cómo adaptamos el método a cada uno | pmax',
    metaDesc: 'Qué cambia en medición, canales y resultados para e-commerce, inmobiliaria, sanidad, energía, renovables, hostelería y cuatro sectores más. Tarifa fija.',
    eyebrow: 'Sectores con los que trabajamos',
    title: <>Un método.<br />Diez <em>sectores</em>.</>,
    deck: 'El método es siempre el mismo: averiguar cuánto vale un cliente real, asegurarnos de que las plataformas cuentan lo que importa y luego invertir donde está la intención de compra. Lo que cambia de un sector a otro es qué cuenta como cliente real, cuánto tarda en decidir, qué canal usa y qué permiten las normas.',
    intro: (
      <>
        <h2>Cómo cambia el método según el sector</h2>
        <p>Antes de lanzar cualquier campaña respondemos a cuatro preguntas. Las respuestas son distintas en cada sector y deciden casi todo lo que viene después.</p>
        <ol>
          <li><strong>¿Qué cuenta como conversión?</strong> Para una tienda online, una venta con su margen. Para una inmobiliaria, un propietario que pide una valoración. Para un hotel, una reserva directa. Para una comercializadora que vende a empresas, un lead cualificado por ventas. Si te equivocas aquí, Smart Bidding compra más de lo que no quieres: en nuestro <a href="/es/cases/centro-formacion-google-ads/">caso del centro de formación</a> la cuenta contaba visitas a páginas como leads.</li>
          <li><strong>¿Cuánto tarda la decisión?</strong> Días en casi todo el e-commerce; meses en inmobiliaria, renovables y energía B2B. Las decisiones largas necesitan devolver las fases del CRM a las plataformas como conversiones offline; si no, aprenden de formularios y no de clientes. El método está en <a href="/es/blog/crm-conversion-imports/">Deja de optimizar para formularios</a>.</li>
          <li><strong>¿Dónde está la intención?</strong> En la búsqueda, cuando la gente ya busca un proveedor. En LinkedIn, cuando al comprador lo define su puesto. En Meta, cuando el producto tiene que verse, y con filtro cuando se usa para captar leads.</li>
          <li><strong>¿Qué permiten las normas?</strong> Las políticas de publicidad sanitaria, el lenguaje regulado en energía y las reglas de consentimiento para el seguimiento en la UE.</li>
        </ol>
        <p>Philipp Enders, nuestro fundador, sigue llevando cuentas personalmente. Trabajamos en español, inglés y alemán desde Calvià, Mallorca, con una tarifa mensual fija que no cambia según tu sector ni según tu inversión en medios.</p>
      </>
    ),
    items: [
      {
        slug: 'ecommerce', num: '01', title: 'E-commerce', variant: 'is-mint',
        deck: 'El objetivo no es la facturación, sino el margen. Devolvemos el margen de cada producto como valor de conversión, tratamos el feed de productos como el escaparate de la tienda y evitamos que Performance Max gaste en búsquedas de marca que ganarías igual.',
        links: [
          { href: '/es/industries/ecommerce/', label: 'Marketing para e-commerce' },
          { href: '/es/cases/ledxpress/', label: 'LEDXpress: +365 % de facturación mensual en ocho meses con SEO' },
          { href: '/es/cases/gabionas/', label: 'Gabiona: +27 % de ingresos en Google Ads con el mismo presupuesto' },
          { href: '/es/agencia-google-ads-ecommerce/', label: 'Google Ads para tiendas online' },
        ],
      },
      {
        slug: 'real-estate', num: '02', title: 'Inmobiliaria', variant: 'is-slate',
        deck: 'Los leads que importan son el propietario que pide una valoración y el comprador que llama. El encargo o la reserva llegan meses después. El diseño del formulario, el seguimiento de llamadas y lo que devuelve el CRM pesan más que las pujas, y en Mallorca los compradores buscan en varios idiomas.',
        links: [
          { href: '/es/industries/real-estate/', label: 'Marketing inmobiliario' },
          { href: '/es/cases/unisono/', label: 'Unisono Luxury Homes: +183 % de clics en el teléfono, interanual' },
          { href: '/es/blog/real-estate-lead-gen/', label: 'Por qué tu formulario es el problema' },
        ],
      },
      {
        slug: 'healthcare', num: '03', title: 'Sanidad', variant: 'is-outlined',
        deck: 'Las políticas de anuncios cambian según el país y el tratamiento, la confianza es el producto y ningún dato de salud puede llegar a una plataforma publicitaria. Escribimos dentro de las normas, creamos contenido que muestra quién está detrás y montamos un seguimiento del lado del servidor que respeta el consentimiento.',
        links: [
          { href: '/es/industries/healthcare/', label: 'Marketing sanitario' },
          { href: '/es/cases/primundus/', label: 'PRIMUNDUS: SEO regional para una empresa alemana de cuidados, +182 % de clics en seis meses' },
        ],
      },
      {
        slug: 'renewables', num: '04', title: 'Energías renovables', variant: 'is-violet',
        deck: 'Placas solares, aerotermia y puntos de recarga para particulares y pequeños negocios. El cliente tarda meses, compara presupuestos y pregunta primero por las ayudas. La búsqueda suele ganar a Meta, las páginas por región ganan a una nacional, y la cuenta debería aprender de visitas técnicas agendadas, no de formularios.',
        links: [
          { href: '/es/industries/renewables/', label: 'Marketing de renovables' },
          { href: '/es/blog/solar-marketing-spain/', label: 'Marketing solar en España' },
        ],
      },
      {
        slug: 'boating', num: '05', title: 'Náutica & yachting', variant: 'is-yellow',
        deck: 'Una temporada de chárter tiene fases muy distintas, con públicos y precios propios; el cliente reserva con mucha antelación y busca en su idioma. Cuentas separadas por idioma, ventanas de remarketing ajustadas al ciclo de reserva y datos del sistema de reservas devueltos a las plataformas.',
        links: [
          { href: '/es/industries/boating/', label: 'Marketing náutico' },
          { href: '/es/blog/yachting-marketing/', label: 'Marketing para una empresa de chárter' },
        ],
      },
      {
        slug: 'hr', num: '06', title: 'RRHH & recruiting', variant: 'is-pink',
        deck: 'Dos públicos: empresas que compran software de RR. HH. o servicios de selección, y candidatos. Para el primero, LinkedIn suele ser el canal principal, con las fases del CRM devueltas a la plataforma. Para el segundo, contenido de marca empleadora por perfil.',
        links: [
          { href: '/es/industries/hr/', label: 'Marketing de RR. HH. y recruiting' },
          { href: '/es/blog/b2b-linkedin-playbook/', label: 'El playbook de LinkedIn B2B' },
          { href: '/es/cases/inversor-capital-riesgo/', label: 'LinkedIn en otro sector: inversor de capital riesgo, +50 % de tasa de visualización sobre la referencia de LinkedIn (proyecto de 2020 de nuestro fundador, antes de pmax)' },
        ],
      },
      {
        slug: 'retail', num: '07', title: 'Retail', variant: 'is-blue',
        deck: 'La venta ocurre en la tienda, así que la medición tiene que llegar hasta ahí: llamadas y solicitudes de contacto por ubicación. Búsqueda local bien hecha y ofertas alineadas con lo que cada tienda puede servir de verdad.',
        links: [
          { href: '/es/industries/retail/', label: 'Marketing para retail' },
          { href: '/es/cases/luxaflex/', label: 'Red de distribuidores Luxaflex: −93 % de coste por lead en tres años' },
        ],
      },
      {
        slug: 'automotive', num: '08', title: 'Automoción', variant: 'is-orange',
        deck: 'Dos trabajos a la vez: campañas de marca para el fabricante y leads locales para los concesionarios. La inversión en marca necesita una prueba que vaya más allá del alcance, y eso es lo que da un estudio de brand lift. Los leads de concesionario tienen que acabar en la agenda de la exposición, no en una hoja de cálculo.',
        links: [
          { href: '/es/industries/automotive/', label: 'Marketing de automoción' },
          { href: '/es/cases/automocion/', label: 'Jaguar Land Rover: +9,4 % de recuerdo publicitario estimado en Meta (proyecto de 2020 de nuestro fundador, antes de pmax)' },
        ],
      },
      {
        slug: 'energy', num: '09', title: 'Energía', variant: 'is-slate',
        deck: 'Comercializadoras y utilities que venden a empresas: el departamento de compras en la mesa, ventanas de contrato, lenguaje regulado y aprobaciones lentas. Búsqueda, LinkedIn y SEO funcionan como un solo programa y se miden por leads cualificados por ventas.',
        links: [
          { href: '/es/industries/energy/', label: 'Marketing energético B2B' },
          { href: '/es/cases/empresa-energetica/', label: 'Utility energética B2B: +52 % de conversiones en paid search, +31 % de impresiones orgánicas' },
        ],
      },
      {
        slug: 'hospitality', num: '10', title: 'Hostelería', variant: 'is-outlined',
        deck: 'Cada reserva por OTA cuesta comisión, así que el objetivo es la reserva directa: un proceso de reserva corto, anuncios que den un motivo para reservar directo y un seguimiento desde el motor de reservas que registre la estancia vendida de verdad.',
        links: [
          { href: '/es/industries/hospitality/', label: 'Marketing hotelero' },
          { href: '/es/blog/hotel-direct-bookings/', label: 'Cómo un hotel de Mallorca aumentó sus reservas directas' },
        ],
      },
    ],
    more: (
      <>
        <h2>¿Tu sector no está?</h2>
        <p>El mismo método funciona fuera de estos diez. Un SaaS regulado: <a href="/es/cases/imero/">IMERO</a>, −60 % de coste por clic y +307 % de registros en 11 idiomas. Un nicho de software B2B: <a href="/es/cases/preo/">PREO</a>, +72 % de clics orgánicos con SEO basado en contenido. Un centro de formación con tres sedes: <a href="/es/cases/centro-formacion-google-ads/">centro de formación</a>, 2,2 veces más leads con el mismo presupuesto. Todos los resultados, con qué se midió y en qué periodo, están en nuestros <a href="/es/cases/">casos de éxito</a>.</p>
      </>
    ),
    faqs: [
      { q: '¿Solo trabajáis con estos diez sectores?', a: 'No. Son los sectores que hemos explicado en detalle. El mismo método funciona en SaaS, software B2B y formación: mira IMERO, PREO y el centro de formación en nuestros casos de éxito.' },
      { q: 'Mi empresa encaja en dos páginas. ¿Cuál me corresponde?', a: 'Depende de quién compra. Si vendes placas solares o aerotermia a particulares, es la página de renovables; si vendes contratos de energía a empresas, la de energía. Retail es vender en tiendas físicas; e-commerce, vender online.' },
      { q: '¿Cobráis distinto según el sector?', a: 'No. Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales gestionemos, nunca un porcentaje de tu inversión en medios. Permanencia mínima de tres meses y después mes a mes. Nuestra tarifa por día es de 700 €.', link: { href: '/es/precios/', label: 'Precios en detalle →' } },
      { q: '¿Sois Google Partner?', a: 'Sí. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner. Lo que dicen los clientes de trabajar con nosotros, críticas incluidas, está en nuestra página de opiniones.', link: { href: '/es/opiniones/', label: 'Leer las opiniones →' } },
      { q: '¿Una página de sector significa que aplicáis un playbook fijo?', a: 'No. Las primeras semanas son comprobaciones, no campañas: qué cuentan las cuentas como conversión, si se pueden devolver las fases del CRM, dónde está la intención y qué permiten las normas. Las páginas de sector muestran lo que esas comprobaciones suelen encontrar.' },
    ],
  } satisfies IndustriesOverview,

  industryDetail: {
    ecommerce: {
      metaTitle: 'Marketing para e-commerce: Shopping, PMax y SEO | pmax',
      metaDesc: 'Google Shopping, Performance Max, Meta y SEO para tiendas online: primero tracking y feed, luego pujas por margen. Tarifa fija, nunca % de la inversión.',
      headline: <>Marketing para e-commerce<br />que cuenta el <em>margen</em>.</>,
      deck: 'Gestionamos Google Shopping, Performance Max, paid social y SEO para tiendas online que venden en uno o varios mercados europeos. El orden casi nunca cambia: primero nos aseguramos de que las plataformas vean pedidos reales con su valor real, después arreglamos el feed de productos, separamos las búsquedas de marca de la demanda nueva y solo entonces escalamos. Tarifa mensual fija, nunca un porcentaje de tu inversión publicitaria.',
      stats: [
        { num: '+27 %', label: 'Ingresos de Google Ads con el mismo presupuesto: Gabiona, cinco mercados europeos' },
        { num: '+33 %', label: 'Ticket medio en la misma cuenta, interanual' },
        { num: '+365 %', label: 'Ingresos mensuales tras ocho meses de SEO: LEDXpress' },
        { num: '0 %', label: 'De tu inversión publicitaria como honorarios' },
      ],
      prose: (
        <>
          <h2>Para quién es</h2>
          <p>Para tiendas online con producto propio o una selección cuidada, normalmente con Google como principal canal de pago y muchas veces en más de un país. Dos de nuestros casos publicados son tiendas online. <a href="/es/cases/gabionas/">Gabiona</a>, fabricante alemán de gaviones, vende en toda Europa; llevamos Google Shopping y el remarketing dinámico en los cinco mercados fuera de Alemania. <a href="/es/cases/ledxpress/">LEDXpress</a>, una tienda europea de iluminación LED, aumentó sus ingresos mensuales un 365 % en ocho meses con un programa de SEO. Si vendes sobre todo en tiendas físicas o a través de una red de distribuidores, te encaja mejor nuestra página de <a href="/es/industries/retail/">retail</a>. Cómo llevamos Shopping y Performance Max para tiendas que venden en España y en Europa lo explicamos en <a href="/es/agencia-google-ads-ecommerce/">agencia de Google Ads para ecommerce</a>.</p>
          <p>La plataforma de la tienda importa menos que los datos que envía. Necesitamos un evento de compra con el valor del pedido, un feed con precios y stock actualizados, y plantillas de categoría y producto que podamos tocar para el SEO. Philipp Enders, fundador de pmax, sigue llevando cuentas en persona. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner.</p>
          <h2>Lo primero que revisamos</h2>
          <p>Cada proyecto empieza con una fase de escucha: miramos los datos y hablamos con tu equipo antes de proponer nada. En una tienda online, cuatro preguntas deciden casi todo lo demás.</p>
          <ol>
            <li><strong>¿Ve Google pedidos reales con su valor real?</strong> Comprobamos que el evento de compra se dispara una sola vez por pedido, que lleva el importe del carrito y que el valor que llega a Google Ads es el de verdad. Si todas las conversiones tienen el mismo valor, o ninguno, las pujas han estado optimizando el número de pedidos, no los ingresos. En Meta y TikTok miramos si están conectadas la Conversions API y la Events API, porque el tracking solo desde el navegador pierde pedidos. Lo explicamos en nuestra <a href="/es/blog/tracking-setup-guide/">guía de tracking</a>.</li>
            <li><strong>¿Cuánto vale un pedido después de costes?</strong> Te pedimos el margen bruto por grupo de productos y, si las devoluciones pesan, la tasa de devolución. El ROAS de equilibrio es 1 dividido entre tu margen bruto: con un margen del 35 %, los anuncios tienen que generar 2,86 veces su coste antes de ganar dinero. Los objetivos se fijan por encima de esa línea, no copiando un benchmark.</li>
            <li><strong>¿Dice la verdad el feed?</strong> En Merchant Center revisamos productos rechazados, precios o stock que no coinciden con la landing (un motivo habitual de suspensión de cuentas), GTIN que faltan y títulos que nombran el producto pero no el color, la talla o el material.</li>
            <li><strong>¿Cuánto del resultado es tu propia marca?</strong> Separamos las búsquedas de marca de todo lo demás. Una campaña de Performance Max sin exclusiones de marca se apunta ventas de gente que escribió el nombre de tu tienda y habría comprado de todos modos.</li>
          </ol>
          <h2>Cómo montamos la cuenta</h2>
          <p>La estructura sigue al margen y al stock, no al menú de la tienda.</p>
          <ul>
            <li><strong>Shopping estándar o Performance Max.</strong> Shopping estándar da control por producto y enseña los términos de búsqueda. Performance Max llega a más ubicaciones, pero necesita buenos datos de conversión y un feed limpio. Una cuenta joven con pocos pedidos, un feed que aún se está arreglando o un catálogo con márgenes muy distintos suele empezar con Shopping estándar. Los pros y contras están en nuestra <a href="/es/blog/google-shopping-kampagne-leitfaden/">guía de Google Shopping</a>.</li>
            <li><strong>Grupos por nivel de margen o por categoría,</strong> cada uno con su objetivo, para que una línea con buen margen no acabe pagando a otra que pierde dinero dentro de una media. Las etiquetas personalizadas del feed llevan margen, temporada y estado de stock.</li>
            <li><strong>La marca en su propia campaña de búsqueda</strong> y excluida de Performance Max, para que veas qué hace de verdad el tráfico sin marca.</li>
            <li><strong>Remarketing que sigue el ciclo de decisión.</strong> En compras meditadas, la segunda y la tercera visita deciden la venta. Para Gabiona, el remarketing dinámico enseñaba a quien volvía los productos exactos que había visto, con audiencias creadas en Google Analytics según el punto de la decisión en que estaba cada visitante. El ticket medio subió un 33 % interanual, los ingresos de Google Ads un 27 % y los clics un 79 %, con el mismo presupuesto que el año anterior.</li>
            <li><strong>Paid social cuando hay creatividades para alimentarlo.</strong> Meta puede crear demanda que la búsqueda todavía no recoge, pero sus anuncios se agotan rápido. Llevamos <a href="/es/services/paid-social/">Meta y TikTok</a> para tiendas que pueden aportar anuncios nuevos cada semana, con nosotros o con su equipo, y te lo decimos claramente si no es tu caso. Cómo se comparan las tres plataformas para una tienda online lo cuenta <a href="/es/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs Meta vs TikTok para e-commerce</a>.</li>
            <li><strong>SEO en las plantillas de categoría y producto.</strong> Limpiar rastreo e indexación (URLs de filtros, canonicals), enlazar bien categorías con productos, schema Product completo y textos de categoría pensados para quien compra. En LEDXpress usamos los términos que ya convertían en Google Ads para decidir qué palabras clave orgánicas atacar primero. Los clics orgánicos pasaron de 1.030 a 3.430 al mes y la tasa de conversión del 1,45 % al 2,30 %. Esos mismos datos de producto son los que usan las respuestas de compra de la IA: lo explicamos en <a href="/es/blog/gpt-shopping/">qué significa ChatGPT Shopping para el e-commerce</a> y en nuestro <a href="/es/services/seo/">servicio de SEO</a>.</li>
          </ul>
          <h2>Lo que suele fallar</h2>
          <p>En casi todas las auditorías de e-commerce aparecen los mismos problemas:</p>
          <ul>
            <li><strong>Objetivos sin punto de equilibrio.</strong> La cuenta cumple su ROAS objetivo y aun así pierde dinero.</li>
            <li><strong>Todo el catálogo en un solo grupo de Performance Max.</strong> Los más vendidos se llevan el presupuesto y el resto del catálogo nunca tiene una oportunidad justa.</li>
            <li><strong>La demanda de marca contada como clientes nuevos,</strong> con lo que Performance Max parece mejor de lo que es.</li>
            <li><strong>Feed y tienda desincronizados en rebajas.</strong> El precio cambia en la web pero no en el feed, y los productos se rechazan justo los días que más importan.</li>
            <li><strong>Demasiados cambios antes de la temporada alta.</strong> Cambiar el objetivo o el presupuesto de una campaña en marcha no reinicia el aprendizaje, pero una campaña nueva o un objetivo de conversión nuevo sí, y cualquier cambio necesita uno o dos ciclos de conversión antes de poder leerlo. Lo detallamos en <a href="/es/blog/google-ads-fase-aprendizaje-black-friday-2026/">el artículo sobre la fase de aprendizaje y Black Friday</a>.</li>
            <li><strong>Ajustes que Google cambia por su cuenta.</strong> Desde el 17 de agosto de 2026, las campañas limitadas por presupuesto que superan su objetivo se reconducen hacia él (<a href="/es/blog/performance-max-bidding-change-august-2026/">qué cambió</a>). Desde el 4 de diciembre de 2026, las campañas nuevas de Performance Max usan por defecto imágenes de tus landings. Las dos cosas piden una decisión campaña por campaña.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <ul>
            <li><strong>Ingresos y margen bruto después del gasto en anuncios,</strong> frente al punto de equilibrio, no solo el ROAS de la plataforma. Cada plataforma se atribuye ventas, así que una vez al mes comparamos lo que dicen las plataformas con los pedidos reales de tu tienda.</li>
            <li><strong>Marca y sin marca, por separado.</strong></li>
            <li><strong>Ticket medio y clientes nuevos frente a recurrentes,</strong> cuando los datos de la tienda lo permiten.</li>
            <li><strong>Los mismos meses, año contra año,</strong> porque el e-commerce es estacional.</li>
            <li><strong>Cada cambio se evalúa tras dos ciclos de conversión o dos semanas,</strong> lo que sea más largo. Las funciones nuevas de Google, como AI Max, se prueban con el criterio de éxito escrito de antemano (<a href="/es/blog/como-probar-ai-max/">cómo probamos AI Max</a>).</li>
          </ul>
          <h2>Cuándo no merece la pena</h2>
          <ul>
            <li><strong>Si el tracking de compras o el feed no se pueden arreglar,</strong> más presupuesto solo agranda el problema. Lo arreglamos primero o no empezamos.</li>
            <li><strong>Performance Max en una cuenta con muy pocos pedidos</strong> tiene poco de lo que aprender. Primero Shopping estándar.</li>
            <li><strong>Meta o TikTok sin un flujo constante de anuncios nuevos.</strong> Mejor dejar el dinero en Google hasta que existan las creatividades.</li>
            <li><strong>SEO si necesitas ventas el mes que viene.</strong> LEDXpress tardó ocho meses, y eso con una cuenta de Google Ads que ya mostraba qué palabras clave convertían.</li>
            <li><strong>Los anuncios no arreglan una oferta que no compite.</strong> En Gabiona, los gastos de envío, Trusted Shops y las promociones fuera de Alemania no dependían de nosotros, así que el encargo fue sacar más con Google Ads solo y el mismo presupuesto. Antes de subir la inversión, ten claro cuáles de esos límites te afectan.</li>
          </ul>
          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales llevemos, nunca un porcentaje de tu inversión publicitaria (<a href="/es/blog/agency-pricing-honest/">por qué cobramos así</a>). La inversión en medios la pagas directamente a Google y Meta. La permanencia mínima es de tres meses y después es mes a mes. Cada canal tiene su propia página: <a href="/es/services/google-ads/">Google Ads</a>, <a href="/es/services/seo/">SEO</a> y <a href="/es/services/paid-social/">paid social</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué revisa pmax primero en las cuentas publicitarias de una tienda online?', a: 'Cuatro cosas. Si Google recibe cada compra una sola vez y con el valor real del pedido. Cuánto vale un pedido después del margen bruto y las devoluciones, que es lo que fija el ROAS de equilibrio. Si el feed de Merchant Center coincide con la tienda en precio, stock y atributos. Y cuánto del resultado viene de gente que busca tu marca. Casi todo lo que cambiamos en los primeros meses sale de esas respuestas.' },
        { q: '¿Qué ROAS es bueno para una tienda online?', a: 'No hay una cifra universal. El ROAS de equilibrio es 1 dividido entre tu margen bruto: con un margen del 35 %, los anuncios tienen que generar 2,86 veces su coste antes de ganar dinero. Fijamos los objetivos por encima de tu punto de equilibrio, tenemos en cuenta las devoluciones y separamos marca y sin marca para que la cifra no se infle con compradores que habrían comprado igualmente.' },
        { q: '¿Performance Max o Shopping estándar para una tienda online?', a: 'Depende de la cuenta. Shopping estándar da control por producto y muestra los términos de búsqueda, algo que conviene a cuentas jóvenes con pocos pedidos, feeds que aún se están arreglando o catálogos con márgenes muy distintos. Performance Max llega a más ubicaciones, pero necesita buenos datos de conversión y un feed limpio. Cuando lo usamos, excluimos la marca, la llevamos en una campaña de búsqueda aparte y agrupamos los productos por margen o categoría.' },
        { q: '¿Necesita una tienda online Meta y TikTok además de Google?', a: 'No siempre. Google llega a quien ya busca lo que vendes. Meta y TikTok pueden crear demanda, pero sus anuncios se agotan rápido, así que solo compensan si puedes aportar creatividades nuevas cada semana, con nosotros o con tu equipo. Si no, te recomendamos dejar el presupuesto en Google hasta que puedas.' },
        { q: '¿Con qué plataformas de tienda online trabajáis?', a: 'La mayor parte del trabajo se hace en Merchant Center, en las plataformas publicitarias y en tu analítica, así que la plataforma de la tienda importa menos que los datos que envía. Necesitamos un evento de compra con el valor del pedido, un feed con precios y stock actualizados, y plantillas de categoría y producto que podamos editar para el SEO.' },
        { q: '¿Cuánto cuesta pmax para una tienda online y cuánto tiempo me comprometo?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales llevemos, nunca un porcentaje de tu inversión publicitaria. Los medios los pagas directamente a Google y Meta. La permanencia mínima es de tres meses y después es mes a mes.' },
      ],
      relatedCase: { slug: 'gabionas', variant: 'is-mint', title: 'Trabajo similar — Gabiona: +27 % de ingresos en Google Ads y +33 % de ticket medio con el mismo presupuesto' },
    },
    'real-estate': {
      metaTitle: 'Marketing inmobiliario para agencias y villas | pmax',
      metaDesc: 'Cómo llevamos Google Ads, SEO y Meta para agencias inmobiliarias y marcas de villas: llamadas y consultas medidas hasta el CRM, búsqueda en cada idioma.',
      headline: <>Marketing inmobiliario<br />medido en consultas <em>reales</em>.</>,
      deck: 'Para agencias inmobiliarias, promotoras y marcas de villas cuyos compradores viven a menudo en otro país y buscan en otro idioma. Medimos llamadas y consultas hasta tu CRM, lanzamos búsqueda en el idioma de cada comprador y creamos en tu propia web las páginas que los portales no tienen. Tarifa mensual fija, nunca un porcentaje de tu inversión publicitaria.',
      stats: [
        { num: '+183 %', label: 'Clics en el número de teléfono, interanual: Unisono Luxury Homes' },
        { num: '0,8 % → 1,9 %', label: 'CTR orgánico, mismo programa' },
        { num: '34,9 → 20,2', label: 'Posición media en Google, mismo programa' },
      ],
      prose: (
        <>
          <h2>Dos públicos, dos montajes</h2>
          <p>El marketing inmobiliario casi siempre tiene que atender a dos personas a la vez. El comprador vive muchas veces fuera, investiga durante mucho tiempo y busca en su propio idioma. El propietario que se plantea vender vive aquí y quiere saber cuánto vale su casa. Usan palabras clave distintas, necesitan otra segmentación geográfica, otros formularios y otro seguimiento. Una pareja alemana que busca una casa de vacaciones y un inversor que busca rentabilidad son conversaciones distintas. Si van en la misma campaña, las diferencias se compensan y los dos salen mal atendidos. Por eso los montamos y los medimos por separado.</p>
          <h2>Lo que revisamos primero</h2>
          <ul>
            <li><strong>Qué cuenta como lead.</strong> Llamadas, clics en el número de teléfono, formularios y emails, por idioma. En inmobiliaria la conversión es muchas veces el teléfono. En <a href="/es/cases/unisono/">Unisono Luxury Homes</a>, una marca de villas en Mallorca con venta y alquiler de temporada de alta gama, el clic en el teléfono resultó ser el evento que mejor predecía una reserva, así que las campañas se construyeron en torno a él.</li>
            <li><strong>Si el lead llega al CRM con su ID de clic.</strong> Si el ID de clic de Google o Meta se guarda con el contacto, lo que pase después (una visita, una oferta, un encargo de venta, una venta) se puede devolver a las plataformas como conversión offline, con su valor real. Sin eso, las plataformas optimizan para los formularios más baratos. Lo explicamos en nuestro artículo sobre <a href="/es/blog/crm-conversion-imports/">optimizar para ingresos, no para formularios</a>.</li>
            <li><strong>La segmentación geográfica.</strong> Google Ads viene por defecto en «Presencia o interés». En una campaña local de valoraciones eso es pagar por gente de cualquier parte de España que alguna vez miró tu zona. Lo cambiamos a «Presencia» el primer día.</li>
            <li><strong>La web bajo carga.</strong> En Unisono la plataforma antigua era el mayor freno: fichas de inmuebles lentas, formularios que perdían consultas sin que nadie se diera cuenta y un selector de idioma que iba contra el usuario. Mantuvimos el diseño, cambiamos la tecnología, pusimos el teléfono visible arriba en todas las páginas y rehicimos el formulario de consulta.</li>
            <li><strong>Tu propio nombre en el buscador.</strong> Si no te anuncias con tu marca, otro puede hacerlo.</li>
          </ul>
          <h2>Compradores de fuera: en su idioma, desde donde viven</h2>
          <p>El comprador internacional busca desde casa, en su idioma, mucho antes de venir. Segmentamos por presencia los países donde vive y dejamos que la palabra clave lleve el destino. Las búsquedas en alemán como «Immobilien Mallorca kaufen» o «Finca kaufen Mallorca» tienen menos competencia que sus equivalentes en inglés, y pocas agencias las trabajan bien. Cada idioma tiene sus propias campañas, anuncios y landing pages, con hreflang para que Google muestre la versión correcta. En Unisono fueron inglés, alemán y español.</p>
          <p>Hay dos canales que valen más de lo que suele pensarse:</p>
          <ul>
            <li><strong>Microsoft Ads.</strong> El público de Bing tiende a ser mayor y con más ingresos, justo el comprador de vivienda de lujo. En la cuenta de Unisono, la rentabilidad por conversión en Microsoft Ads fue un 30-40 % mejor que en Google en varios segmentos de alquiler.</li>
            <li><strong>LinkedIn</strong>, para llegar a directivos de Alemania, Austria y Suiza que compran en el segmento de lujo del Mediterráneo. Es caro y solo tiene sentido con presupuesto para impactar varias veces al mismo público reducido. Cuándo compensa lo contamos en nuestra <a href="/es/blog/how-to-advertise-business-mallorca/">guía para anunciar un negocio en Mallorca</a>.</li>
          </ul>
          <p>Meta mantiene los inmuebles delante de quien ya ha visitado la web. TikTok no lo solemos recomendar para inmuebles de precio alto: ni el formato ni el público encajan.</p>
          <h2>Propietarios de aquí: la página de valoración</h2>
          <p>Con los vendedores, la página de valoración o de consulta hace casi todo el trabajo, y la mayoría pierde a la gente en el formulario. Las reglas con las que trabajamos están en nuestro artículo sobre <a href="/es/blog/real-estate-lead-gen/">por qué el problema es tu formulario</a>:</p>
          <ul>
            <li>Divide el formulario en pasos cortos en vez de una página larga.</li>
            <li>Primero las preguntas fáciles (tipo de inmueble, zona) y los datos de contacto al final.</li>
            <li>Muestra el progreso, para que se termine lo empezado.</li>
            <li>Usa el formulario para cualificar: plazo de venta, tipo de inmueble, rango de precio. Tendrás menos leads, y tus agentes te lo agradecerán.</li>
            <li>Que el móvil abra el teclado adecuado para el email y los números.</li>
          </ul>
          <p>Estas campañas son locales y funcionan todo el año en español, y además en alemán o inglés si tus propietarios son residentes extranjeros.</p>
          <h2>Competir con los portales</h2>
          <p>Las búsquedas inmobiliarias genéricas las dominan grandes portales con presupuestos que ninguna agencia puede igualar. No gestionamos tus anuncios en portales. Construimos a su lado el canal que es tuyo, como hicimos con Unisono: páginas pensadas para una intención concreta («alquilar una villa en Pollença con chef», no «villa Mallorca»), fichas con schema correcto, fotos reales y textos que responden a lo que el comprador pregunta de verdad, y fuera las páginas flojas. Es una partida a doce meses, y los resultados lo reflejan. En un año, el CTR orgánico de Unisono pasó del 0,8 % al 1,9 % y la posición media del 34,9 al 20,2. Los clics totales subieron poco, de 354 a 381; lo que ganó es lo que rinde cada aparición en Google. Ese mismo trabajo te hace más fácil de citar en las búsquedas con IA, de lo que se ocupa nuestro servicio de <a href="/es/services/ai-visibility/">visibilidad en IA</a>.</p>
          <h2>Presupuesto y calendario</h2>
          <p>La venta de inmuebles se anuncia todo el año, con una temporada mucho más plana que el turismo. El alquiler sigue el calendario turístico y arranca pronto en el año. La búsqueda de pago puede traer consultas a las pocas semanas de un buen montaje; el SEO se construye a lo largo de un año. Como las ventas tardan, los primeros meses los juzgamos por consultas cualificadas y visitas, y las ventas después.</p>
          <h2>Lo que suele salir mal</h2>
          <ul>
            <li><strong>Optimizar para formularios.</strong> La plataforma encuentra a quien rellena más barato. La solución son conversiones offline con valores reales, no con un valor fijo de relleno.</li>
            <li><strong>Responder tarde, o en el idioma equivocado.</strong> Una buena consulta se enfría rápido. Eso no lo arregla un anuncio, y te diremos si es ahí donde se atasca.</li>
            <li><strong>Segmentar toda España</strong>, pagando clics de gente que nunca va a comprar en tu zona.</li>
            <li><strong>Informes que confunden tras un cambio.</strong> Cuando en Unisono se unificaron los formularios de consulta, el antiguo formulario de contacto en inglés marcaba −100 %. Era un efecto del cambio en la medición, no consultas perdidas, y el informe lo explicaba. Anotamos cada cambio así para que nadie saque conclusiones equivocadas.</li>
          </ul>
          <h2>Cómo lo medimos</h2>
          <p>Cada semana: llamadas, clics en el teléfono y consultas por idioma y origen. Cada mes: leads cualificados y visitas desde tu CRM, encargos y ventas devueltos a las plataformas, coste por lead cualificado, y CTR y posición orgánicos desde Search Console. Comparamos lo que dicen las plataformas con lo que dice tu CRM. Si se separan, primero se arregla la medición. En Unisono, SEO, Google Ads, Microsoft Ads y la web funcionaban con un mismo calendario y revisión semanal, no como cuatro proyectos sueltos.</p>
          <h2>Cuándo no compensa</h2>
          <ul>
            <li>Nadie contesta el teléfono en el idioma del comprador, o las consultas esperan días.</li>
            <li>Tus inmuebles solo están en portales y la web no se puede tocar. Entonces lo primero es la web: en Unisono, ninguna campaña habría salvado una web que perdía consultas.</li>
            <li>No se registra en ningún sitio qué pasa con cada lead. Podemos lanzar anuncios, pero no optimizarlos para ventas; montar ese mínimo sería el primer paso.</li>
            <li>El presupuesto es demasiado pequeño para generar suficientes consultas de las que aprender. Nuestra <a href="/es/blog/google-ads-agency-mallorca/">guía para elegir una agencia de Google Ads en Mallorca</a> da la inversión mínima con la que trabajamos.</li>
          </ul>
          <h2>Precio y forma de trabajar</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de tu inversión publicitaria. La permanencia mínima es de tres meses; después, mes a mes. Somos Google Partner, Meta Business Partner y Microsoft Advertising Partner. Para agencias de la península, nuestra página de <a href="/es/agencia-google-ads-espana/">agencia de Google Ads en España</a> trata la búsqueda por regiones; si tienes un negocio inmobiliario en la isla y quieres todo con un solo equipo, mira <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Cómo conseguís leads para una agencia inmobiliaria?', a: 'Separamos los dos públicos. Para vendedores, una página de valoración local con un formulario corto por pasos que pregunta plazo, tipo de inmueble y precio, y segmentación por «Presencia». Para compradores, campañas de búsqueda en el idioma de cada uno, dirigidas a los países donde viven. Las llamadas y los clics en el teléfono cuentan como leads, y los leads entran en tu CRM con su ID de clic para que las plataformas aprendan cuáles acaban en visita y en venta.' },
        { q: '¿Cómo llegáis a compradores alemanes y de otros países?', a: 'Desde donde viven y en su idioma. Segmentamos sus países de origen, dejamos que la palabra clave lleve el destino («Immobilien Mallorca kaufen», «Finca kaufen Mallorca») y los anuncios en alemán llevan a páginas en alemán. También probamos Microsoft Ads, que llega a un público mayor y con más ingresos, y LinkedIn para directivos de Alemania, Austria y Suiza cuando el presupuesto lo permite.' },
        { q: '¿Puede una agencia pequeña o una marca de villas competir en Google con los grandes portales?', a: 'En las búsquedas genéricas no, y no le hace falta. Se gana en búsquedas concretas que los portales responden mal, con fichas con schema correcto, fotos reales y textos que responden al comprador, en una web rápida. En Unisono, el CTR orgánico pasó del 0,8 % al 1,9 % y la posición media del 34,9 al 20,2 en un año. Es una partida a doce meses.' },
        { q: '¿Cómo sabéis qué leads acaban en venta?', a: 'Guardamos el ID de clic de Google o Meta con cada consulta en tu CRM. Cuando un lead pasa a visita, encargo o venta, ese evento vuelve a las plataformas como conversión offline con su valor real. Cada mes cuadramos las cifras de las plataformas con tu CRM.' },
        { q: '¿Tenéis experiencia inmobiliaria en Mallorca?', a: 'Sí. Unisono Luxury Homes, una marca de villas en Mallorca con venta y alquiler de temporada de alta gama, es cliente nuestro. Llevamos su SEO, Google Ads y Microsoft Ads y rehicimos su web. Los clics en el número de teléfono subieron un 183 % interanual y el CTR orgánico un 138 %. El caso completo está en nuestra web.' },
        { q: '¿Cuánto cuesta y cuánto dura el contrato?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de la inversión publicitaria. La inversión en anuncios la pagas aparte, directamente a las plataformas. La permanencia mínima es de tres meses; después, mes a mes.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: +183 % de clics en el teléfono y +138 % de CTR orgánico — SEO, búsqueda de pago y una web nueva' },
    },
    healthcare: {
      metaTitle: 'Marketing para clínicas y servicios de cuidados | pmax',
      metaDesc: 'SEO, Google Ads y tracking con consentimiento para clínicas y servicios de cuidados. Pensado para quien busca y medido en consultas reales.',
      headline: <>Marketing para clínicas<br />y <em>cuidados</em>.</>,
      deck: 'SEO, Google Ads y tracking para clínicas privadas, consultas y servicios de cuidados en España y Alemania. Pensado para la persona que de verdad busca, para las normas sobre lo que puedes prometer y para consultas que se pueden contar.',
      stats: [
        { num: '+535 %', label: 'Impresiones orgánicas de PRIMUNDUS, últimos seis meses frente a los seis anteriores' },
        { num: '+182 %', label: 'Clics orgánicos de PRIMUNDUS, mismo periodo' },
        { num: '193', label: 'Keywords de PRIMUNDUS en la primera página de Google' },
        { num: 'Consentimiento primero', label: 'Etiquetado server-side y Consent Mode v2 antes de que una campaña gaste' },
      ],
      prose: (
        <>
          <p>El marketing sanitario suele fallar en los mismos sitios. La web está escrita para el paciente cuando quien busca es otra persona. El anuncio promete más de lo que permiten las normas. El tracking envía a las plataformas publicitarias más de lo que debería, o cuenta visitas a una página como si fueran consultas. Aquí explicamos cómo lo evitamos. Nuestro caso sanitario publicado es un proveedor alemán de cuidados 24 horas, <a href="/es/cases/primundus/">PRIMUNDUS</a>. El resto de la página es el método que aplicamos a clínicas, consultas y servicios de cuidados.</p>
          <h2>Quien busca a menudo no es el paciente</h2>
          <p>Lo más útil que aprendimos con PRIMUNDUS cambió todo el proyecto. En los cuidados 24 horas, quien busca casi nunca es la persona que necesita los cuidados. Es la hija, el marido o la sobrina que se ocupa de la logística familiar. Buscan con otras palabras, en otros momentos y con otras dudas. La web antigua hablaba al paciente. La nueva habla a la familia.</p>
          <p>Por eso, en cada cuenta sanitaria empezamos con la misma pregunta: ¿quién escribe la búsqueda y qué le preocupa? En una clínica privada puede ser el propio paciente. En cuidados de mayores, salud infantil o una segunda opinión, muchas veces no lo es. La respuesta decide la estructura de la web, el texto del anuncio y el formulario de contacto.</p>
          <h2>Qué revisamos antes de activar nada</h2>
          <ul>
            <li><strong>Qué cuenta como consulta.</strong> Llamadas, formularios, citas desde la herramienta de reservas, WhatsApp. Las listamos y nos aseguramos de que cada una se mide. En un <a href="/es/cases/centro-formacion-google-ads/">centro de formación con tres sedes</a> que asumimos, la cuenta contaba visitas a páginas como conversiones y no registraba consultas reales. En cuentas sanitarias pasa igual, y si la puja aprende de eso solo compra más visitas.</li>
            <li><strong>Qué puedes decir.</strong> La publicidad sanitaria está regulada, en España y en Alemania, y donde más aprietan las normas es en las promesas de resultados, las fotos de antes y después, los precios y los nombres de tratamientos. Cambian según el país, la región y el tratamiento. Trabajamos dentro de ellas y preguntamos quién aprueba los textos en tu equipo: no sale nada sin la aprobación de tu responsable legal o de cumplimiento.</li>
            <li><strong>Qué permiten las plataformas.</strong> Google y Meta tienen sus propias políticas sanitarias, que restringen parte de la publicidad de salud y de medicamentos y limitan la segmentación y el remarketing basados en la salud. Lo comprobamos antes de planificar un canal, no después del primer rechazo.</li>
            <li><strong>Qué envía hoy tu tracking.</strong> Qué etiquetas se disparan en qué páginas y si el nombre de una patología o un tratamiento acaba en una URL o un evento que llega a una plataforma publicitaria.</li>
            <li><strong>Quién responde.</strong> Una consulta sin respuesta durante el fin de semana es presupuesto perdido. Preguntamos cuánto tardáis en responder y quién atiende.</li>
          </ul>
          <h2>Qué canales, y por qué</h2>
          <p><strong>Casi siempre empezamos por el SEO.</strong> Las decisiones de salud se investigan, y la gente se fía más de los resultados orgánicos y las reseñas que de los anuncios. Para PRIMUNDUS eso significó una página por ciudad o zona con demanda real, en lugar de una sola página nacional. Antes investigamos la demanda ciudad por ciudad para que las páginas regionales no compitieran entre sí. Debajo iba el trabajo técnico (rastreo, indexación, enlazado interno, datos estructurados, velocidad) y una construcción de enlaces lenta y cuidadosa desde fuentes del sector sanitario y de cuidados alemán. El resto lo hicieron las señales de confianza: autores reales, reseñas reales, contenido con fecha. Google exige más a las páginas de salud, y necesita esas señales antes de recomendar una. Más sobre el enfoque en nuestra página de <a href="/es/services/seo/">SEO</a>.</p>
          <p><strong>Google Ads para tratamientos y servicios con intención clara,</strong> cuando la plataforma lo permite. Quien busca un tratamiento concreto en una ciudad concreta está listo para pedir cita. Separamos campañas de marca y genéricas para que veas qué trae pacientes nuevos. Si tienes varias sedes, cada una tiene sus propias campañas. Ver <a href="/es/services/google-ads/">Google Ads</a>.</p>
          <p><strong>Las redes sociales rara vez son nuestro primer canal en salud.</strong> La segmentación por datos de salud está restringida, y no queremos construir una audiencia que adivina una patología sensible. Para dar a conocer una clínica, para captar personal o para servicios que no giran en torno a una enfermedad, pueden funcionar. Cuando es así, lo decimos.</p>
          <p><strong>Respuestas de IA.</strong> Pacientes y familias ya preguntan a ChatGPT, Perplexity y Gemini por opciones de cuidados y proveedores. La base es la misma que en SEO: una página «Quiénes somos» con datos concretos, datos estructurados y menciones en fuentes en las que los modelos confían. Ver <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">cómo conseguir que ChatGPT mencione tu negocio</a> y nuestro servicio de <a href="/es/services/ai-visibility/">visibilidad en IA</a>.</p>
          <p><strong>Pacientes internacionales.</strong> En las clínicas de Mallorca, Google muestra a cada persona un resultado distinto según su idioma y su ubicación. Una paciente alemana en la isla ve otra lista que un paciente español. Por eso planificamos páginas y campañas por idioma. Contexto: <a href="/es/blog/posicion-google-lo-que-ve-tu-cliente/">tu posición en Google no es lo que ve tu cliente</a>.</p>
          <h2>Tracking y consentimiento</h2>
          <p>Montamos el tracking como lo describe nuestro servicio de <a href="/es/services/analytics/">analítica</a>: Google Tag Manager server-side en un subdominio tuyo, Consent Mode v2 con un banner de consentimiento correcto y APIs de conversión solo en las plataformas que de verdad usas. En cuentas sanitarias añadimos algunas reglas:</p>
          <ul>
            <li>Las conversiones llevan nombres neutros. La plataforma aprende «consulta», no el tratamiento.</li>
            <li>Ningún nombre de patología o tratamiento en URLs, nombres de eventos o parámetros que lleguen a una plataforma publicitaria.</li>
            <li>Si se envían o no datos de contacto cifrados (conversiones mejoradas) lo decidimos con tu delegado de protección de datos. Nunca está activado por defecto.</li>
            <li>La nueva configuración funciona en paralelo con la antigua antes de cambiar, y documentamos cada flujo de datos.</li>
          </ul>
          <p>Una vez al mes comparamos lo que dicen las plataformas con tu agenda de citas o tu CRM. El porqué está en nuestra <a href="/es/blog/tracking-setup-guide/">guía de configuración del tracking</a> y en el artículo sobre <a href="/es/blog/cookieless-tracking/">tracking sin cookies</a>.</p>
          <h2>Qué suele fallar</h2>
          <ul>
            <li><strong>Anuncios rechazados o limitados</strong> porque nombran un tratamiento restringido o prometen un resultado.</li>
            <li><strong>Una web que habla al lector equivocado:</strong> al paciente, cuando quien busca es la familia.</li>
            <li><strong>Una sola página nacional</strong> donde la demanda local necesita páginas locales.</li>
            <li><strong>Visitas contadas como consultas,</strong> y la puja aprende lo que no es.</li>
            <li><strong>Remarketing activado por defecto</strong> en páginas sobre patologías concretas.</li>
            <li><strong>Consultas que se responden tarde,</strong> y el marketing carga con la culpa de leads a los que nadie llamó.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p>Medimos consultas cualificadas por origen: llamadas, formularios y citas que tu equipo confirma como reales. En SEO llegan antes los indicadores adelantados. En PRIMUNDUS, en seis meses frente a los seis anteriores, las impresiones orgánicas subieron un 535 % y los clics un 182 %. La posición media mejoró 9,95 puestos, y 193 keywords llegaron a la primera página, 22 de ellas en la posición uno. Esas cifras importan porque llegan antes que las consultas, no en lugar de ellas. En Google Ads separamos marca y genéricas. Un total que crece a base de búsquedas de marca son, sobre todo, personas que te habrían encontrado igual.</p>
          <h2>Cuándo no merece la pena</h2>
          <ul>
            <li><strong>Tienes la agenda llena por recomendaciones</strong> y no puedes atender a más pacientes.</li>
            <li><strong>El tratamiento no se puede anunciar</strong> en la plataforma que tenías en mente. Entonces miramos el SEO, o te decimos que no hay un buen canal.</li>
            <li><strong>Nadie puede revisar el contenido médico.</strong> Sin la revisión de un profesional no publicamos afirmaciones de salud.</li>
            <li><strong>El presupuesto no da para búsqueda de pago</strong> en tu zona. Entonces van primero un buen perfil de empresa en Google y unas cuantas páginas locales bien hechas.</li>
          </ul>
          <h2>Trabajar con nosotros</h2>
          <p>Cobramos una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales y alcance, y nunca un porcentaje de tu inversión en medios (<a href="/es/blog/agency-pricing-honest/">por qué</a>). La permanencia mínima es de tres meses; después, mes a mes. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, y nuestro fundador, Philipp Enders, sigue llevando cuentas personalmente. Para empezar, danos acceso de lectura a Search Console, Analytics o Google Ads y te enviamos un diagnóstico de una página con tres cosas que arreglar este trimestre.</p>
        </>
      ),
      faqs: [
        { q: '¿Podéis garantizar que nuestros anuncios sanitarios se aprueben?', a: 'No. Google y Meta restringen la publicidad sanitaria, y algunos tratamientos no se pueden anunciar o necesitan una certificación previa. Revisamos las normas de la plataforma antes de planificar un canal y escribimos textos sin promesas de resultados. Tu responsable de cumplimiento los aprueba antes de publicarlos. Si un canal no está permitido para tu tratamiento, te lo decimos antes de que gastes.' },
        { q: '¿Cómo tratáis el RGPD y los datos de pacientes en el tracking?', a: 'Con etiquetado server-side en un subdominio tuyo y Consent Mode v2 con un banner de consentimiento correcto. Las conversiones tienen nombres neutros y ningún nombre de patología o tratamiento llega a las plataformas. Si se envían o no datos de contacto cifrados lo decidimos con tu delegado de protección de datos. Documentamos cada flujo de datos. No somos abogados, así que la validación legal es tuya.' },
        { q: '¿Por qué canal debería empezar una clínica privada?', a: 'Normalmente por el SEO y un buen perfil de empresa en Google, porque las decisiones de salud se investigan y la gente se fía más de los resultados orgánicos y las reseñas. Después, Google Ads para tratamientos con intención de búsqueda clara, cuando la plataforma lo permite. Las redes sociales rara vez van primero, porque la segmentación por salud está restringida.' },
        { q: '¿Quién escribe y revisa el contenido médico?', a: 'Nosotros planificamos y escribimos las páginas a partir de lo que buscan de verdad tus pacientes o sus familias. Un profesional sanitario de tu equipo revisa cada afirmación médica antes de publicarla, y las páginas llevan autor real y fecha. Sin esa revisión no publicamos afirmaciones de salud.' },
        { q: '¿Cómo medís el éxito en marketing sanitario?', a: 'Por consultas cualificadas según su origen: llamadas, formularios y citas que tu equipo confirma. Separamos marca y genéricas. En SEO seguimos además impresiones, clics y posiciones como indicadores adelantados, como en el caso PRIMUNDUS. Cada mes lo cuadramos con tu agenda o tu CRM.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de la inversión en medios. La permanencia mínima es de tres meses y luego mes a mes. La inversión en medios va aparte y la pagas directamente a Google o Meta.' },
      ],
      relatedCase: { slug: 'primundus', variant: 'is-pink', title: 'PRIMUNDUS: SEO regional, +535 % de impresiones y +182 % de clics para un servicio de cuidados 24 horas' },
    },
    renewables: {
      metaTitle: 'Marketing para placas solares, aerotermia y recarga | pmax',
      metaDesc: 'Leads para instaladores de placas solares, aerotermia y recarga: búsqueda primero, formularios que filtran, páginas por región y CRM. Tarifa fija.',
      headline: <>Leads de renovables<br />que tu equipo <em>puede cerrar</em>.</>,
      deck: 'Para instaladores y marcas que venden placas solares, baterías, aerotermia y puntos de recarga a particulares y pequeños negocios. El cliente tarda meses, pide varios presupuestos y lo primero que pregunta es por las ayudas. Montamos búsqueda, redes y seguimiento para que pagues por visitas técnicas y contratos firmados, no por formularios baratos.',
      stats: [],
      prose: (
        <>
          <h2>Para quién es esta página</h2>
          <p>Esta página es para instaladores, distribuidores y marcas regionales que venden placas solares para autoconsumo, baterías, aerotermia y puntos de recarga a particulares y pequeños negocios. Cada venta necesita una visita técnica, un presupuesto y casi siempre una ayuda o bonificación. Si vendes suministro o servicios energéticos a clientes industriales y comerciales a través de su departamento de compras, el trabajo es otro y lo explicamos en nuestra <a href="/es/industries/energy/">página de energía</a>.</p>
          <p>Para que quede claro: todavía no tenemos un caso publicado de renovables. Esta página explica cómo montamos la captación de leads para este tipo de negocio. Se basa en nuestro artículo <a href="/es/blog/solar-marketing-spain/">Marketing solar en España</a> y en dos casos con la misma mecánica: una red de distribuidores que vende estores, toldos y persianas a propietarios mediante búsqueda local (<a href="/es/cases/luxaflex/">Luxaflex</a>), y un centro de formación con varias sedes cuyo seguimiento contaba visitas a páginas como leads (<a href="/es/cases/centro-formacion-google-ads/">centro de formación</a>).</p>
          <h2>Qué cambia en renovables</h2>
          <ul>
            <li><strong>Es una compra grande y meditada.</strong> El propietario pide varios presupuestos, calcula la amortización y pregunta a los vecinos.</li>
            <li><strong>Las ayudas marcan el momento.</strong> Las ayudas cambian según la comunidad autónoma, y las bonificaciones de IBI e ICIO, según el ayuntamiento. Cuando una convocatoria se abre, se agota o cambia, la demanda se dispara o se frena, y tus páginas tienen que decir lo correcto esa misma semana.</li>
            <li><strong>No todo el que hace clic puede comprar.</strong> Quien vive de alquiler no pone placas en el tejado. En un garaje comunitario, el punto de recarga pasa por la comunidad de vecinos. Cualificar por propiedad, tejado y factura de la luz es la mitad del trabajo.</li>
            <li><strong>Tu capacidad es el límite.</strong> Las visitas técnicas y los equipos de instalación son limitados. El propietario que espera semanas a que alguien vaya a verle suele firmar con otro.</li>
            <li><strong>Cada producto tiene su temporada.</strong> Las consultas de aerotermia siguen al invierno y a la caldera que se estropea. Las de solar siguen a la factura de la luz y a las semanas de buen tiempo. El presupuesto debería moverse con ellas.</li>
            <li><strong>Compites con vendedores de leads.</strong> Comparadores y portales de leads pujan por las mismas palabras clave y venden al mismo propietario a varios instaladores.</li>
          </ul>
          <h2>Qué revisamos y montamos primero</h2>
          <ol>
            <li><strong>Qué pasa después del formulario.</strong> Cuánto se tarda en llamar al lead, quién lo cualifica y qué fases registra tu CRM: cualificado, visita agendada, presupuesto enviado, firmado, instalado. Si no hay CRM, lo mínimo es un pipeline compartido con esas fases.</li>
            <li><strong>Qué cuentan las cuentas como conversión.</strong> En el centro de formación, las visitas a páginas contaban como leads, así que Smart Bidding compraba visitas. En renovables, lo habitual es que cualquier formulario cuente igual, incluidos inquilinos y curiosos.</li>
            <li><strong>De dónde llegan los leads y dónde instalas.</strong> Comprobamos que la segmentación geográfica llegue a personas que están <em>en</em> tu zona de servicio, no solo a quien muestra interés por ella, y que esa zona coincida con donde trabajan tus equipos.</li>
            <li><strong>Qué pregunta la landing page.</strong> ¿Una sola página nacional de «presupuesto gratis» o páginas por región que empiezan por la ayuda que aplica? ¿Hay algún filtro antes del formulario?</li>
            <li><strong>Llamadas.</strong> Muchos propietarios prefieren llamar a rellenar un formulario. Las llamadas cuentan como leads, con su resultado, en lugar de quedarse fuera de los números.</li>
          </ol>
          <h2>Canales, y por qué está cada uno</h2>
          <p><strong>Primero, la búsqueda de Google.</strong> Quien escribe «instalador placas solares» más su pueblo, o «precio aerotermia», está más avanzado que quien hace scroll en redes. En nuestro artículo sobre solar defendemos que la mayoría de instaladores carga demasiado presupuesto en Meta y debería probar lo contrario. Separamos campañas por región y producto y mencionamos la ayuda que aplica en el anuncio, cuando las políticas lo permiten. Más en nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a> y, para España en concreto, en <a href="/es/agencia-google-ads-espana/">Google Ads en España</a>.</p>
          <p><strong>Búsqueda local y Perfil de Empresa de Google.</strong> A los instaladores se les encuentra «cerca de mí». En Luxaflex, el cambio llegó con una capa de palabras clave hiperlocales asociada al distribuidor más cercano, con anuncios, landing pages y stock del distribuidor siempre alineados. La misma lógica sirve para instaladores con varias sedes o con instaladores colaboradores.</p>
          <p><strong>Meta, con filtro.</strong> Meta trae leads solares baratos y muchos sin cualificar. Tiene sentido para alcance, para remarketing durante una decisión larga y para vídeos que explican cómo funciona la instalación, pero solo con un cuestionario corto antes del formulario: tipo de tejado, factura mensual de la luz y si la vivienda es suya. Quien lo termina merece una llamada. Quien no, le ahorra una a tu equipo. Mira <a href="/es/services/paid-social/">paid social</a>.</p>
          <p><strong>Performance Max, más adelante.</strong> En una cuenta de captación de leads, PMax encuentra lo que premie la señal de conversión. Si le das formularios sin filtrar, encuentra los formularios más baratos. Solo lo activamos cuando la señal es un lead cualificado o una visita agendada.</p>
          <p><strong>Respuestas de IA y reseñas.</strong> «¿Qué instalador de placas solares de confianza hay cerca de mí?» es una pregunta que la gente ya hace a ChatGPT y a Gemini. Las reseñas, unos datos coherentes en los directorios y páginas claras sobre qué instalas y dónde deciden si te nombran. Revisamos qué dicen esos motores con crunchjunkie, el rastreador de citas en IA que Philipp cofundó. Mira <a href="/es/services/ai-visibility/">visibilidad en IA</a>.</p>
          <h2>Medir una decisión que tarda meses</h2>
          <ul>
            <li>Guardamos el ID de clic al enviar el formulario o al entrar la llamada, y lo almacenamos con el lead.</li>
            <li>Devolvemos las fases a Google y Meta como conversiones offline: cualificado, visita agendada, firmado. Un contrato firmado lleva como valor el margen esperado de la instalación, no un valor de relleno.</li>
            <li>Google solo acepta conversiones importadas dentro de una ventana limitada tras el clic. Como la decisión tarda meses, pujamos por «visita agendada» o «cualificado», que ocurren en semanas, e importamos los contratos firmados para los informes.</li>
            <li>El etiquetado del lado del servidor y Consent Mode hacen que lleguen los datos que puedes recoger legalmente.</li>
          </ul>
          <p>El método completo está en <a href="/es/blog/crm-conversion-imports/">Deja de optimizar para formularios</a> y en nuestro <a href="/es/services/analytics/">servicio de analítica</a>.</p>
          <h2>Qué sale mal, y cómo lo resolvemos</h2>
          <ul>
            <li><strong>Los leads baratos desbordan al equipo comercial.</strong> El embudo típico de «presupuesto solar gratis» manda a tu equipo detrás de gente que nunca iba a comprar. El cuestionario, las pujas por leads cualificados y una conversación honesta sobre que el número de leads baja antes de que suba la calidad resuelven casi todo.</li>
            <li><strong>Una ayuda cambia de un día para otro.</strong> Las páginas siguen prometiendo una ayuda que ya no existe. Tenemos el texto de las ayudas de cada región en un solo sitio y lo revisamos en cuanto se anuncia o cambia una convocatoria.</li>
            <li><strong>Leads de fuera de tu zona.</strong> Se arregla con la configuración de ubicación y preguntando el código postal al principio del formulario.</li>
            <li><strong>La agenda se llena.</strong> Ajustamos el presupuesto a tu capacidad de visitas y pausamos regiones cuando los equipos están completos, en lugar de comprar leads que se enfrían. En Luxaflex, mantener las ofertas alineadas con lo que cada distribuidor podía servir cerró más ventas que cualquier ajuste de pujas.</li>
            <li><strong>Las reseñas van por detrás.</strong> Pocas reseñas perjudican tanto en el mapa local como en las respuestas de IA. Pedir una reseña a cada cliente tras la instalación es lo más barato que existe.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p>Coste por lead cualificado, por visita técnica y por contrato firmado, por región y canal. El porcentaje de leads que pasa la cualificación. El tiempo desde el lead hasta la primera llamada. La tasa de cierre por origen, para que compares nuestros leads con los comprados y las recomendaciones en igualdad de condiciones. Informamos cada mes y repasamos los números con tu responsable comercial.</p>
          <h2>Cuándo no compensa</h2>
          <ul>
            <li><strong>Tienes la agenda llena para meses.</strong> No compres más leads. Guarda el presupuesto o sube los precios.</li>
            <li><strong>Nadie puede devolver la llamada a un lead nuevo en uno o dos días.</strong> Arregla eso primero. No cuesta nada y rinde más que cualquier cambio de campaña.</li>
            <li><strong>Tu presupuesto en anuncios es pequeño al lado de nuestra tarifa.</strong> Una cuenta bien montada que gestiones tú puede salirte mejor, y te lo diremos.</li>
            <li><strong>Los leads comprados ya te dan un coste por contrato que te convence.</strong> Quédatelos. Solo añadiríamos canales que mejoren esa cifra.</li>
          </ul>
          <h2>Cómo trabajamos</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales gestionemos, nunca un porcentaje de tu inversión en medios. Permanencia mínima de tres meses y después mes a mes. Philipp Enders, nuestro fundador, sigue llevando cuentas personalmente: quien está en tus llamadas es quien cambia las campañas. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, trabaja en español, inglés y alemán y está en Calvià, Mallorca.</p>
        </>
      ),
      faqs: [
        { q: '¿Google Ads o Meta: qué funciona mejor para leads solares?', a: 'Normalmente la búsqueda de Google, porque quien busca un instalador en su pueblo está más avanzado que quien está en redes. Meta sigue teniendo su papel para alcance, remarketing y vídeos explicativos durante una decisión larga, pero solo con un cuestionario corto antes del formulario (tipo de tejado, factura de la luz, propiedad). En nuestro artículo sobre solar recomendamos a la mayoría de instaladores probar a pasar presupuesto de Meta a Google.' },
        { q: '¿Cómo evitáis los leads malos de placas solares y aerotermia?', a: 'Con tres cosas: un cuestionario corto antes del formulario, segmentación geográfica limitada a personas que están en tu zona de servicio y pujas por leads cualificados o visitas agendadas en lugar de formularios sin filtrar. El número de leads suele bajar antes de que suba la calidad, y te lo decimos desde el principio.' },
        { q: '¿Cómo medís el marketing cuando un propietario tarda meses en decidir?', a: 'Guardamos el ID de clic con cada lead y devolvemos las fases del CRM a Google y Meta como conversiones offline: cualificado, visita agendada, firmado, con el margen esperado de la instalación como valor. Como Google solo acepta importaciones dentro de una ventana limitada tras el clic, pujamos por las fases anteriores e importamos los contratos firmados para los informes.' },
        { q: '¿Habéis trabajado antes con empresas de renovables?', a: 'Nuestro caso publicado de energía es el de una utility B2B y está en nuestra página de energía. De instaladores que venden a particulares todavía no tenemos un caso publicado. El método de esta página sale de nuestro artículo sobre solar y de casos con la misma mecánica: Luxaflex, búsqueda local para una red de distribuidores de protección solar, y un centro de formación con varias sedes cuyo seguimiento rehicimos en torno a solicitudes reales.' },
        { q: '¿Trabajáis también con comercializadoras que venden a empresas?', a: 'Sí. Es otro trabajo, centrado en departamentos de compras, ventanas de contrato y lenguaje regulado, y lo explicamos en nuestra página de energía.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales gestionemos, nunca un porcentaje de tu inversión en medios. Permanencia mínima de tres meses y después mes a mes.' },
      ],
      relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'La misma mecánica — red de distribuidores Luxaflex: búsqueda local para el hogar, −93 % de coste por lead' },
    },
    boating: {
      metaTitle: 'Marketing para chárter y alquiler de barcos | pmax',
      metaDesc: 'Cómo llevamos Google, Meta y TikTok para chárter, alquiler de barcos y brokers: presupuesto según la temporada, una campaña por idioma, consultas medidas.',
      headline: <>Marketing náutico,<br />planificado por <em>temporada</em>.</>,
      deck: 'Para empresas de chárter, excursiones en barco, alquiler de embarcaciones y brokers en el Mediterráneo. Los chárter de una semana se deciden meses antes de embarcar, los clientes llegan de muchos países y muchas reservas se cierran por teléfono o por email. Planificamos el presupuesto según tu temporada, lanzamos una campaña por idioma y seguimos cada consulta hasta la reserva confirmada.',
      stats: [
        { num: '4', label: 'Fases del año de chárter que planificamos: reserva anticipada, reserva principal, última hora y semanas de borde' },
        { num: 'ES · DE · EN · CA', label: 'Idiomas en los que escribimos, gestionamos e informamos' },
        { num: '0 %', label: 'De tu inversión publicitaria como honorarios' },
      ],
      prose: (
        <>
          <h2>Tres negocios distintos</h2>
          <p>Bajo «náutica» caben negocios que se comportan de forma muy distinta en internet, y así los tratamos.</p>
          <ul>
            <li><strong>Excursiones y alquiler de barcos.</strong> Decisiones cortas. Algunos reservan antes del viaje, muchos ya en la isla. Visual, de impulso, fuerte en vídeo corto y en búsquedas hechas cerca de la fecha y cerca del puerto.</li>
            <li><strong>Chárter semanal, con tripulación o sin patrón.</strong> Mucha antelación, mucho valor por reserva, clientes en el extranjero. El camino suele ser consulta, oferta y reserva por email o teléfono, así que las plataformas solo ven el primer paso si no les devolvemos el resto.</li>
            <li><strong>Brokerage.</strong> Muy pocos leads, cada uno vale mucho, con un ciclo largo. Se parece más a la inmobiliaria que al turismo y lo llevamos como nuestras <a href="/es/industries/real-estate/">cuentas inmobiliarias</a>: primero el CRM, conversiones offline, búsqueda en el idioma del comprador.</li>
          </ul>
          <p>Las marinas y los servicios náuticos se parecen más a un negocio de servicios local; nuestra <a href="/es/blog/google-ads-mallorca/">guía de Google Ads en Mallorca</a> explica ese montaje.</p>
          <h2>Lo que revisamos primero</h2>
          <ul>
            <li><strong>Qué cuenta como conversión.</strong> Un formulario de consulta, una llamada, un clic en el email, una reserva confirmada con su importe. Medio día en barco y una semana en un yate con tripulación no son la misma conversión, y la cuenta tiene que saberlo.</li>
            <li><strong>Si vuelven las reservas confirmadas.</strong> Si usas un sistema de reservas de chárter o un CRM, comprobamos qué puede devolver a Google y a Meta y si el ID de clic se guarda con cada consulta para poder casarlo después con la reserva. El método está en nuestro artículo sobre <a href="/es/blog/crm-conversion-imports/">optimizar para ingresos, no para formularios</a>.</li>
            <li><strong>Cuánto tarda una consulta en llegar a una persona.</strong> Las consultas de alto valor se enfrían rápido. Si una consulta nueva pasa un día en la bandeja de entrada, eso es lo primero que se arregla, antes de subir un euro de presupuesto.</li>
            <li><strong>Segmentación geográfica.</strong> El ajuste por defecto de Google, «Presencia o interés», enseña los anuncios a cualquiera que alguna vez se interesó por tu zona. Las campañas de excursiones para quien está en la isla van con «Presencia»; las de antes del viaje se dirigen a los países de origen de los clientes.</li>
            <li><strong>Tu propio nombre.</strong> Quien te encuentra en un portal suele buscar luego tu nombre. Si no te anuncias con él, otro puede llevarse ese clic.</li>
          </ul>
          <h2>El año del chárter tiene cuatro fases</h2>
          <p>Una temporada de chárter no es una sola campaña. Tiene cuatro fases, cada una con su público, sus creatividades y su forma de pujar, como explicamos en nuestro artículo sobre <a href="/es/blog/yachting-marketing/">marketing para una empresa de chárter</a>:</p>
          <ul>
            <li><strong>Reserva anticipada</strong>, en otoño: clientes que cierran el año siguiente, a menudo repetidores.</li>
            <li><strong>Reserva principal</strong>, del invierno a la primavera: cuando decide la mayoría.</li>
            <li><strong>Última hora</strong>, a principios de verano: semanas sueltas que se venden por fecha y precio.</li>
            <li><strong>Semanas de borde</strong>, al principio y al final de la temporada: los huecos que hay que llenar.</li>
          </ul>
          <p>Las excursiones y el alquiler funcionan con una versión más corta. La notoriedad arranca en febrero, dirigida a gente que está planeando el viaje, y las creatividades se preparan en enero. En temporada, los anuncios siguen a la disponibilidad: las fechas completas dejan de recibir presupuesto y las creatividades dicen cuándo quedan los últimos días libres. En temporada alta los anuncios se encarecen en todas las plataformas, otra razón para crear audiencias pronto.</p>
          <h2>Idiomas y mercados</h2>
          <p>Los clientes de chárter vienen de toda Europa y de más lejos. Una sola campaña en inglés se pierde a la mayoría. Montamos una campaña por idioma, con palabras clave, anuncios y landing pages en ese idioma, y damos el coste por consulta por idioma y por mes.</p>
          <p>Trabajamos en español, alemán, inglés y catalán. La estructura de la cuenta no es el límite: para <a href="/es/cases/imero/">IMERO</a>, un cliente SaaS, gestionamos 11 idiomas en paralelo. El límite es el texto. Si muchos de tus clientes son franceses, italianos o neerlandeses, acordamos contigo quién escribe de forma nativa para ese mercado antes de invertir en él. Los anuncios traducidos a máquina son por donde se escapa el presupuesto multilingüe.</p>
          <h2>Remarketing para una decisión larga</h2>
          <p>Un cliente de chárter mira tus barcos, se va, compara y vuelve semanas después. Las ventanas de remarketing por defecto de las plataformas son más cortas que esa decisión, así que las alargamos, con límites de frecuencia para que nadie vea el mismo anuncio cada día. Las audiencias se separan según hasta dónde llegó cada uno: vio un barco, empezó una consulta, recibió una oferta, ya navegó contigo. Los antiguos clientes reciben emails y tienen su propia audiencia en Meta, para que la siguiente reserva llegue directa.</p>
          <h2>Primero la marca, después la búsqueda</h2>
          <p>La mayoría de las empresas de chárter gasta de más en búsqueda de Google y de menos en construir marca. El chárter es una compra meditada: el cliente tiene que conocerte antes de buscar, así que parte del presupuesto va pronto en el año a Meta y a vídeo.</p>
          <p>En excursiones, el vídeo corto suele ser el canal más fuerte. Con <a href="/es/blog/tiktok-ads-mallorca-tourism/">Boat Escape Mallorca</a>, una empresa de chárter de Palma con excursiones de día, salidas al atardecer y alquiler privado, empezamos con TikTok orgánico: salidas reales, pasajeros reales, costa real. Solo cuando algunos vídeos habían conseguido tiempo de visualización de verdad pusimos Spark Ads detrás de esos vídeos, de febrero a octubre. TikTok necesita vídeo constante y una presencia que no se corte en invierno. Sin eso, el dinero rinde más en otro sitio.</p>
          <h2>Portales y agentes</h2>
          <p>No gestionamos tus anuncios en portales de chárter. Los portales y los agentes aportan volumen; tu web y las búsquedas de tu nombre son donde te quedas el margen. Nuestro trabajo es que reservar directo sea tan fácil como en el portal: disponibilidad y precios (o precios «desde») en la página, un formulario de consulta corto y el teléfono visible en todas las páginas, en el idioma del cliente.</p>
          <h2>Lo que suele salir mal</h2>
          <ul>
            <li><strong>Una campaña para todo el año.</strong> El presupuesto cae en la fase equivocada.</li>
            <li><strong>Solo en inglés.</strong> La mayor parte de la demanda europea está en otros idiomas.</li>
            <li><strong>Todas las consultas valen lo mismo.</strong> La plataforma encuentra consultas baratas de medio día e ignora los chárter semanales. Un valor por tipo de consulta y las reservas confirmadas devueltas lo corrigen.</li>
            <li><strong>Invertir en semanas completas.</strong></li>
            <li><strong>Contestar tarde.</strong> Ninguna campaña sobrevive a una consulta que espera un día.</li>
            <li><strong>TikTok solo en verano.</strong> El algoritmo no tiene memoria; cada temporada empieza de cero.</li>
          </ul>
          <h2>Cómo lo medimos</h2>
          <p>Reservas confirmadas e ingresos por reservas según tu sistema de reservas o tu CRM, no según las plataformas. Además: consultas por idioma, tipo de barco y fase, coste por reserva confirmada, cuántas reservas llegan directas y cuántas por portales y, si lo compartes, cuánto esperan las consultas una respuesta. Cada mes cuadramos las cifras de las plataformas con las tuyas; si se separan, primero se arregla la medición.</p>
          <h2>Cuándo no compensa</h2>
          <ul>
            <li>La flota está completa con portales y agentes y no quedan semanas para vender directo.</li>
            <li>No hay fotos ni vídeos reales de tus barcos y salidas.</li>
            <li>Nadie puede contestar rápido en el idioma del cliente.</li>
            <li>El presupuesto solo llega para unas semanas de verano, o es demasiado pequeño para generar suficientes consultas de las que aprender. Nuestra <a href="/es/blog/google-ads-agency-mallorca/">guía para elegir una agencia de Google Ads en Mallorca</a> da la inversión mínima con la que trabajamos.</li>
          </ul>
          <h2>Precio y forma de trabajar</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de tu inversión publicitaria, así que no tenemos ningún motivo para subir el gasto en julio si las reservas no lo justifican. La permanencia mínima es de tres meses; después, mes a mes. Somos Google Partner, Meta Business Partner y Microsoft Advertising Partner. Si tienes una empresa náutica en Mallorca y quieres búsqueda, redes y SEO con un solo equipo, mira nuestra página de <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Cuándo debería empezar a anunciarse una empresa de chárter para el verano?', a: 'Antes de lo que suele hacerse. El chárter semanal sigue cuatro fases: reserva anticipada en otoño, reserva principal del invierno a la primavera, última hora a principios de verano y semanas de borde al principio y al final de la temporada. En excursiones, la notoriedad arranca en febrero y se prepara en enero. En temporada, el presupuesto sigue a la disponibilidad.' },
        { q: '¿A qué idiomas y países debería dirigirse una empresa de chárter?', a: 'A los de tus clientes, cada uno en su idioma, con su propia campaña y sus landing pages. Trabajamos en español, alemán, inglés y catalán; para otros mercados acordamos contigo textos nativos antes de invertir. Las campañas de antes del viaje se dirigen a los países de origen y las de excursiones para quien está en la isla usan «Presencia».' },
        { q: '¿Qué funciona mejor para el chárter, Google Ads o Meta?', a: 'Los dos, para cosas distintas. La búsqueda de Google capta a quien ya está buscando, también tu propio nombre. Meta y el vídeo corto construyen la marca meses antes de que se busque, y ahí es donde la mayoría de empresas de chárter se queda corta. En excursiones, TikTok puede ser el canal más fuerte si puedes producir vídeo con regularidad.' },
        { q: '¿Cómo medís las consultas que acaban en reserva por email o por teléfono?', a: 'Contamos como conversiones las llamadas, los clics en el email y los formularios, guardamos el ID de clic con cada consulta y devolvemos a Google y a Meta las reservas confirmadas con su importe, desde tu sistema de reservas o tu CRM. Cada mes cuadramos las cifras de las plataformas con las tuyas.' },
        { q: '¿Seguimos usando los portales de chárter?', a: 'Sí, por el volumen que aportan. No gestionamos anuncios en portales. Hacemos que reservar directo sea tan fácil como en el portal, con disponibilidad, precios, un formulario corto y el teléfono visible, y protegemos las búsquedas de tu nombre para que quien te encuentre en un portal pueda reservar directo.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de la inversión publicitaria. La inversión en anuncios la pagas aparte, directamente a las plataformas. La permanencia mínima es de tres meses; después, mes a mes.' },
      ],
    },
    hr: {
      metaTitle: 'Marketing para HR tech y recruiting: LinkedIn y CRM | pmax',
      metaDesc: 'LinkedIn, Google y Meta para software de RR. HH., consultoras de selección y empresas que contratan a escala. Medido hasta la venta o la contratación.',
      headline: <>RR. HH. y recruiting,<br />medidos en <em>ventas y contrataciones</em>.</>,
      deck: 'Para empresas de software de RR. HH., consultoras de selección y empresas con muchas vacantes. LinkedIn donde está el comprador o el candidato, Google donde busca, y un tracking que sigue cada lead hasta tu CRM o tu software de selección.',
      stats: [
        { num: 'SAL, no MQL', label: 'De lo que aprende una campaña B2B, devuelto desde tu CRM' },
        { num: 'ID de clic → CRM', label: 'Guardado con cada lead o candidatura, para poder atribuir resultados' },
        { num: 'Tarifa fija', label: 'Nunca un porcentaje de tu inversión en medios' },
      ],
      prose: (
        <>
          <p>Bajo «marketing de RR. HH.» se esconden dos trabajos que tienen poco en común. Uno es <strong>vender a RR. HH.</strong>: software de recursos humanos, nóminas o control horario, o consultoras de selección que buscan empresas cliente. Es captación de leads B2B, con varias personas que deciden y un ciclo de venta. El otro es <strong>contratar</strong>: una empresa que cubre vacantes. Es marketing de reclutamiento dirigido a candidatos, medido en candidaturas y contrataciones. Los trabajamos de forma distinta, así que aquí los separamos.</p>
          <p>Todavía no tenemos un caso de RR. HH. publicado. Lo que sigue es el método B2B y de LinkedIn de los trabajos que sí hemos publicado, aplicado a RR. HH.</p>
          <h2>Qué revisamos primero</h2>
          <p><strong>Si vendes a RR. HH.:</strong></p>
          <ul>
            <li><strong>Quién compra, descrito de forma que LinkedIn pueda segmentarlo.</strong> «Responsables de RR. HH.» no es una audiencia. «Directores de personas en empresas medianas de España y Alemania» sí lo es. Necesitamos cargos, seniority, tamaño de empresa, sector y zona antes de montar una campaña. La lista completa está en nuestra <a href="/es/blog/linkedin-ads-b2b-spain/">guía de LinkedIn Ads B2B en España</a>.</li>
            <li><strong>Qué pasa después del formulario.</strong> Quién llama al lead, en cuánto tiempo y qué considera aceptado tu equipo comercial.</li>
            <li><strong>Si tu CRM puede guardar el ID de clic.</strong> Sin él no puedes decir a las plataformas qué leads acabaron en venta.</li>
          </ul>
          <p><strong>Si estás contratando:</strong></p>
          <ul>
            <li><strong>Qué puestos, y cuántas contrataciones al año.</strong> Un solo puesto directivo es trabajo para un headhunter o un portal de empleo, no para un programa de anuncios.</li>
            <li><strong>Dónde llegan las candidaturas.</strong> Casi todos los programas de selección (ATS) funcionan en otro dominio. Si la página de empleo y el ATS no tienen tracking entre dominios, todas las candidaturas parecen venir de tu propia web. Ver <a href="/es/blog/ga4-mistakes/">los fallos de GA4 que corregimos en cada cliente nuevo</a>.</li>
            <li><strong>Qué es una candidatura cualificada.</strong> Pasa el primer filtro, llega a entrevista o termina en contratación. Lo acordamos con quien hace la criba.</li>
          </ul>
          <h2>Qué canales, y por qué</h2>
          <p><strong>Vender a RR. HH.: primero LinkedIn, con Google al lado.</strong> La segmentación de LinkedIn usa lo que cada miembro declara: cargo, seniority, tamaño de empresa, sector. Por eso llega a quien decide en RR. HH. con más precisión que otras plataformas. Separamos campañas de notoriedad, consideración y conversión, cada una con su audiencia y su formato. Si una fundadora o un directivo publica en LinkedIn, merece la pena probar Thought Leader Ads (publicaciones personales promocionadas). La estructura está en nuestro <a href="/es/blog/b2b-linkedin-playbook/">playbook B2B de LinkedIn</a>.</p>
          <p>Google Search funciona en paralelo para quien ya está buscando: «software de nóminas», «control horario empresas», «Zeiterfassung». Para una <a href="/es/cases/empresa-energetica/">empresa energética B2B</a> llevamos Google Ads, Bing, LinkedIn y Xing como un solo programa. En su testimonio, el equipo de marketing del cliente destacó el análisis de audiencias que lo sostenía.</p>
          <p><strong>Contratar: depende de dónde estén los candidatos.</strong> Para puestos de oficina y perfiles técnicos funcionan LinkedIn y Google con búsquedas de puesto y ciudad. Para puestos cuyos candidatos apenas usan LinkedIn (cuidados, hostelería, logística, oficios), Meta suele ser mejor sitio para encontrarlos. Los anuncios de empleo tienen sus propias normas: las plataformas limitan cómo se pueden segmentar, y las ofertas tienen que cumplir la normativa contra la discriminación de cada país. Revisamos las dos cosas antes de lanzar y trabajamos dentro de ellas, con la aprobación de tu equipo de RR. HH. o legal.</p>
          <p><strong>El employer branding</strong> apoya ambos trabajos y se mide por la calidad de las candidaturas, no por los seguidores.</p>
          <h2>Un ejemplo del método en LinkedIn: campañas por fases</h2>
          <p>En una campaña de LinkedIn para un <a href="/es/cases/inversor-capital-riesgo/">inversor de capital riesgo alemán</a>, un proyecto que dirigió nuestro fundador en 2020, antes de fundar pmax, el objetivo eran inscripciones a eventos solo con invitación. Duró seis semanas en tres fases. La primera llegó a fundadores, CTO y CEO, más las listas propias del cliente. La segunda volvió a impactar a quien había visto la mitad o tres cuartas partes del vídeo. La tercera fue solo a los espectadores más implicados. El CTR de la fase de conversión terminó un 250 % por encima del de la fase de notoriedad. Las campañas de software de RR. HH. y de reclutamiento necesitan la misma lógica, porque casi nadie actúa con el primer anuncio. Estrechar la audiencia paso a paso evita gastar la segunda mitad del presupuesto en quien ya ha dicho que no.</p>
          <h2>Seguir cada lead hasta la venta o la contratación</h2>
          <p>El ID de clic (gclid en Google, li_fat_id en LinkedIn, fbclid en Meta) se recoge al enviar el formulario y se guarda en tu CRM o ATS. Después, las etapas que importan vuelven a las plataformas con valores reales: en B2B, MQL, SAL, oportunidad y venta cerrada; en contratación, candidatura cualificada, entrevista y contratación. La plataforma deja de perseguir formularios baratos y busca personas parecidas a tus mejores leads. Cómo funciona: <a href="/es/blog/crm-conversion-imports/">deja de optimizar para formularios</a>.</p>
          <p>Debajo está la base de siempre: etiquetado server-side, Consent Mode v2 y la Conversions API de LinkedIn donde uses LinkedIn (ver <a href="/es/services/analytics/">analítica y tracking</a>). Los datos de las candidaturas se quedan en tu ATS. A la plataforma solo llegan el evento y el ID de clic.</p>
          <h2>Qué suele fallar</h2>
          <ul>
            <li><strong>Objetivo equivocado en LinkedIn.</strong> «Visitas al sitio web» enseña a la plataforma a buscar gente que hace clic, no gente que pide información.</li>
            <li><strong>Audiencias demasiado amplias.</strong> «Profesionales de RR. HH. en España» incluye estudiantes, asistentes y consultoras de selección que compiten contigo.</li>
            <li><strong>Un mismo anuncio para todos.</strong> La audiencia fría necesita contexto; la templada, un siguiente paso claro y sencillo.</li>
            <li><strong>Optimizar para formularios.</strong> Sube el volumen, pero los leads son más pequeños, más junior y compran menos.</li>
            <li><strong>Gente buscando empleo en las campañas de producto.</strong> Una campaña de búsqueda para software de RR. HH. también capta «empleo RR. HH.». Los términos de empleo van como palabras clave negativas.</li>
            <li><strong>El tracking se rompe al cambiar de dominio,</strong> y nadie sabe qué canal trajo la contratación.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p><strong>Vender a RR. HH.:</strong> medimos leads aceptados por ventas, oportunidades y valor de pipeline por canal, y el coste por oportunidad en lugar del coste por lead. Un MQL cumple los criterios de marketing, por ejemplo un formulario completado. Un SAL es un lead que tu equipo comercial ha revisado y aceptado. Optimizamos hacia SAL o etapas posteriores, porque eso cambia qué campañas merecen más presupuesto.</p>
          <p><strong>Contratar:</strong> medimos candidaturas cualificadas, entrevistas y contrataciones por canal y puesto, sacadas de tu ATS. Una vez al mes cuadramos las cifras de las plataformas con tu CRM o tu ATS.</p>
          <h2>Cuándo no merece la pena</h2>
          <ul>
            <li><strong>Contratas a pocas personas al año.</strong> Un portal de empleo o un headhunter sale más barato que montar una campaña.</li>
            <li><strong>Tu ticket es demasiado bajo para LinkedIn.</strong> LinkedIn cuesta más por lead que la mayoría de plataformas. En nuestra <a href="/es/blog/linkedin-ads-b2b-spain/">guía de LinkedIn</a> explicamos cuándo salen las cuentas. Si no salen, empezamos por Google Search.</li>
            <li><strong>Nadie responde en menos de un día.</strong> Los leads de pago se enfrían rápido.</li>
            <li><strong>Tu CRM o tu ATS no pueden devolver datos.</strong> Podemos lanzar campañas igualmente, pero optimizarán para formularios, y te lo decimos claramente.</li>
          </ul>
          <h2>Trabajar con nosotros</h2>
          <p>Cobramos una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales y alcance, y nunca un porcentaje de tu inversión en medios (<a href="/es/blog/agency-pricing-honest/">por qué</a>). La permanencia mínima es de tres meses; después, mes a mes. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, y nuestro fundador, Philipp Enders, sigue llevando cuentas personalmente. Para empezar, danos acceso de lectura a tus cuentas publicitarias y te enviamos un diagnóstico de una página con tres cosas que arreglar este trimestre.</p>
        </>
      ),
      faqs: [
        { q: '¿Es LinkedIn el canal adecuado para marketing de HR tech?', a: 'Normalmente sí, como canal principal. Su segmentación usa cargo, seniority, tamaño de empresa y sector declarados por cada miembro, así que llega con precisión a quien dirige RR. HH. o personas. Lo combinamos con Google Search para quien ya busca una herramienta. Si tu ticket es bajo, el coste por lead de LinkedIn puede no compensar, y entonces empezamos por Google.' },
        { q: '¿Qué diferencia hay entre un MQL y un SAL, y por qué importa?', a: 'Un MQL (marketing qualified lead) cumple los criterios de marketing, como un formulario completado. Un SAL (sales accepted lead) es uno que tu equipo comercial ha revisado y aceptado. Optimizar hacia SAL o etapas posteriores cambia a qué campañas va el presupuesto, porque los formularios baratos a menudo nunca acaban en venta.' },
        { q: '¿Podéis llevar anuncios de empleo para nuestras vacantes?', a: 'Sí, cuando el volumen lo justifica. LinkedIn y Google funcionan para puestos de oficina y perfiles técnicos, y Meta puede llegar a candidatos que apenas usan LinkedIn. Los anuncios de empleo tienen sus propias normas de plataforma y legales, que revisamos antes de lanzar y respetamos, con la aprobación de tu equipo de RR. HH. o legal. Para una o dos contrataciones al año, un portal de empleo o un headhunter suele salir más barato.' },
        { q: '¿Cómo seguís a leads o candidatos hasta la venta o la contratación?', a: 'Recogemos el ID de clic al enviar el formulario y lo guardamos en tu CRM o ATS. Las etapas que importan (SAL, oportunidad, venta, o candidatura cualificada, entrevista, contratación) vuelven a las plataformas con valores reales. Configuramos el tracking entre tu página de empleo y el ATS para que cada candidatura conserve su origen.' },
        { q: '¿Cuándo no merece la pena el marketing de pago para RR. HH. o reclutamiento?', a: 'Cuando contratas a pocas personas al año, cuando tu ticket es demasiado bajo para lo que cuesta LinkedIn, cuando nadie responde a los leads en menos de un día o cuando tu CRM o tu ATS no pueden devolver datos. En esos casos te lo decimos y proponemos algo más barato.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de la inversión en medios. La permanencia mínima es de tres meses y luego mes a mes. La inversión en medios va aparte y la pagas directamente a LinkedIn, Google o Meta.' },
      ],
    },
    retail: {
      metaTitle: 'Marketing para retail y franquicias: Google Ads local | pmax',
      metaDesc: 'Google Ads local para tiendas, showrooms y franquicias: llamadas y formularios como leads, campañas por ubicación y ofertas alineadas con cada tienda.',
      headline: <>Retail y franquicias,<br />con marketing <em>local</em>.</>,
      deck: 'Para tiendas, negocios con showroom y redes de franquicias cuyos clientes buscan cerca y después llaman, envían una consulta o se acercan. Montamos la cuenta alrededor de las ubicaciones, contamos los leads que de verdad llegan a una tienda y mantenemos alineados los anuncios, las landings y lo que cada ubicación puede ofrecer. Tarifa mensual fija, nunca un porcentaje de tu inversión publicitaria.',
      stats: [
        { num: '−93 %', label: 'Coste por lead, formularios y llamadas juntos: red de franquicias Luxaflex®, en tres años' },
        { num: '+3.191 %', label: 'Solicitudes de contacto mensuales en la misma red y el mismo periodo' },
        { num: '+184 %', label: 'Visitas a showrooms en toda la red de distribuidores' },
        { num: '0 %', label: 'De tu inversión publicitaria como honorarios' },
      ],
      prose: (
        <>
          <h2>Para quién es</h2>
          <p>Para negocios con varias ubicaciones físicas en los que la venta se cierra en la tienda, en el showroom o por teléfono: cadenas de tiendas, redes de distribuidores y franquicias, y showrooms que venden producto a medida. Nuestro caso de retail es la <a href="/es/cases/luxaflex/">red de franquicias de Luxaflex®</a> (estores, toldos y persianas), con más de 60 franquiciados. Ya habían probado el paid search sin que les saliera rentable. Tres años después de reconstruirlo, el coste por lead había bajado un 93 %, las solicitudes de contacto mensuales habían subido un 3.191 % y las visitas a showrooms en toda la red, un 184 %. Usamos la misma estructura por ubicación en otros negocios con varias sedes, como un <a href="/es/cases/centro-formacion-google-ads/">centro de formación con tres sedes</a> que consiguió 2,2 veces más leads con el mismo presupuesto.</p>
          <p>Si vendes sobre todo online, empieza por nuestra página de <a href="/es/industries/ecommerce/">e-commerce</a>. Philipp Enders, fundador de pmax, sigue llevando cuentas en persona. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner.</p>
          <h2>Lo que preguntamos antes de tocar los anuncios</h2>
          <p>Con Luxaflex, las primeras semanas no se notaron en la cuenta. Nos sentamos con cada franquiciado para entender cómo trabajaba: fabricación y plazos de entrega, margen bruto por familia de producto, promociones y qué quiere el cliente típico cuando coge el teléfono. Solo entonces elegimos canales, y la respuesta no fue «más canales», sino paid search bien hecho, orientado a leads que los distribuidores pudieran atender.</p>
          <p>En cualquier negocio con varias ubicaciones necesitamos primero respuesta a cuatro preguntas:</p>
          <ul>
            <li>¿Qué ubicaciones pueden atender más clientes y cuáles ya están al límite?</li>
            <li>¿Cuánto tiene que valer un lead o una visita en cada ubicación para que la publicidad compense?</li>
            <li>¿Qué cuenta como lead real: un formulario, una llamada, una cita reservada, una visita? Las páginas vistas, no.</li>
            <li>¿Quién contesta el teléfono y sigue las consultas, y con qué rapidez?</li>
          </ul>
          <h2>Cómo se estructura la cuenta</h2>
          <ul>
            <li><strong>Cuatro capas de palabras clave.</strong> La marca, defendida con presupuesto limitado. Términos genéricos de producto. Búsquedas hiperlocales con el nombre de la ciudad o «cerca de mí», asignadas a la ubicación más próxima. Y campañas de oferta ligadas a lo que cada ubicación tiene en stock y puede entregar. Así estaba montada la cuenta de Luxaflex.</li>
            <li><strong>Campañas por ubicación.</strong> En el centro de formación, una campaña de marca y otra genérica por sede, para que presupuesto, pujas y anuncios sigan la demanda local en lugar de una media entre tres ciudades. Una campaña nacional sin lógica de ubicación, que se había llevado cerca de una cuarta parte del presupuesto anual a unos 570 € por conversión, se apagó, igual que una sede fuera de la zona principal.</li>
            <li><strong>Presupuesto según potencial, no por costumbre.</strong> Las ubicaciones con más demanda y capacidad libre reciben más. Repartir a partes iguales financia las zonas más débiles.</li>
            <li><strong>Una sola cuenta para toda la red.</strong> La red de Luxaflex funcionó con la misma cuenta de Google Ads durante los tres años, lo que mantiene coordinados presupuestos y ofertas entre ubicaciones.</li>
            <li><strong>Estacionalidad por producto y territorio.</strong> Los toldos se venden en primavera, las persianas en otoño y los estores todo el año, con picos regionales. Planificamos el ritmo de presupuesto y los anuncios por familia de producto y territorio de franquicia, con antelación.</li>
            <li><strong>Una página y un Perfil de Empresa por ubicación.</strong> Los resultados locales dependen de dónde y en qué idioma busca la gente, así que cada ubicación necesita su propia landing y un Perfil de Empresa de Google cuidado. Por qué tu informe de posiciones no coincide con lo que ve tu cliente lo explicamos en <a href="/es/blog/posicion-google-lo-que-ve-tu-cliente/">este artículo</a>.</li>
          </ul>
          <h2>Medir lo que pasa en la tienda</h2>
          <p>Lo difícil del marketing para retail físico es que la venta suele ocurrir donde las plataformas no ven. Usamos, de más a menos fiable:</p>
          <ol>
            <li><strong>Llamadas y formularios como conversiones, con valor.</strong> En Luxaflex el coste por lead cuenta ambos. En el centro de formación, la configuración anterior contaba páginas vistas como conversiones y se perdía consultas reales; eso se corrigió antes de tocar ninguna puja.</li>
            <li><strong>Importaciones offline.</strong> Si un CRM, un sistema de reservas o la caja registran qué consultas acabaron en venta, se lo devolvemos a Google con el importe, para que las pujas aprendan qué leads se convierten en clientes. Cómo funciona: <a href="/es/blog/crm-conversion-imports/">optimizar para ingresos, no para formularios</a>.</li>
            <li><strong>Visitas a tienda como conversión en Google Ads,</strong> cuando Google las ofrece para la cuenta. Son modeladas, así que las leemos como tendencia, no como recuento.</li>
            <li><strong>Ofertas o códigos canjeables solo en tienda,</strong> si la caja puede registrarlos.</li>
          </ol>
          <p>El etiquetado del lado del servidor mantiene la parte online de esos datos a pesar de los banners de consentimiento y los bloqueadores. La configuración está en nuestro <a href="/es/services/analytics/">servicio de analítica</a>.</p>
          <h2>Local Inventory Ads: cuándo merecen la pena</h2>
          <p>Los Local Inventory Ads muestran productos disponibles en una tienda cercana. Necesitan un feed de productos por tienda y datos de stock actualizados con la frecuencia suficiente para que el anuncio nunca prometa algo que no está en la estantería. Para tiendas con producto estándar y un sistema de stock fiable, vale la pena probarlos. Con producto a medida, como el de Luxaflex, no hay stock en estantería que enseñar, y el objetivo correcto son las consultas y las citas en el showroom.</p>
          <h2>Otros canales, cuando encajan</h2>
          <p>En decoración y otras compras que se planifican durante semanas, el retargeting en YouTube, Pinterest y display, limitado a la zona de cada showroom y con la dirección de la tienda en la creatividad, mantiene la ubicación presente mientras la gente planifica (<a href="/es/blog/pinterest-ads-home-interiors-local-2026/">para quién funcionan los Pinterest Ads</a>). Meta puede dirigirse al entorno de cada ubicación con una misma biblioteca de creatividades. Las dos cosas van después de que la búsqueda funcione, y solo si hay creatividades. Más en nuestra página de <a href="/es/services/paid-social/">paid social</a>.</p>
          <h2>Lo que suele fallar</h2>
          <ul>
            <li><strong>Ofertas que no coinciden con la realidad.</strong> Si un anuncio promete un 20 % en persianas exteriores este fin de semana, la landing tiene que decir lo mismo, el distribuidor tiene que tener el producto y quien coge el teléfono tiene que saberlo. Con Luxaflex, las reuniones semanales con los franquiciados lo mantenían alineado, y eso cerró más ventas que cualquier cambio de pujas.</li>
            <li><strong>Páginas vistas contadas como conversiones,</strong> con lo que el algoritmo compra más páginas vistas.</li>
            <li><strong>Campañas nacionales sin lógica de ubicación,</strong> que gastan en gente que no puede llegar a ninguna tienda.</li>
            <li><strong>El mismo presupuesto para todas las ubicaciones,</strong> tengan el potencial que tengan.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p>Coste por lead y volumen de leads por ubicación, sumando formularios y llamadas. Valor de conversión cuando se conoce el importe de la venta. Los mismos meses, año contra año, porque la demanda local es estacional: los resultados del centro de formación comparan marzo a julio de 2026 con los mismos meses de 2025, con un gasto casi idéntico. Cada mes nos hacemos la misma pregunta: ¿ha recibido cada ubicación clientes que podía atender, a un coste que puede asumir?</p>
          <h2>Cuándo no merece la pena</h2>
          <ul>
            <li><strong>Si las llamadas no se contestan o las consultas esperan días,</strong> más leads cuestan más y no venden nada. Primero, el seguimiento.</li>
            <li><strong>Si las ubicaciones no pueden cumplir las ofertas de los anuncios,</strong> las campañas centrales generan quejas, no ventas.</li>
            <li><strong>Para una sola tienda con una zona de influencia pequeña,</strong> un Perfil de Empresa bien cuidado y una buena página de la tienda pueden dar más que el paid search.</li>
          </ul>
          <h2>Cuánto cuesta</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales llevemos, nunca un porcentaje de tu inversión publicitaria (<a href="/es/blog/agency-pricing-honest/">por qué cobramos así</a>). La inversión en medios la pagas directamente a Google y Meta. La permanencia mínima es de tres meses y después es mes a mes. Cada canal tiene su página: <a href="/es/services/google-ads/">Google Ads</a>, <a href="/es/services/seo/">SEO</a> y <a href="/es/services/paid-social/">paid social</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué configura pmax primero en una red de franquicias o un negocio con varias tiendas?', a: 'Antes de cambiar los anuncios entendemos cómo trabaja cada ubicación: capacidad, plazos de entrega, margen por familia de producto, promociones y quién atiende las consultas. Después definimos qué cuenta como lead real (formularios y llamadas, no páginas vistas), lo medimos con valor y montamos las campañas por ubicación y en cuatro capas de palabras clave: marca, genérica, hiperlocal y de oferta.' },
        { q: '¿Cómo medís si los anuncios online llevan gente a la tienda?', a: 'De más a menos fiable: llamadas y formularios como conversiones con valor; importaciones offline, cuando un CRM, un sistema de reservas o la caja registran qué consultas compraron; visitas a tienda como conversión cuando Google las ofrece, leídas como tendencia porque son modeladas; y ofertas o códigos que solo se canjean en tienda.' },
        { q: '¿Merecen la pena los Local Inventory Ads para una tienda?', a: 'Para tiendas con producto estándar y datos de stock que se actualizan de forma fiable por tienda, vale la pena probarlos. Muestran productos disponibles cerca, así que un stock erróneo manda a la gente a una estantería vacía. Con producto a medida no hay stock que enseñar, y el mejor objetivo son las consultas y las citas en el showroom.' },
        { q: '¿Cómo repartís el presupuesto entre ubicaciones?', a: 'Según potencial, no por costumbre. Las ubicaciones con más demanda y capacidad libre reciben más; repartir a partes iguales financia las zonas más débiles. Cada ubicación tiene sus propias campañas de marca y genéricas, y las campañas sin lógica de ubicación o las sedes fuera de la zona principal se apagan si no compensan.' },
        { q: '¿Cómo mantenéis alineados a franquiciados y central con las ofertas?', a: 'Con coordinación periódica. En la red de Luxaflex era semanal, para que cada oferta dijera lo mismo en el anuncio, en la landing y por teléfono, y el distribuidor tuviera el producto disponible. Esa coordinación cerró más ventas que cualquier cambio de pujas.' },
        { q: '¿Cuánto cuesta pmax para un negocio con varias ubicaciones y cuánto tiempo me comprometo?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales llevemos, nunca un porcentaje de tu inversión publicitaria. Los medios los pagas directamente a Google y Meta. La permanencia mínima es de tres meses y después es mes a mes.' },
      ],
      relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'Trabajo similar — red de franquicias Luxaflex: −93 % de coste por lead, +3.191 % de solicitudes de contacto mensuales' },
    },
    automotive: {
      metaTitle: 'Marketing para concesionarios: Google Ads y Meta | pmax',
      metaDesc: 'Google Ads, Meta y SEO local para grupos de concesionarios y marcas de coches. Campañas por sede, anuncios según tu stock y consultas hasta la venta.',
      headline: <>Marketing de automoción<br />para <em>concesionarios y marcas</em>.</>,
      deck: 'Para grupos de concesionarios, concesionarios independientes y de vehículos de ocasión, y marcas con campañas de notoriedad. Búsqueda local para cada exposición, anuncios que siguen a tu stock y consultas que puedes seguir hasta la prueba de conducción o la venta.',
      stats: [
        { num: '+9,4 %', label: 'Aumento estimado del recuerdo publicitario, campaña de marca en Meta para Jaguar Land Rover, dirigida por nuestro fundador en 2020, antes de pmax' },
        { num: '−68 %', label: 'Coste por visita a la landing page, misma campaña' },
        { num: 'Por sede', label: 'Campañas de marca y genéricas para cada exposición, no una campaña nacional para todo' },
      ],
      prose: (
        <>
          <p>El marketing de automoción son dos trabajos. <strong>El marketing de marca</strong> para fabricantes e importadores busca que un modelo quede en la cabeza de quien comprará coche en uno o dos años, y se mide en recuerdo y consideración. <strong>El marketing de concesionario</strong> busca llenar la exposición y la agenda: consultas, pruebas de conducción, tasaciones para entregar el coche usado y ventas, sede a sede. Muchos concesionarios tienen además un tercer trabajo: <strong>mover el stock de ocasión</strong>, que cambia cada semana.</p>
          <p>Nuestro único caso de automoción es la campaña de marca que verás más abajo, un proyecto de 2020 que dirigió nuestro fundador antes de fundar pmax. La parte de concesionarios sale de trabajos con varias sedes en otros sectores: una red de distribuidores franquiciados y un centro de formación con varias sedes. Ambos tienen la misma estructura que un grupo de concesionarios: una marca, varias sedes, demanda local y un stock distinto en cada una.</p>
          <h2>Qué revisamos primero</h2>
          <ul>
            <li><strong>Qué cuenta como lead.</strong> Llamadas, formularios, reservas de prueba de conducción, solicitudes de tasación, WhatsApp. Lo listamos todo y comprobamos que cada acción se mide, no solo el formulario. En una cuenta de alquiler de lujo que llevamos, los clics en el número de teléfono resultaron ser lo que mejor predecía una reserva. En la venta de coches, el teléfono también suele ser el canal principal.</li>
            <li><strong>Dónde acaban los leads.</strong> En un CRM o en el sistema de gestión del concesionario, y si el lead conserva su origen al llegar.</li>
            <li><strong>Cómo están montadas las sedes.</strong> Una cuenta o varias, presupuesto compartido o separado, y si tus sedes pujan entre sí, o contra el fabricante, por los mismos términos de marca.</li>
            <li><strong>Lo que ya pagas a los portales.</strong> Los concesionarios ya pagan por consultas a portales como coches.net, AutoScout24 o mobile.de. Tus propios anuncios tienen que mejorar ese coste por consulta; si no, no tiene sentido lanzarlos.</li>
          </ul>
          <h2>Qué canales, y por qué</h2>
          <p><strong>Google Search, montado por sede.</strong> La gente busca un modelo, un concesionario o un servicio cerca de casa. Para la <a href="/es/cases/luxaflex/">red de distribuidores de Luxaflex</a> creamos cuatro capas de palabras clave: marca (protegida, con presupuesto limitado), producto genérico, términos hiperlocales asignados al distribuidor más cercano y ofertas ligadas al stock de cada uno. En un <a href="/es/cases/centro-formacion-google-ads/">centro de formación con varias sedes</a> sustituimos una campaña nacional para todo por una campaña de marca y otra genérica por sede, para que presupuesto y pujas siguieran la demanda local. Un grupo de concesionarios necesita la misma estructura. Más en nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a>.</p>
          <p><strong>Un perfil de empresa en Google para cada exposición,</strong> con el horario correcto de ventas y taller, y reseñas reales. Es lo que aparece en los resultados locales y en Maps.</p>
          <p><strong>Meta para stock, ofertas y la zona de influencia.</strong> Funciona para vehículos de ocasión, llegadas de modelos nuevos y ofertas con fecha límite, dirigido a la zona que cada exposición puede atender.</p>
          <p><strong>Campañas de marca a escala de fabricante.</strong> Meta y YouTube llegan a la gente mucho antes de que busque. Solo compensan si se miden bien (más abajo).</p>
          <h2>Anuncios, stock y exposición, al mismo ritmo</h2>
          <p>Lo más útil del trabajo con Luxaflex no fue un cambio de pujas. Fue la coordinación semanal con los distribuidores. Cuando un anuncio prometía una oferta, la landing decía lo mismo, el producto estaba disponible y quien cogía el teléfono lo sabía. Según el caso, eso cerró más ventas que cualquier ajuste de pujas.</p>
          <p>Para un concesionario significa tres cosas: los coches vendidos salen rápido de los anuncios, las ofertas caducadas se retiran el mismo día en que terminan, y el equipo de ventas sabe qué está activo antes de que suene el teléfono.</p>
          <h2>Medir pruebas de conducción y ventas</h2>
          <p>Montamos el tracking como lo describe nuestro servicio de <a href="/es/services/analytics/">analítica</a>: etiquetado server-side, Consent Mode v2 y APIs de conversión en las plataformas que usas. Además:</p>
          <ul>
            <li><strong>Cada tipo de lead es una conversión propia</strong> con su valor. Reservar una prueba de conducción no vale lo mismo que descargar un catálogo.</li>
            <li><strong>El ID de clic se guarda con el lead</strong> en tu CRM o sistema de gestión. Las pruebas que se hicieron y los coches vendidos vuelven a Google y Meta, para que la puja aprenda de las ventas y no de los formularios. Hasta dónde se llega depende de lo que tu sistema pueda exportar. Ver <a href="/es/blog/crm-conversion-imports/">deja de optimizar para formularios</a>.</li>
            <li><strong>Una vez al mes cuadramos</strong> lo que dicen las plataformas con tus cifras de venta.</li>
          </ul>
          <h2>Medir bien las campañas de marca</h2>
          <p>El caso de nuestro archivo es una campaña de marca en Meta para <a href="/es/cases/automocion/">Jaguar Land Rover</a>, en Facebook e Instagram de abril a noviembre de 2020. La dirigió nuestro fundador, Philipp Enders, antes de fundar pmax. La métrica principal fue el recuerdo publicitario, cuánta gente recuerda el anuncio, con el coste por visita a la landing como control de eficiencia. Cada audiencia y formato se probó contra un grupo de control para que el resultado fuera defendible. Se probaron formatos, opciones de puja y audiencias, y el presupuesto siguió al recuerdo más barato. Al final quedó en torno a 60/40 a favor de Facebook. En ocho meses, el recuerdo publicitario estimado subió un 9,4 %, el coste por aumento estimado de recuerdo bajó un 8,5 % y el coste por visita a la landing, un 68 %.</p>
          <p>La lección para cualquier presupuesto de marca: decide qué vas a medir antes de empezar y mídelo contra un grupo de control. El alcance y las impresiones solo dicen que el dinero se gastó, no que alguien recuerde el anuncio.</p>
          <h2>Qué suele fallar</h2>
          <ul>
            <li><strong>Una campaña nacional para todas las sedes,</strong> que diluye las diferencias entre ellas. En el centro de formación, la campaña nacional se llevaba cerca de una cuarta parte del presupuesto a unos 570 € por conversión.</li>
            <li><strong>Concesionarios pujando entre sí</strong> por los mismos términos de marca y modelo.</li>
            <li><strong>Búsquedas de taller, recambios y empleo en campañas de venta.</strong> Esas intenciones necesitan palabras clave negativas o páginas propias.</li>
            <li><strong>Anuncios de coches ya vendidos</strong> y de ofertas que ya terminaron.</li>
            <li><strong>Formularios contados como éxito</strong> mientras nadie comprueba quién compró un coche.</li>
            <li><strong>Presupuestos de marca juzgados por clics,</strong> cuando una campaña de marca no está hecha para generar clics.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p><strong>Concesionarios:</strong> consultas cualificadas y pruebas de conducción por sede y canal, coste por prueba y, cuando se devuelven las ventas, coste por venta. Separamos marca y genéricas, porque las búsquedas de tu propio concesionario se habrían producido igual en su mayoría.</p>
          <p><strong>Marcas:</strong> recuerdo publicitario y consideración frente a un grupo de control, junto con métricas de eficiencia como el coste por visita a la landing.</p>
          <h2>Cuándo no merece la pena</h2>
          <ul>
            <li><strong>Un estudio de brand lift para un solo concesionario.</strong> El presupuesto suele ser demasiado pequeño para un resultado fiable. Mejor medir consultas.</li>
            <li><strong>El stock es escaso</strong> o rota más rápido de lo que se actualizan los anuncios.</li>
            <li><strong>Los portales ya te dan suficientes consultas</strong> a menor coste del que tendrían tus propios anuncios.</li>
            <li><strong>Nadie llama a los leads el mismo día.</strong> Las consultas de pago se enfrían rápido.</li>
          </ul>
          <h2>Trabajar con nosotros</h2>
          <p>Cobramos una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales, sedes y alcance, y nunca un porcentaje de tu inversión en medios (<a href="/es/blog/agency-pricing-honest/">por qué</a>). La permanencia mínima es de tres meses; después, mes a mes. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, y nuestro fundador, Philipp Enders, sigue llevando cuentas personalmente. Para empezar, danos acceso de lectura a tus cuentas publicitarias y te enviamos un diagnóstico de una página con tres cosas que arreglar este trimestre.</p>
        </>
      ),
      faqs: [
        { q: '¿Cómo lleváis Google Ads para un grupo de concesionarios con varias sedes?', a: 'Con campañas de marca y genéricas para cada exposición en lugar de una nacional, para que presupuestos y pujas sigan la demanda local. Protegemos los términos de marca con un presupuesto limitado, asignamos las búsquedas locales a la sede más cercana y ligamos las ofertas al stock real de cada una. Cada sede tiene su propio perfil de empresa en Google.' },
        { q: '¿Cómo medís pruebas de conducción y ventas que vienen de anuncios online?', a: 'Cada tipo de lead (llamada, formulario, reserva de prueba, solicitud de tasación) se mide como conversión propia con su valor. Guardamos el ID de clic con el lead en tu CRM o sistema de gestión. Las pruebas realizadas y los coches vendidos vuelven a Google y Meta, para que la puja aprenda de las ventas. Hasta dónde se llega depende de lo que tu sistema pueda exportar.' },
        { q: '¿Qué es un estudio de brand lift y cuándo compensa?', a: 'Compara a quienes vieron tu campaña con un grupo de control que no la vio y mide diferencias en recuerdo publicitario, notoriedad o consideración. Compensa con presupuestos de fabricante o importador. Para un solo concesionario, el presupuesto suele ser demasiado pequeño para un resultado fiable, así que medimos consultas y pruebas de conducción.' },
        { q: '¿Deberían anunciarse los concesionarios en Meta?', a: 'Sí, para vehículos de ocasión, modelos nuevos y ofertas con fecha límite, dirigido a la zona de cada exposición. Meta llega a la gente antes de que busque. Eso sí, los anuncios tienen que seguir al stock: los coches vendidos y las ofertas caducadas se retiran rápido.' },
        { q: '¿Tenéis clientes de automoción?', a: 'Nuestro caso de automoción es una campaña de marca en Meta para Jaguar Land Rover, con un aumento estimado del 9,4 % en el recuerdo publicitario: un proyecto que dirigió nuestro fundador en 2020, antes de fundar pmax. Nuestro método para concesionarios viene de trabajos con varias sedes en otros sectores, entre ellos una red de distribuidores franquiciados en la que coordinábamos cada semana anuncios, landings y stock. En la primera llamada te decimos cómo se aplica a tu grupo.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa fija mensual, normalmente entre 1.500 y 5.000 € según canales, sedes y alcance, nunca un porcentaje de la inversión en medios. La permanencia mínima es de tres meses y luego mes a mes. La inversión en medios va aparte y la pagas directamente a Google o Meta.' },
      ],
      relatedCase: { slug: 'automotive', variant: 'is-slate', title: 'Jaguar Land Rover: +9,4 % de recuerdo publicitario estimado en Meta (proyecto de 2020, dirigido por nuestro fundador antes de fundar pmax)' },
    },
    energy: {
      metaTitle: 'Marketing B2B para comercializadoras de energía | pmax',
      metaDesc: 'Google Ads, LinkedIn y SEO para comercializadoras que venden a empresas. Seguimiento con CRM para ciclos largos. Tarifa fija, nunca un % del gasto.',
      headline: <>Marketing energético<br />para <em>empresas</em>.</>,
      deck: 'Para comercializadoras, utilities y empresas de servicios energéticos que venden a otras empresas. Decisiones lentas, el departamento de compras en la mesa, un lenguaje regulado y, al final, un contrato. Gestionamos búsqueda, LinkedIn y SEO como un solo programa, y lo medimos por los contratos que firma tu equipo comercial, no por descargas de whitepapers.',
      stats: [
        { num: '+52 %', label: 'Conversiones de paid search para una utility B2B' },
        { num: '+31 %', label: 'Impresiones orgánicas interanuales, mismo programa' },
        { num: '+24,4 %', label: 'Posición media de ranking, mismo programa' },
      ],
      prose: (
        <>
          <h2>Para quién es esta página</h2>
          <p>Esta página es para empresas que venden electricidad, gas o servicios energéticos a otras empresas: comercializadoras con clientes industriales y comerciales, utilities con una división de empresas y compañías de servicios energéticos que venden eficiencia, flexibilidad o autoconsumo a los responsables de operaciones. Si vendes placas solares, aerotermia o puntos de recarga a particulares y pequeños negocios, el trabajo es muy distinto y lo explicamos en nuestra <a href="/es/industries/renewables/">página de renovables</a>.</p>
          <p>Nuestro caso publicado en energía es el de una utility alemana cotizada que suministra electricidad y gas natural a clientes industriales. Allí gestionamos Google Ads, Microsoft Ads, LinkedIn y Xing junto a un programa SEO largo. Casi todo lo que sigue sale de esa cuenta y de cómo montamos el seguimiento de leads en cada cliente B2B.</p>
          <h2>Qué cambia al vender energía a empresas</h2>
          <ul>
            <li><strong>Compra un grupo, no una persona.</strong> Compras, finanzas, el responsable de operaciones o de energía y, a veces, un consultor o bróker externo. Cada uno busca cosas distintas, y casi nunca es la misma persona la que rellena el formulario.</li>
            <li><strong>El momento lo marca el contrato, no la campaña.</strong> Una empresa normalmente solo puede cambiar cuando vence su contrato o se abre una licitación. Durante casi todo el año, casi todo tu mercado no puede comprarte, por bueno que sea el anuncio.</li>
            <li><strong>El lenguaje está regulado.</strong> Cualquier afirmación sobre precio, ahorro u origen renovable pasa por legal o compliance. En la utility, incluso el tipo de comunicación correcto con el cliente podía considerarse incorrecto, y cada cambio esperaba aprobación.</li>
            <li><strong>Desde fuera, el producto parece igual.</strong> La electricidad es electricidad. Lo que diferencia es el tipo de contrato, el servicio, el origen de la energía y lo bien que lo expliques.</li>
            <li><strong>Poco volumen de búsqueda, pero valioso.</strong> Unas pocas decenas de búsquedas de las empresas adecuadas valen más que miles de clics de hogares que buscan una tarifa más barata.</li>
          </ul>
          <h2>Qué revisamos y montamos primero</h2>
          <ol>
            <li><strong>Qué es un buen lead.</strong> Nos sentamos con ventas y acordamos las fases del CRM, por ejemplo solicitud, cualificado, oferta enviada y contrato firmado, y quién marca cada una. Si esas fases aún no existen, las definimos antes de tocar las campañas.</li>
            <li><strong>Qué cuentan hoy las cuentas.</strong> Descargas de whitepapers, altas en la newsletter y visitas a páginas suelen contarse como conversiones al lado de las solicitudes reales. En nuestro <a href="/es/cases/centro-formacion-google-ads/">caso del centro de formación</a> la cuenta contaba visitas a páginas como conversiones, y Smart Bidding compraba más y más visitas. Dejamos solo las acciones que significan negocio.</li>
            <li><strong>A quién estás pagando.</strong> Leemos los términos de búsqueda. Las búsquedas genéricas de energía atraen a hogares, estudiantes y gente buscando empleo. Las empresas buscan de otra manera. Las palabras clave negativas y las concordancias más estrictas van antes de cualquier subida de presupuesto.</li>
            <li><strong>Cómo se aprueban los cambios.</strong> Vemos quién aprueba textos, landing pages y seguimiento, y cuánto tarda. Así el plan avanza al ritmo al que tu organización puede moverse de verdad, no al de nuestras recomendaciones.</li>
          </ol>
          <h2>Canales, y por qué está cada uno</h2>
          <p><strong>Google Ads y Microsoft Ads</strong> llegan al comprador que ya está buscando: contratos de luz para empresas, apoyo en licitaciones, un tipo de contrato concreto. En la utility gestionamos los dos. Muchos ordenadores de oficina buscan desde Edge, donde Bing viene por defecto, así que Microsoft Ads compensa más a menudo en B2B que en consumo. Más en nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a>.</p>
          <p><strong>LinkedIn</strong> llega al grupo de compra antes de que se abra la ventana del contrato; en la utility también usamos Xing. Segmentar por función, nivel jerárquico, sector y tamaño de empresa es lo que te permite llegar al responsable de energía y no a toda la plantilla. La responsable de marketing del cliente lo resumió así: «Philipp realizó un análisis de audiencia muy deliberado y pudimos generar algunos leads muy interesantes». Los formatos están en nuestro <a href="/es/blog/b2b-linkedin-playbook/">playbook de LinkedIn B2B</a>; si el coste por lead encaja con el valor de tus contratos, en <a href="/es/blog/linkedin-ads-b2b-spain/">LinkedIn Ads para B2B en España</a>.</p>
          <p><strong>SEO y contenido</strong> responden a lo que el comprador investiga antes de hablar con nadie: en qué se diferencian un precio fijo, uno indexado y una compra por tramos, qué necesita una licitación, cómo funcionan las garantías de origen. En la utility empezamos por lo técnico y fuimos sumando contenido a medida que crecía la confianza, tema a tema. <a href="/es/cases/preo/">PREO</a> muestra la misma idea en otro nicho B2B: contenido que explica la categoría antes de vender. Mira nuestro <a href="/es/services/seo/">servicio de SEO</a>.</p>
          <p><strong>Pago y orgánico como un solo presupuesto.</strong> En la cuenta de la utility, al menos un 5 % de las conversiones se solapaban entre búsqueda de pago y orgánica. Informamos de las dos juntas, para que veas dónde los anuncios traen compradores nuevos y dónde pagas clics que habrías tenido igual.</p>
          <p>Meta y display rara vez se ganan un sitio con compradores de energía para empresas. Como mucho, los usamos para retargeting.</p>
          <h2>Medir una decisión que dura más que una cookie</h2>
          <p>Una cookie de seguimiento puesta desde el navegador a menudo dura solo unos días (lo explicamos en nuestro artículo sobre <a href="/es/blog/cookieless-tracking/">tracking sin cookies</a>). Un contrato firmado meses después del primer clic es invisible para el seguimiento estándar. Por eso:</p>
          <ul>
            <li>guardamos el ID de clic de Google, Microsoft o LinkedIn al enviar el formulario y lo almacenamos en tu CRM;</li>
            <li>devolvemos las fases del CRM a las plataformas como conversiones offline, con valores según el margen esperado del contrato, no según el consumo;</li>
            <li>montamos etiquetado del lado del servidor y Consent Mode, para que lleguen los datos que puedes recoger legalmente.</li>
          </ul>
          <p>Hay un detalle que muchas guías se saltan. Google solo acepta conversiones importadas dentro de una ventana limitada después del clic, mucho más corta que un ciclo de venta de energía. Por eso pujamos por una fase anterior que cae dentro de esa ventana, normalmente «cualificado por ventas», e importamos los contratos firmados para los informes. El método completo está en <a href="/es/blog/crm-conversion-imports/">Deja de optimizar para formularios</a> y en nuestro <a href="/es/services/analytics/">servicio de analítica</a>. El seguimiento nuevo funciona unas semanas en paralelo con el antiguo antes de cambiar nada.</p>
          <h2>Qué sale mal, y cómo lo resolvemos</h2>
          <ul>
            <li><strong>Los leads bajan cuando las descargas dejan de contar.</strong> Es lo esperado, y los que quedan valen más. Se lo decimos a dirección antes del cambio, no después.</li>
            <li><strong>Los cambios se quedan atascados en aprobación.</strong> Entregamos los cambios listos para aprobar, con el texto de compliance ya redactado y agrupados. Para las semanas en que se mueven los precios mayoristas y el mensaje tiene que cambiar rápido, acordamos de antemano variantes de anuncio ya aprobadas.</li>
            <li><strong>Ventas no actualiza el CRM.</strong> Sin fase no hay señal. Una persona responsable en tu equipo y un repaso semanal corto de los leads abiertos arreglan casi todo.</li>
            <li><strong>Muy pocos contratos para aprender.</strong> Con un puñado de cierres por trimestre, Smart Bidding no tiene con qué trabajar. Mantenemos la cuenta sencilla, pujamos por la fase cualificada y ganamos volumen antes de añadir automatización.</li>
          </ul>
          <h2>Cómo medimos el éxito</h2>
          <p>Las cifras principales son leads cualificados por ventas, valor del pipeline y coste por lead cualificado, por canal. Los contratos firmados también cuentan, indicando el desfase, porque llegan mucho después del gasto. Las primeras señales son la visibilidad en las búsquedas que importan, términos de búsqueda más limpios y el solapamiento entre pago y orgánico. Informamos cada mes y repasamos los números con tu responsable comercial.</p>
          <p>En la utility, a lo largo del programa: impresiones orgánicas +31 % interanual, posición media de ranking +24,4 %, tasa de rebote −15 % y conversiones de paid search +52 %. Primero despacio, luego de forma constante. <a href="/es/cases/empresa-energetica/">Lee el caso de la utility</a>.</p>
          <h2>Respuestas de IA</h2>
          <p>Los compradores técnicos ya preguntan a ChatGPT, Perplexity o Gemini por una lista corta de proveedores. Con crunchjunkie, el rastreador de citas en IA que Philipp cofundó, revisamos qué dicen de ti y qué páginas citan. La solución suele ser el mismo trabajo de contenido de arriba: páginas claras y citables sobre los tipos de contrato y los sectores que atiendes. Mira <a href="/es/services/ai-visibility/">visibilidad en IA</a>.</p>
          <h2>Cuándo no compensa</h2>
          <ul>
            <li><strong>Casi todo el negocio nuevo llega por consultores o licitaciones a las que te invitan.</strong> Invierte en esas relaciones y deja la búsqueda pequeña, para que te encuentren cuando un comprador te investiga.</li>
            <li><strong>No hay forma de vincular un resultado del CRM a los anuncios.</strong> Arregla eso primero, o la publicidad optimizará para descargas.</li>
            <li><strong>Necesitas contratos firmados en un trimestre.</strong> La búsqueda de pago enseña pronto la calidad de los leads. El SEO en una empresa regulada tarda más.</li>
            <li><strong>Un contrato suelto vale poco.</strong> Entonces el coste por lead de LinkedIn no se recupera. El artículo de LinkedIn hace las cuentas.</li>
          </ul>
          <h2>Cómo trabajamos</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales gestionemos, nunca un porcentaje de tu inversión en medios. Permanencia mínima de tres meses y después mes a mes. Philipp Enders, nuestro fundador, sigue llevando cuentas personalmente: quien está en tus llamadas es quien cambia las campañas. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner, trabaja en español, inglés y alemán y está en Calvià, Mallorca.</p>
        </>
      ),
      faqs: [
        { q: '¿Qué canales funcionan para una comercializadora que vende a empresas?', a: 'Google Ads y Microsoft Ads para el comprador que ya busca, LinkedIn para llegar al grupo de compra antes de que se abra la ventana del contrato, y SEO para la investigación que el comprador hace por su cuenta. En la utility alemana de nuestro caso gestionamos Google Ads, Microsoft Ads, LinkedIn y Xing junto al SEO como un solo programa, y medimos pago y orgánico juntos. Meta y display rara vez encajan con compradores de empresa.' },
        { q: '¿Cómo medís los leads cuando el ciclo de venta dura muchos meses?', a: 'Guardamos el ID de clic al enviar el formulario, lo almacenamos en tu CRM y devolvemos fases como «cualificado» y «contrato firmado» a las plataformas, con un valor. Google solo acepta conversiones importadas dentro de una ventana limitada tras el clic, así que pujamos por una fase anterior, normalmente «cualificado por ventas», e importamos los contratos firmados para los informes.' },
        { q: '¿Merece la pena LinkedIn en marketing energético B2B?', a: 'Si un contrato vale mucho y sabes qué puestos deciden, sí: segmentando por función, nivel y tamaño de empresa llegas al responsable de energía, no a toda la empresa. Si cada contrato es pequeño, el coste por lead no suele compensar. Nuestro artículo sobre LinkedIn Ads para B2B en España hace las cuentas.' },
        { q: '¿Cuándo se ven resultados?', a: 'La búsqueda de pago muestra la calidad de los leads en los primeros meses, en cuanto el seguimiento cuenta solicitudes reales. El SEO en una empresa regulada y cotizada va más lento, porque los cambios esperan aprobación. En la utility de nuestro caso fue primero despacio y luego constante, hasta +31 % de impresiones orgánicas y +52 % de conversiones de paid search interanuales.' },
        { q: '¿Trabajáis también con empresas de placas solares, aerotermia y puntos de recarga?', a: 'Sí, pero es otro trabajo. Los instaladores que venden a particulares y pequeños negocios necesitan búsqueda local, formularios que precualifiquen y landing pages basadas en las ayudas, no marketing para departamentos de compras. Lo explicamos en nuestra página de renovables.' },
        { q: '¿Cuánto cuesta?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según cuántos canales gestionemos, nunca un porcentaje de tu inversión en medios. Permanencia mínima de tres meses y después mes a mes.' },
      ],
      relatedCase: { slug: 'energy-utility', variant: 'is-blue', title: 'Ver el trabajo — utility energética B2B: +52 % de conversiones en paid search, +31 % de impresiones orgánicas' },
    },
    hospitality: {
      metaTitle: 'Marketing hotelero: más reservas directas | pmax',
      metaDesc: 'Cómo llevamos Google, Meta y TikTok para hoteles, villas y restaurantes: primero medir las reservas, presupuesto según tu temporada, anuncios en tu idioma.',
      headline: <>Marketing hotelero<br />para reservas <em>directas</em>.</>,
      deck: 'Para hoteles, alquileres vacacionales, restaurantes y empresas de experiencias que quieren más reservas en su propia web y por teléfono, no solo a través de Booking.com y Expedia. Empezamos por los datos de reservas, planificamos el presupuesto según tu temporada y lanzamos campañas en los idiomas en los que buscan tus huéspedes. Tarifa mensual fija, nunca un porcentaje de tu inversión publicitaria.',
      stats: [
        { num: '+183 %', label: 'Clics en el número de teléfono, interanual: Unisono Luxury Homes, una marca de villas en Mallorca' },
        { num: '+25 %', label: 'Solicitudes desde la página de contacto en alemán, mismo programa' },
        { num: '4', label: 'Idiomas en los que trabajamos: español, alemán, inglés y catalán' },
        { num: '0 %', label: 'De tu inversión publicitaria como honorarios' },
      ],
      prose: (
        <>
          <h2>Para quién es esta página</h2>
          <p>Para hoteles independientes y agroturismos, marcas de villas y alquiler vacacional, restaurantes y beach clubs, y empresas de excursiones y experiencias. La mayor parte de nuestro trabajo en hostelería está en Mallorca, donde tenemos la oficina, pero el método sirve para todo el Mediterráneo: los huéspedes llegan de varios países, deciden semanas antes de viajar y el año tiene un pico muy marcado. Lo que cambia de un negocio a otro es la combinación de canales.</p>
          <h2>Lo primero: ¿ves tus propias reservas?</h2>
          <p>Antes de tocar una campaña, comprobamos qué están contando las plataformas. En hostelería la reserva suele hacerse en un motor de reservas aparte, a menudo en otro dominio, y ahí es donde se rompe la medición. La plataforma ve el clic, pierde al huésped en el motor de reservas y, o no ve la reserva, o la cuenta dos veces.</p>
          <p>En las primeras semanas respondemos a cuatro preguntas:</p>
          <ul>
            <li>¿Llega la reserva confirmada, con su importe, a Google Ads, Meta y GA4? ¿O solo el clic en «Reservar»?</li>
            <li>¿Se cuentan las llamadas y las consultas por email? En villas y estancias de precio alto, la reserva muchas veces se cierra por teléfono.</li>
            <li>¿Está configurado Consent Mode v2 y se envían conversiones mejoradas con emails cifrados (con consentimiento)?</li>
            <li>¿Se atribuyen a tus anuncios reservas que en realidad trajo o ayudó a cerrar una OTA?</li>
          </ul>
          <p>Lo último pasa a menudo. Cuando <a href="/es/blog/meta-ads-agency-vs-in-house/">Finca Es Pinar</a>, un pequeño hotel rural en Calvià, pasó su publicidad en Meta de gestionarla internamente a nosotros, un píxel mal configurado contaba dos veces las conversiones con ayuda de las OTA. El panel pintaba mejor que el negocio. Conectamos la API de Conversiones de Meta con el sistema de gestión del hotel para que la plataforma aprendiera de reservas reales. La lista completa está en nuestra <a href="/es/blog/tracking-setup-guide/">guía de configuración del tracking</a>.</p>
          <h2>Reservas directas junto a las OTA, no en su lugar</h2>
          <p>No le decimos a nadie que deje Booking.com o Expedia. Las OTA traen huéspedes a los que no llegarías por tu cuenta. El objetivo es dejar de pagar comisión por huéspedes que ya te estaban buscando y ganar más de los que comparan.</p>
          <ul>
            <li><strong>Tu propio nombre.</strong> Quien te encuentra en una OTA suele buscar después el nombre de tu hotel. Si no te anuncias con él, otro puede llevarse ese clic. Una campaña de marca con un motivo real para reservar directo (mejor precio, desayuno incluido, cancelación flexible, lo que puedas ofrecer de verdad) suele ser la reserva más barata de toda la cuenta.</li>
            <li><strong>Paridad de precios.</strong> Si tu web es más cara que la OTA para la misma noche, ningún anuncio lo arregla. Lo comprobamos antes de invertir.</li>
            <li><strong>Los resultados de hoteles de Google.</strong> Comprobamos si tu motor de reservas puede enviar precios y disponibilidad al Hotel Center de Google. Si puede, tu tarifa puede aparecer junto a la de las OTA, como enlace de reserva gratuito y como anuncio de hotel de pago. Si no puede, trabajamos con campañas de búsqueda y Performance Max.</li>
            <li><strong>El proceso de reserva.</strong> Cuenta en el móvil los pasos desde «Reservar» hasta la confirmación. Cada paso de más y cada página lenta pierden reservas que los anuncios ya habían pagado. Cuando el problema está ahí, el <a href="/es/services/conversion-design/">diseño de conversión</a> forma parte del trabajo.</li>
          </ul>
          <h2>El presupuesto sigue tu temporada, y la temporada empieza pronto</h2>
          <p>El huésped decide antes de viajar. Un negocio turístico que empieza a anunciarse en junio ya se ha perdido la mayor parte de la decisión. El calendario del que solemos partir lo explicamos a fondo en nuestra <a href="/es/blog/how-to-advertise-business-mallorca/">guía para anunciar un negocio en Mallorca</a>:</p>
          <ul>
            <li><strong>De febrero a abril, notoriedad:</strong> Meta y TikTok en alemán e inglés, para gente que está en su país y aún no ha reservado.</li>
            <li><strong>De marzo a junio, consideración:</strong> búsqueda en Google para quien ya está buscando, y remarketing a visitantes de la web y a quien ha visto tus vídeos.</li>
            <li><strong>De mayo a agosto, conversión:</strong> búsqueda y Performance Max, con las reservas reales enviadas como conversiones. Baja la inversión en notoriedad.</li>
            <li><strong>Octubre y noviembre, repetición:</strong> emails a antiguos huéspedes y audiencias de Meta creadas con tu lista de clientes, para que la siguiente estancia llegue directa.</li>
          </ul>
          <p>Después lo ajustamos a tu ocupación. Finca Es Pinar, por ejemplo, tiene sus picos en mayo-junio y septiembre-octubre, no en agosto. En temporada alta los anuncios se encarecen en todas las plataformas, así que las audiencias salen más baratas si se crean antes. Si una semana está completa, le quitamos presupuesto. Si tienes huecos, los anuncios lo dicen. Los negocios que viven de residentes, como un restaurante abierto todo el invierno, llevan en cambio un presupuesto local más estable.</p>
          <h2>Idioma y ubicación: llegar al huésped donde vive</h2>
          <p>Dos ajustes pesan más que cualquier estrategia de puja.</p>
          <p><strong>Ubicación.</strong> Google Ads viene configurado por defecto en «Presencia o interés», que enseña tus anuncios a cualquiera que haya mostrado interés por tu zona, esté donde esté. Para un restaurante o cualquier cosa dirigida a quien ya está en la isla, lo cambiamos a «Presencia» el primer día. Para las reservas antes del viaje hacemos lo contrario: segmentamos los países de origen de tus huéspedes y dejamos que la palabra clave y el anuncio lleven el destino. Son campañas distintas, con presupuestos distintos. Más detalle en nuestra <a href="/es/blog/google-ads-mallorca/">guía de Google Ads en Mallorca</a>.</p>
          <p><strong>Idioma.</strong> Una campaña por idioma, con palabras clave, anuncios y landing pages escritos en ese idioma, no copias traducidas a máquina. El alemán es el hueco que vemos más a menudo: los huéspedes de habla alemana son uno de los mayores mercados de la isla y aun así la mayor parte de la publicidad de Mallorca está en español o en inglés. Trabajamos en español, alemán, inglés y catalán. Si una parte grande de tus huéspedes habla otro idioma, te diremos qué hace falta para trabajar ese mercado bien antes de invertir en él. Los informes separan el coste por reserva por idioma y por mes.</p>
          <h2>Qué canales, para qué negocio</h2>
          <ul>
            <li><strong>Hoteles y agroturismos:</strong> búsqueda en Google con tu nombre y con lo que buscan los huéspedes, los resultados de hoteles de Google si tu motor lo permite, Meta para la fase antes del viaje, y después remarketing y antiguos huéspedes.</li>
            <li><strong>Villas y alquiler vacacional:</strong> búsqueda en cada idioma, con el teléfono contado como conversión. Así trabajamos con <a href="/es/cases/unisono/">Unisono Luxury Homes</a>, una marca de villas en Mallorca con venta y alquiler de temporada de alta gama: los clics en el número de teléfono subieron un 183 % interanual y las solicitudes desde la página de contacto en alemán un 25 %. El caso también explica por qué Microsoft Ads compensaba para ese público.</li>
            <li><strong>Restaurantes y beach clubs:</strong> primero el perfil de empresa de Google y Maps. Nadie busca un buen restaurante con semanas de antelación; se elige el mismo día, en Instagram o en Maps. Anuncios de búsqueda solo para demanda concreta: eventos, grupos o reservas privadas.</li>
            <li><strong>Excursiones y salidas en barco:</strong> vídeo corto en TikTok e Instagram, si puedes producirlo con regularidad y mantener un presupuesto pequeño desde febrero; TikTok no recuerda el verano anterior. Lo explicamos en nuestra <a href="/es/blog/tiktok-ads-mallorca-tourism/">guía de TikTok Ads para el turismo en Mallorca</a>; lo específico del chárter está en nuestra <a href="/es/industries/boating/">página de náutica</a>.</li>
          </ul>
          <p>Las creatividades enseñan tus habitaciones, vistas, platos y huéspedes reales. Las publicaciones de Instagram reaprovechadas como anuncios rara vez funcionan para reservar. En Finca Es Pinar rehicimos las creatividades para cada fase de la reserva, con límites de frecuencia y una secuencia de remarketing acorde al momento de cada huésped.</p>
          <h2>Lo que suele salir mal</h2>
          <ul>
            <li><strong>El mismo presupuesto todo el año.</strong> Se gasta en meses en los que nadie reserva y falta en los meses en los que se decide.</li>
            <li><strong>Una sola campaña para todos los países e idiomas.</strong> Las diferencias se compensan entre sí y los dos públicos salen mal atendidos.</li>
            <li><strong>Optimizar para clics en «Reservar».</strong> La plataforma encuentra gente que hace clic, no gente que se aloja.</li>
          </ul>
          <h2>Cómo lo medimos</h2>
          <p>Lo que cuenta son las reservas directas y los ingresos directos, según tu motor de reservas o tu sistema de gestión, no según las plataformas. Cada mes comparamos reservas e ingresos directos con el mismo mes del año anterior, el peso de la reserva directa sobre el total, el coste por reserva directa frente a lo que esa misma reserva habría costado en comisión de OTA, y las llamadas y consultas por idioma. También ponemos lado a lado lo que dicen las plataformas y lo que dice el PMS. Si se separan, algo falla en la cadena de medición, y eso se arregla antes que nada.</p>
          <p>Cuenta con que las primeras semanas se van en medición y estructura; una cuenta local pequeña tarda semanas en dar datos fiables.</p>
          <h2>Cuándo no compensa</h2>
          <ul>
            <li>Llenas toda la temporada con OTA y turoperadores y no te queda nada que vender directo. Entonces el trabajo es de precios y canales, no de más anuncios.</li>
            <li>Tu motor de reservas no puede informar de las reservas y no se puede cambiar. Podemos anunciarnos igual, pero juzgarás los anuncios por clics, y te lo diremos desde el principio.</li>
            <li>No hay fotos ni vídeos del sitio real. La publicidad de hostelería vende lo que el huésped va a ver.</li>
            <li>El presupuesto es demasiado pequeño para generar suficientes reservas de las que aprender. Nuestra <a href="/es/blog/google-ads-agency-mallorca/">guía para elegir una agencia de Google Ads en Mallorca</a> da la inversión mínima con la que trabajamos.</li>
          </ul>
          <h2>Precio y forma de trabajar</h2>
          <p>Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, y nunca un porcentaje de tu inversión publicitaria. Así no ganamos nada subiendo tu presupuesto en temporada alta si las reservas no lo justifican (<a href="/es/blog/agency-pricing-honest/">por qué cobramos tarifa fija</a>). La permanencia mínima es de tres meses; después, mes a mes. Somos Google Partner, Meta Business Partner y Microsoft Advertising Partner. Si tienes un negocio de hostelería en Mallorca y quieres Google, Meta y SEO con un solo equipo, mira nuestra página de <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: '¿Cómo consigue un hotel más reservas directas sin dejar Booking.com?', a: 'Mantén las OTA para los huéspedes que te traen y deja de pagar comisión por los que ya te buscaban. En la práctica: anúnciate con el nombre de tu hotel y un motivo real para reservar directo, mantén el precio de tu web igual o mejor que en la OTA, lleva tu tarifa a los resultados de hoteles de Google si tu motor lo permite, quita pasos al proceso de reserva y recupera a antiguos huéspedes por email y con audiencias de Meta.' },
        { q: '¿Cuándo debería empezar a anunciarse un hotel o un alquiler de temporada?', a: 'Planifica en enero y empieza con notoriedad en febrero. El huésped decide antes de viajar, y las audiencias salen más baratas antes del pico. A partir de ahí el presupuesto pasa de notoriedad a búsqueda y remarketing, después a conversión y en otoño a antiguos huéspedes. Ajustamos ese calendario a tu ocupación y quitamos presupuesto a las semanas que ya están llenas.' },
        { q: '¿A qué países e idiomas debería dirigirse un hotel?', a: 'A los de tus huéspedes, en su idioma. Montamos una campaña por idioma con sus propios anuncios y landing pages, segmentamos los países de origen para las reservas antes del viaje y usamos «Presencia» para lo que va dirigido a quien ya está en la isla. En Mallorca, el alemán es el idioma menos aprovechado en publicidad, aunque los huéspedes de habla alemana sean uno de los mayores mercados.' },
        { q: '¿Cómo medís las reservas que se hacen en un motor externo o por teléfono?', a: 'Nos aseguramos de que la reserva confirmada y su importe lleguen a Google Ads, Meta y GA4, no solo el clic en «Reservar». Las llamadas y consultas por email cuentan como conversiones. Configuramos Consent Mode v2 y conversiones mejoradas y, cuando se puede, conectamos la API de Conversiones de Meta con tu sistema de gestión hotelera. Cada mes cuadramos las cifras de las plataformas con el PMS.' },
        { q: '¿Tienen sentido los anuncios de hotel de Google para un hotel pequeño?', a: 'Depende de tu motor de reservas. Comprobamos si puede enviar precios y disponibilidad al Hotel Center de Google. Si puede, tu tarifa puede aparecer junto a la de las OTA, como enlace de reserva gratuito y como anuncio de pago, y merece la pena. Si no puede, usamos campañas de búsqueda con tu nombre y con lo que buscan los huéspedes, más Performance Max.' },
        { q: '¿Cuánto cuesta pmax para un hotel o un alquiler vacacional?', a: 'Una tarifa mensual fija, normalmente entre 1.500 y 5.000 € según canales y alcance, nunca un porcentaje de la inversión publicitaria. La inversión en anuncios la pagas aparte, directamente a las plataformas. La permanencia mínima es de tres meses; después, mes a mes.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: villas que se reservan por teléfono en tres idiomas — +183 % de clics en el teléfono' },
    },
  } as Record<string, IndustryDetail>,

  cases: {
    metaTitle: 'Casos de estudio — resultados de marketing digital | pmax',
    metaDesc: '11 casos de estudio: +365 % ingresos SEO, −93 % coste por lead, +307 % registros. Resultados reales de e-commerce, inmobiliaria, SaaS, retail y más.',
    eyebrow: 'Trabajo seleccionado · 2024–2026',
    title: <>Números reales<br />de clientes <em>reales</em>.</>,
    deck: 'Once proyectos donde el cambio correcto movió el negocio. Compartimos lo que construimos, lo que funcionó y — donde es útil — lo que no.',
    allKicker: 'Todo el trabajo · 2024–2026',
    allTitle: 'Once proyectos.',
    seeServices: 'Ver todos los servicios →',
    promoEyebrow: '¿Quieres un resultado similar?',
    promoHeadline: 'Cuéntanos qué estás intentando hacer crecer.',
    promoDeck: 'Miramos tus números, tus competidores y tu categoría — y te decimos con honestidad si somos el equipo adecuado para ayudarte.',
    promoBtn: 'Iniciar proyecto',
    items: [
      { slug: 'unisono', stamp: 'MAY 2026', kicker: 'Inmobiliaria de lujo · Alquiler de villas · Mallorca', title: 'Unisono Luxury Homes: +138 % CTR, +183 % leads telefónicos — un programa multicanal', deck: 'SEO, Google Ads, Microsoft Ads y desarrollo web como programa semanal — para una marca independiente de villas de lujo en una categoría dominada por portales internacionales.', result: { num: '+183 %', label: 'Leads de llamada YoY' }, variant: 'is-pink' },
      { slug: 'imero', stamp: 'ABR 2026', kicker: 'SaaS · Cumplimiento en vino & spirits', title: 'IMERO e-label: −60 % CPC y +307 % registros a través de una reconstrucción de Google Ads', deck: 'Smart Bidding, expansión a Display + YouTube y trabajo en landing pages — convirtiendo Google Ads en una máquina de registros para un SaaS regulado en 11 idiomas.', result: { num: '+307 %', label: 'Registros YoY' }, variant: 'is-yellow' },
      { slug: 'training-school-google-ads', stamp: 'ABR 2026', kicker: 'Formación · Varias sedes · Alemania', title: 'Centro de formación con tres sedes: 2,2× más leads con el mismo presupuesto de Google Ads', deck: 'Primero, un tracking reconstruido en torno a solicitudes reales; después, una campaña de marca y otra genérica por sede — para un centro cuyo panel contaba visitas de página como conversiones.', result: { num: '−55 %', label: 'Coste por lead YoY' }, variant: 'is-violet' },
      { slug: 'ledxpress', stamp: 'MAR 2026', kicker: 'E-commerce · Iluminación LED · DACH', title: 'LEDXpress: +365 % ingresos gracias al SEO en ocho meses', deck: 'Una reconstrucción completa de SEO para una tienda de iluminación LED europea — sacando el crecimiento de la rueda de los anuncios de pago y llevándolo al tráfico orgánico que se acumula.', result: { num: '+365 %', label: 'Ingresos mensuales, 8 meses' }, variant: 'is-mint' },
      { slug: 'gabionas', stamp: 'ENE 2026', kicker: 'E-commerce · Jardín & outdoor', title: 'Gabiona: +27 % de ingresos y +33 % de ticket medio con el mismo presupuesto', deck: 'Google Shopping y remarketing dinámico en cinco mercados europeos, con el mismo presupuesto de Google Ads que el año anterior.', result: { num: '+27 %', label: 'Ingresos, mismo presupuesto' }, variant: 'is-violet' },
      { slug: 'primundus', stamp: 'DIC 2025', kicker: 'Sanidad · Cuidados regionales', title: 'PRIMUNDUS: +535 % de impresiones y +182 % de clics con SEO regional', deck: 'Una estrategia SEO local-first para un proveedor de cuidados alemán — páginas ciudad por ciudad, señales de confianza y contenido que realmente ayuda a las familias que buscan.', result: { num: '+535 %', label: 'Impresiones, últimos 6 meses vs. período anterior' }, variant: 'is-pink' },
      { slug: 'preo', stamp: 'OCT 2025', kicker: 'SaaS B2B · Reventa de software', title: 'PREO Software AG: +72 % de clics orgánicos y +143 % de keywords en página 1', deck: 'Un programa SEO B2B para un creador de categoría: no «posicionar para keywords», sino «convertirse en el nombre que los compradores escriben en el buscador».', result: { num: '+72,2 %', label: 'Clics orgánicos interanual' }, variant: 'is-yellow' },
      { slug: 'energy-utility', stamp: 'JUL 2025', kicker: 'Energía · Utilities B2B', title: 'Utility energética B2B: +31 % de impresiones orgánicas y +52 % de conversiones de paid search', deck: 'Un programa SEO técnico y paciente para una empresa energética alemana — construido para compradores que investigan durante doce meses antes de firmar nada.', result: { num: '+31 %', label: 'Impresiones orgánicas interanual' }, variant: 'is-blue' },
      { slug: 'vc-investor', stamp: 'MAY 2025', kicker: 'Finanzas · Capital riesgo', title: 'Inversor de VC: +50 % de tasa de reproducción y −48 % de CPM frente a los benchmarks de LinkedIn', deck: 'Marketing en LinkedIn para un fondo de capital riesgo — awareness, consideración y una única conversión de alto valor: founders inscribiéndose a eventos solo por invitación.', result: { num: '+50 %', label: 'Tasa de reproducción de vídeo sobre el benchmark global de LinkedIn' }, variant: 'is-mint' },
      { slug: 'automotive', stamp: 'FEB 2025', kicker: 'Automoción · Marca', title: 'Fabricante de automóviles: +9,4 % de recuerdo publicitario y −68 % de coste por visita a la landing page en Meta', deck: 'Una campaña de marca en Meta + Instagram para un gran fabricante europeo de automóviles — con una metodología de brand lift study que demostró que funcionó.', result: { num: '+9,4 %', label: 'Incremento estimado del recuerdo publicitario' }, variant: 'is-slate' },
      { slug: 'luxaflex', stamp: 'NOV 2024', kicker: 'Retail · Protección solar', title: 'Red de concesionarios Luxaflex: −93 % de coste por lead y +3.191 % de solicitudes de contacto', deck: 'Un sistema de performance marketing multilocación para la red europea de concesionarios Luxaflex — control de calidad centralizado, relevancia local.', result: { num: '+3.191 %', label: 'Crecimiento en solicitudes de contacto mensuales en tres años' }, variant: 'is-orange' },
    ],
  },

  blog: {
    metaTitle: 'Blog — guías prácticas de marketing digital | pmax',
    metaDesc: '18 guías prácticas sobre Google Ads, Meta, SEO, visibilidad en IA y analítica. Escritas por quienes gestionan las campañas.',
    eyebrow: 'El blog',
    title: <>Sin rodeos sobre<br /><em>marketing digital</em>.</>,
    deck: 'Notas de trabajo, playbooks y opinión. Escrito por quienes hacen el trabajo, para quienes hacen el trabajo. Sin relleno de contenido.',
    langNotice: 'Este artículo está disponible en inglés.',
    readInEn: 'Leer en inglés →',
    promoEyebrow: 'Sugerir un tema',
    promoHeadline: <>Sin newsletter.<br />Pero pregunta.</>,
    promoDeck: 'No gestionamos una lista de email — pero si hay un tema sobre el que quieras que escribamos, cuéntanoslo.',
    promoBtn: 'Sugerir un tema',
    posts: [
      { slug: 'google-ranking-not-what-customers-see', title: 'Tu posición en Google no es lo que ve tu cliente', deck: 'Google puntúa tu página y luego reordena la lista para cada persona según idioma, ubicación e historial. Qué significa en un mercado trilingüe como Mallorca.' },
      { slug: 'google-ads-learning-phase-black-friday-2026', title: 'Antes del Black Friday: qué reinicia la fase de aprendizaje de Google Ads y qué se activa solo', deck: 'Cambiar objetivo o presupuesto no reinicia el aprendizaje, confirma Google. Las campañas nuevas sí, y desde el 4 de diciembre PMax usa las imágenes de tu web.' },
      { slug: 'ai-visibility-tool-free-trial', title: 'Cómo probar una herramienta de visibilidad en IA', deck: 'Una prueba de 7 o 14 días no dice si tu marca es visible en las respuestas de IA. Sí dice si la herramienta sirve. Qué revisar antes del primer cobro.' },
      { slug: 'performance-max-bidding-change-august-2026', title: 'Performance Max: qué supone el cambio de pujas del 17 de agosto', deck: 'Desde el 17 de agosto, Google devuelve a su objetivo las campañas de Performance Max que lo superan, sin que hagas nada. Qué revisar y ajustar antes.' },
      { slug: 'what-is-a-geo-audit', title: 'Qué es una auditoría GEO y cómo hacerla paso a paso', deck: 'Una auditoría GEO te muestra qué dicen ChatGPT, Perplexity y Gemini de tu marca y en qué se equivocan. Así se hace, paso a paso.' },
      { slug: 'perplexity-visibility', title: 'Cómo mejorar tu visibilidad en Perplexity (y por qué no es ChatGPT)', deck: 'Una guía clara sobre la visibilidad en Perplexity en 2026: qué es, por qué se comporta distinto a ChatGPT y cinco acciones para este mes.' },
      { slug: 'how-to-test-ai-max', title: 'Cómo probar AI Max sin engañarte a ti mismo', deck: 'La mayoría de pruebas de AI Max miden la fase de aprendizaje, un cambio de presupuesto o una campaña que se canibaliza — no AI Max. Así se monta una prueba limpia.' },
      { slug: 'google-ads-agency-mallorca', title: 'Cómo elegir una agencia de Google Ads en Mallorca — y las preguntas que las distinguen', deck: 'La mayoría de agencias de Google Ads en Mallorca venden el mismo paquete. Aquí está cómo identificar cuáles conocen realmente el mercado local — y las tres preguntas que revelan si una agencia vale lo que cobra.' },
      { slug: 'how-to-advertise-business-mallorca', title: 'Cómo anunciarse en Mallorca: la guía completa para negocios', deck: 'Mallorca tiene 900.000 habitantes y casi 10 millones de visitantes al año. Los turistas alemanes gastan una media de 1.200 € por estancia. La guía completa de publicidad digital en Mallorca — todos los canales clave, con presupuestos concretos y contexto específico de la isla.' },
      { slug: 'was-kostet-google-ads', title: 'Cuánto cuesta Google Ads en 2026: lo que pagas de verdad', deck: 'Una guía honesta y concreta sobre costes de Google Ads. CPCs medios por sector en Alemania, la ecuación de coste total, tres escenarios de presupuesto y una agencia inmobiliaria en Palma que redujo el coste por lead de 200 € a 83 €.' },
      { slug: 'conversion-rate-optimisation-checklist', title: 'Checklist de CRO 2026: 15 puntos que realmente mueven el resultado', deck: 'Una checklist CRO de 15 puntos para empresas y marketers. Benchmarks por sector, quick wins, mejoras estructurales — y un caso real: de 28 a 71 leads cualificados al mes sin tocar el presupuesto publicitario.' },
      { slug: 'what-is-generative-engine-optimisation', title: '¿Qué es la Generative Engine Optimisation (GEO)?', deck: 'GEO no es SEO con nuevo nombre. Es una disciplina distinta para un nuevo paradigma de búsqueda — y la investigación lo respalda: las intervenciones adecuadas mejoran tu tasa de citación hasta un 40 %. La guía definitiva con un framework de ocho pasos.' },
      { slug: 'performance-marketing-agency-vs-in-house', title: 'Agencia de performance marketing o equipo interno: nuestra valoración honesta', deck: 'La mayoría de agencias se recomiendan a sí mismas. Nosotros no siempre. Un análisis honesto del coste real, el punto de equilibrio y cuándo montar un equipo propio es la decisión correcta.' },
      { slug: 'linkedin-ads-b2b-spain', title: 'LinkedIn Ads para B2B en España: benchmarks de CPL, targeting y lo que funciona de verdad', deck: 'Benchmarks de CPL realistas por sector, la checklist de targeting de LinkedIn y una firma de abogados en Palma que redujo el coste por lead de 184 € a 67 € en 16 semanas.' },
      { slug: 'google-shopping-kampagne-leitfaden', title: 'Google Shopping 2026: guía de configuración paso a paso', deck: 'Standard Shopping vs. Performance Max, requisitos del feed de Merchant Center y benchmarks de ROAS por categoría — una guía práctica de configuración.' },
      { slug: 'tiktok-ads-mallorca-tourism', title: 'TikTok Ads para hostelería y turismo en Mallorca: lo que realmente funciona', deck: 'Benchmarks de CPM, formatos creativos y el análisis de audiencia que convierte el contenido turístico de Mallorca en reservas reales de charter y hotel en TikTok.' },
      { slug: 'ki-sichtbarkeit-ai-visibility', title: 'Visibilidad en IA: cómo los motores de IA citan tu marca', deck: 'La mayoría de marcas no saben qué dice ChatGPT sobre ellas &mdash; ni por qué. La guía basada en datos sobre visibilidad en IA: cómo funcionan las citas, qué palancas mueven la aguja y qué dicen nuestros propios datos sobre 10 motores.' },
      { slug: 'meta-ads-agency-vs-in-house', title: '¿Agencia de Meta Ads o in-house? Una comparación honesta.', deck: 'Retainer de agencia, contratación interna o freelancer &mdash; costes reales, benchmarks de ROAS y cuándo cada opción es la correcta.' },
      { slug: 'free-website-design', title: 'Rediseñamos tu web gratis. Esto es lo que recibimos a cambio.', deck: 'Diseñamos y construimos webs sin coste inicial. A cambio, gestionamos tu publicidad de pago. El trato completo: cómo funciona, a quién va dirigido y qué implica una reconstrucción real.' },
      { slug: 'ai-visibility-tracking-tools-2026', title: 'Herramientas de visibilidad en IA en 2026: qué revisar antes de suscribirte', deck: 'Cómo la mayoría de herramientas de visibilidad en IA limitan silenciosamente lo que puedes rastrear — y qué preguntar antes de pagar. Guía de compra con precios verificados.' },
      { slug: 'google-ads-ai-disclosure-label', title: 'El aviso de IA de Google está en tus anuncios. Probablemente no lo has decidido tú.', deck: 'Desde julio de 2026, las SERPs europeas muestran: "Divulgación de IA: anuncio creado o editado con IA". La mayoría de los anunciantes que lo llevan no lo eligieron — lo activó Performance Max.' },
      { slug: 'pinterest-ads-home-interiors-local-2026', title: 'Pinterest Ads 2026: para quién funcionan de verdad', deck: 'Para qué negocios funciona Pinterest Ads, cómo funciona el retargeting de verdad y por qué una tienda local de estores está más cerca de su punto óptimo que la mayoría del ecommerce.' },
      { slug: 'google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026', title: 'Google Ads vs. Meta Ads vs. TikTok Ads para ecommerce en 2026.', deck: 'Sin teoría de escuela de marketing. Sin slides de fabricante. Una comparación brutalmente práctica de dónde rinde cada plataforma en 2026 — y dónde quema presupuesto sin que nadie lo note.' },
      { slug: 'how-to-get-mentioned-by-chatgpt', title: 'Cómo conseguir que ChatGPT, Perplexity y Gemini mencionen tu negocio', deck: 'Una guía en castellano sobre visibilidad en búsqueda con IA en 2026 — qué es, por qué importa y cinco acciones para empezar este mes.' },
      { slug: 'performance-max-2026', title: 'Performance Max en 2026: qué ha cambiado y qué hacemos ahora', deck: 'Un recorrido práctico por los siete ajustes de Performance Max que cambiamos primero en cada nueva cuenta de cliente.' },
      { slug: 'tracking-setup-guide', title: 'Una guía sin jerga para configurar el tracking de marketing correctamente', deck: 'Por qué la mayoría de dashboards mienten un poco, de dónde viene la discrepancia y cómo hacer el tracking bien.' },
      { slug: 'meta-creative-volume', title: 'Meta dice que el creativo es el 56 % del rendimiento. Así es como se produce en realidad.', deck: 'Un sistema semanal de producción creativa que funciona sin quemar a los diseñadores.' },
      { slug: 'google-ads-mallorca', title: 'Cómo ganar con Google Ads cuando tus clientes viven en Mallorca y tus competidores no', deck: 'Geo-targeting, señales de idioma, tracking de conversiones local y los ajustes pequeños que marcan una gran diferencia.' },
      { slug: 'shopify-seo-2026', title: 'Shopify SEO en 2026: los ocho cambios que valen la pena este trimestre', deck: 'La mayoría de tiendas Shopify filtran valor SEO por defecto. Los pocos arreglos de tema y estructura que más mueven el tráfico orgánico.' },
      { slug: 'b2b-linkedin-playbook', title: 'El playbook de LinkedIn B2B que enviamos a cada nuevo cliente SaaS', deck: 'Conversation ads, lead scoring, conversiones offline desde CRM y la cadencia creativa que mantiene una cuenta B2B activa.' },
      { slug: 'cookieless-tracking', title: 'El tracking sin cookies ya está aquí. La mayoría de marketers no están preparados.', deck: 'Lo que Consent Mode v2, el tagging server-side y el fin de las cookies de terceros significan para tus datos de conversión.' },
      { slug: 'hotel-direct-bookings', title: 'Cómo un hotel de Mallorca aumentó las reservas directas un 52 % en 11 semanas', deck: 'Un breve caso sobre lo que hizo Mar y Roca para romper su dependencia de Booking.com.' },
      { slug: 'real-estate-lead-gen', title: 'Lead gen inmobiliario en 2026: por qué tu formulario es el problema', deck: 'La mayoría de webs inmobiliarias pierden el 80 % de los compradores motivados en el formulario. Cinco mejoras que funcionan.' },
      { slug: 'tiktok-organic-paid', title: 'El bucle orgánico-paid de TikTok: lo que realmente funciona en 2026', deck: 'Los tres patrones de contenido en TikTok que generan impresiones y el setup de paid que ponemos encima.' },
      { slug: 'solar-marketing-spain', title: 'Marketing solar en España: el trabajo poco glamuroso que mueve la aguja', deck: 'Por qué la mayoría de instaladores solares pierden dinero en Meta — y la estructura de funnel que convierte un clic de €40 en una instalación de €6.000.' },
      { slug: 'creative-testing-framework', title: 'Un framework de testing creativo que realmente se acumula', deck: 'Cómo probar creatividades publicitarias para construir una biblioteca de ganadores — no un cementerio de lanzamientos únicos.' },
      { slug: 'gpt-shopping', title: 'Qué significa «ChatGPT shopping» para las marcas de e-commerce en 2026', deck: 'OpenAI está construyendo silenciosamente una interfaz de compras dentro de ChatGPT. Así te aseguras de que tus productos aparezcan.' },
      { slug: 'ga4-mistakes', title: 'Los siete setups de GA4 que corregimos en cada nuevo cliente', deck: 'GA4 está bien. La mayoría de instalaciones de GA4 no lo están. Las siete cosas específicas que cambiamos en la semana uno, siempre.' },
      { slug: 'crm-conversion-imports', title: 'Deja de optimizar por formularios completados. Optimiza por ingresos.', deck: 'Por qué importar conversiones offline desde tu CRM es la acción con mayor palanca que un equipo de marketing B2B puede hacer este año.' },
      { slug: 'yachting-marketing', title: 'Comercializar un negocio de charter náutico: un problema de ocho idiomas y doce meses', deck: 'Cómo planificamos los medios para un negocio estacional con un valor medio de reserva de seis cifras y clientes en tres zonas horarias.' },
      { slug: 'agency-pricing-honest', title: 'Por qué cobramos tarifas fijas, no un porcentaje de la inversión publicitaria', deck: 'Una breve nota sobre los incentivos perversos bajo los que operan la mayoría de agencias — y por qué nosotros no lo hacemos.' },
    ],
  },

  caseDetail: {
    automotive: {
      metaTitle: 'Jaguar Land Rover — +9,4 % de recuerdo publicitario via Meta | pmax',
      metaDesc: 'Campaña de brand awareness para Jaguar Land Rover en Facebook e Instagram. +9,4 % de recuerdo publicitario estimado y −68 % en coste por visita a la landing page en 8 meses.',
      heroTitle: 'Cómo incrementamos el recuerdo publicitario de Jaguar Land Rover un 9,4 % — y redujimos el coste por visita a la landing page un 68 %.',
      stats: [
        { num: '+9,4 %', label: 'Incremento estimado del recuerdo publicitario' },
        { num: '−8,5 %', label: 'Coste por recuerdo publicitario estimado (por persona)' },
        { num: '−68 %', label: 'Coste por visita a la landing page' },
        { num: '2.380 M', label: 'Usuarios activos mensuales alcanzables en Meta' },
      ],
      prose: (<>
        <div className="case-brief"><p><em>Proyecto de 2020, dirigido por nuestro fundador Philipp Enders antes de fundar pmax.</em></p><p>Uno de los fabricantes originales de tracción a las cuatro ruedas — más de 65 años construyendo SUVs duraderos y de alto rendimiento — quería usar la escala de Meta para mantenerse en la mente de los compradores de coches con intención de compra a través de múltiples líneas de modelo. El briefing era de awareness, pero el CMO quería que se midiera correctamente: no impresiones y alcance, sino si los anuncios realmente cambiaron lo que la gente recordaba.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El briefing — hacer la marca medible</h2><p>Con 2.380 millones de usuarios activos mensuales, Facebook e Instagram eran la opción obvia de escala para el lanzamiento de un SUV. La pregunta más difícil era cómo demostrar que el presupuesto funcionó. Elegimos el ad recall como KPI principal — una métrica de brand lift que mide lo memorable que es un anuncio para su audiencia — porque es el indicador anticipado más claro de que el creative está haciendo su trabajo en el feed.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Hacer las preguntas correctas, luego testear</h2><p>El trabajo comenzó como un proceso, no como un plan de medios. Anotamos las preguntas que realmente importaban y luego diseñamos tests para responderlas:</p><ul><li>¿Con qué tipo de contenido ya interactúa esta audiencia en las páginas orgánicas de Jaguar Land Rover?</li><li>¿Qué formatos de anuncio funcionan mejor — vídeo, imagen única, carrusel, anuncios dinámicos?</li><li>¿Qué opción de puja ofrece el incremento de recuerdo publicitario más barato y fiable?</li><li>¿Cómo se comparan las audiencias basadas en intereses con las conductuales más amplias a escala?</li></ul><p>Una plataforma de testing de datos de terceros ejecutó los experimentos. Cada audiencia y formato corrió contra un grupo de control para que los números de lift fueran defendibles, no solo indicativos.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>El sistema creativo</h2><p>La agencia creativa de Jaguar Land Rover produjo el vídeo y la fotografía. Nosotros lo tradujimos en una biblioteca de anuncios funcional para Facebook feed, Instagram feed e Instagram Stories — construida para funcionar en los placements donde los compradores realmente hacen scroll.</p><p>Las campañas se dirigían a posibles compradores adultos de coches mayores de 25 años, luego ajustamos dentro de eso según las audiencias que se demostraban. El targeting por intereses se usó para añadir personas con pasiones adyacentes — deportes al aire libre, contenido de automoción premium, comunidades off-road.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Placements automáticos, split deliberado</h2><p>Dejamos que los placements automáticos de Meta hicieran su trabajo para la eficiencia, pero el gasto acabó aproximadamente 60/40 a favor de Facebook — lo que coincidía con donde el recuerdo publicitario era más barato de comprar. Las campañas también encajaban en el lanzamiento integrado más amplio de Jaguar Land Rover junto a TV, prensa y exterior.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Resultados — abril a noviembre de 2020</h2><p>Ocho meses de campañas always-on de awareness en Facebook e Instagram, medidas correctamente:</p><ul><li><strong>+9,4 %</strong> de incremento estimado del recuerdo publicitario</li><li><strong>−8,5 %</strong> en coste por recuerdo publicitario (por persona)</li><li><strong>−68 %</strong> en coste por visita a la landing page</li></ul><p>El incremento del recuerdo publicitario fue lo más importante. Es la métrica que demuestra que un gasto de marca está haciendo trabajo de marca — no solo comprando alcance que desaparece en cuanto termina la campaña.</p></section>
        <div className="prose-callout"><div className="prose-callout-kicker">La conclusión</div><p>La brand en Meta solo funciona cuando alguien hace las preguntas correctas cada semana. La plataforma gastará con gusto un presupuesto mensual de seis cifras en impresiones que nadie recuerda. El trabajo que incrementa el recuerdo publicitario un 9,4 % es el trabajo que nadie ve: lecturas semanales de formatos, cortes de audiencia, tests de estrategia de puja, refresco de creatividades. Nada de eso es glamuroso. Todo ello se acumula.</p></div>
      </>),
    },
    'energy-utility': {
      metaTitle: 'Empresa energética B2B — caso de SEO y paid search | pmax',
      metaDesc: 'Cómo una estrategia B2B de búsqueda paciente aumentó las impresiones orgánicas un 31 % y las conversiones de paid un 52 % para una empresa energética alemana con clientes industriales.',
      heroTitle: '+31 % en impresiones orgánicas, +52 % en conversiones de paid — lo que ocurre cuando una agencia de SEO B2B se encuentra con un gigante energético cotizado.',
      stats: [
        { num: '+31 %', label: 'Impresiones orgánicas interanual' },
        { num: '+24,4 %', label: 'Mejora de la posición media de ranking' },
        { num: '−15 %', label: 'Tasa de rebote vs. año anterior' },
        { num: '+52 %', label: 'Conversiones de paid search' },
      ],
      prose: (<>
        <div className="case-brief"><p>Una empresa energética alemana cotizada que suministra electricidad y gas natural a clientes industriales, más un portfolio de socios energéticos B2B. El briefing abarcaba tanto búsqueda orgánica como pagada — la orgánica era la mitad más difícil, más lenta y más interesante del trabajo. Dentro de una categoría altamente regulada, con un enorme mapa de stakeholders internos y una arquitectura de sitio heredada de años de fusiones y rebranding.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: no un problema técnico, sino de coordinación</h2><p>Las empresas energéticas que sirven a clientes industriales tienen exigencias muy específicas del performance marketing. Largos ciclos de deliberación, decisiones lideradas por procurement, lenguaje regulado, compra con contratos intensivos. Nos contrataron para aumentar el tráfico orgánico y los leads cualificados — pero aprendimos rápido que las correcciones técnicas eran la parte fácil. La restricción real era interna: conseguir que los cambios fueran aprobados e implementados dentro de una organización regulada y cotizada se mueve al ritmo del stakeholder más lento, no al de la recomendación SEO más rápida.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>El descubrimiento: «Roma no se construyó en un día»</h2><p>Una idea familiar dentro de cualquier gran empresa — menos familiar para las agencias más ágiles y pequeñas que se asocian con ellas. Mejorar el orgánico para esta empresa requería más que limpieza de metadatos, correcciones de compatibilidad móvil y remediación de Core Web Vitals. Requería paciencia y construcción de relaciones tanto como habilidad técnica en SEO.</p><p>No se nos contrató inicialmente para asesorar en cambios de contenido u optimización on-page. Pero cualquier buen socio de SEO B2B sabe que la corrección técnica por sí sola no mueve la gráfica — el buen contenido y una experiencia de usuario sólida sí lo hacen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>La metodología: orgánico y paid funcionando como uno</h2><p>Junto al programa SEO ejecutamos una estrategia de performance marketing B2B que combinó paid search en Google Ads y Bing Ads con campañas pagadas de LinkedIn y Xing — los canales que los responsables de decisiones de procurement en la industria alemana realmente usan.</p><ul><li>SEO técnico (metadatos, compatibilidad móvil, Core Web Vitals, schema, enlazado interno)</li><li>Contenido y optimización on-page, incorporados al alcance según se desarrolló la relación</li><li>Paid search en Google Ads &amp; Bing Ads con estrategia de puja y audiencia específica para B2B</li><li>Campañas pagadas de LinkedIn y Xing dirigidas a procurement industrial y compradores de energía</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>El resultado: moviendo la gráfica, lentamente y luego de forma constante</h2><ul><li><strong>+31 % impresiones orgánicas interanual</strong> — visibilidad construida deliberadamente en las consultas que importan.</li><li><strong>+24,4 % posición media de ranking</strong> — una mejora estructural, no un pico.</li><li><strong>−15 % tasa de rebote</strong> — el trabajo on-page hacía coincidir las landing pages con la intención.</li><li><strong>+52 % conversiones de paid search</strong> — el programa de paid potenciando el orgánico, sin canibalizar.</li></ul></section>
        <div className="case-callout"><span className="case-callout-kicker">Testimonio del cliente</span><p>«Solo podemos hablar positivamente de trabajar con pmax. Asumieron Google Ads, Bing y LinkedIn Ads, y ejecutaron campañas combinadas multicanal junto a eso. Somos un proveedor de energía puramente B2B, así que no es un entorno sencillo. Philipp realizó un análisis de audiencia muy deliberado y pudimos generar algunos leads muy interesantes. La colaboración fue un placer.»</p><span className="case-callout-attr">— Responsable de marketing, proveedor de energía B2B (Alemania)</span></div>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Ser un buen socio significa llevar muchos sombreros — muchos que no encajan, muchos a los que no estás acostumbrado. Significa tomar la llamada a las 17:30 de un viernes, mantener una discusión de una hora sobre algo para lo que no tenías briefing, y entender que las personas dentro de grandes organizaciones a menudo necesitan superar muchos obstáculos para hacer avanzar cualquier cosa. Paciencia, comprensión y la construcción constante de buenas relaciones. Eso es lo que mueve la gráfica cuando el briefing es «posiciona este negocio regulado, cotizado y complejo».</p></div>
      </>),
    },
    gabionas: {
      metaTitle: 'Gabiona — +27 % de ingresos en Google Ads con el mismo presupuesto | pmax',
      metaDesc: 'Google Shopping y remarketing dinámico aumentaron los ingresos de Gabiona un 27 % y el ticket medio un 33 % — en cinco mercados europeos con el mismo presupuesto.',
      heroTitle: '+27 % de ingresos, +33 % de ticket medio — con el mismo presupuesto de Google Ads.',
      stats: [
        { num: '+33 %', label: 'Ticket medio interanual' },
        { num: '+27 %', label: 'Ingresos de Google Ads interanual (mismo presupuesto)' },
        { num: '+79 %', label: 'Clics interanual (mismo presupuesto)' },
        { num: '5', label: 'Mercados europeos, una estrategia' },
      ],
      prose: (<>
        <div className="case-brief"><p>Gabiona es un fabricante y minorista online alemán de productos de gavión — cestas, vallas, muros y accesorios para paisajismo, diseño de jardines, control de erosión y arquitectura. Venden en toda Europa, pero Alemania es el mercado local y absorbe la mayor parte de los recursos internos de la marca. Nuestro encargo cubría todo fuera del mercado local: los mercados con menor prioridad interna, la economía más difícil y el mismo presupuesto del año anterior.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: economía más difícil fuera de Alemania</h2><p>Vender gaviones en toda Europa suena sencillo hasta que miras la realidad operativa. Los recursos del sitio web en varios idiomas eran limitados. El envío desde Alemania a otros países europeos era más lento y caro de lo que los compradores modernos esperan. Trusted Shops solo estaba implementado en el mercado local.</p><p>Nada de eso estaba en nuestra mano cambiar. El encargo era diferente: con el mismo presupuesto del año anterior, aumentar los ingresos y el ticket medio en los mercados que sí trabajábamos — usando solo la estrategia de Google Ads.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Las dos palancas: Google Shopping y remarketing dinámico</h2><p>Tomamos una decisión temprana de concentrarnos en dos canales en lugar de repartir el presupuesto por todo el inventario de Google. Shopping para la demanda nueva. Remarketing dinámico para los compradores que Shopping ya había presentado a la marca.</p><h3>Google Shopping — el principal motor de ingresos</h3><p>Smart Shopping fue el caballo de batalla. Trabajamos estrechamente con la marca para identificar las líneas de producto y las oportunidades a nivel de categoría que justificaban la asignación presupuestaria más pesada — no por intuición, sino mediante investigación de mercado estructurada sobre dónde estaba realmente la demanda transfronteriza.</p><h3>Remarketing dinámico — cerrar la brecha</h3><p>Los gaviones no son una compra impulsiva. El ciclo de deliberación es largo, la cesta es grande y la mayoría de compradores vuelven al sitio múltiples veces antes de decidir. El remarketing dinámico nos dio los touchpoints para traer de vuelta a esos compradores exactamente a los productos que ya habían visto — no creatividades genéricas de marca, sino el SKU real. De ahí vino el incremento del ticket medio.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Estrategia de audiencia: construida sobre comportamiento real del usuario</h2><p>Para que el remarketing de display realmente rentabilizara, construimos listas de clientes dentro de Google Analytics que mapeaban dónde estaba cada usuario en el ciclo de decisión — no solo «visitó el sitio en los últimos 30 días». Luego usamos la investigación de mercado para posicionar las creatividades de remarketing en los momentos del user journey donde la intención estaba aumentando.</p></section>
        <div className="case-quote"><blockquote>«Llevamos trabajando con el equipo un tiempo y estamos muy satisfechos con los resultados. Philipp es un socio reflexivo y experto en todo lo relacionado con el performance marketing — por eso continuamos la colaboración.»</blockquote><cite>Nelson Vollertsen · Ibendahl &amp; Thomsen GmbH</cite></div>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>El resultado: más compras, cestas más grandes, mismo gasto</h2><ul><li><strong>+79 % clics interanual</strong> — el trabajo estructural de Shopping y pujas hizo que cada euro llegara a notablemente más compradores.</li><li><strong>+27 % ingresos interanual</strong> — los clics adicionales no eran tráfico barato; convirtieron.</li><li><strong>+33 % ticket medio interanual</strong> — el remarketing hizo su trabajo. La gente volvió, compró más por pedido.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Disciplina sobre amplitud. Smart Shopping como motor principal de ingresos, alimentado con investigación sobre dónde estaba la oportunidad real transfronteriza. Remarketing dinámico ajustado al ciclo de deliberación de una categoría de alta consideración. Audiencias construidas desde el comportamiento real del usuario. Y una configuración multiidioma que funcionó en todos los mercados.</p></div>
      </>),
    },
    imero: {
      metaTitle: 'IMERO — −60 % CPC y +307 % registros via Google Ads | pmax',
      metaDesc: 'Reconstrucción de Google Ads — Smart Bidding, Display, YouTube y CRO de landing pages — redujo el CPC un 60 % y triplicó los registros para un SaaS regulado en 11 idiomas.',
      heroTitle: '−60 % CPC, +307 % registros — una reconstrucción de Google Ads para un SaaS regulado, en 11 idiomas.',
      stats: [
        { num: '−59,95 %', label: 'Coste por clic medio' },
        { num: '+306,75 %', label: 'Registros en la herramienta e-label' },
        { num: '−62,19 %', label: 'Coste por conversión (registro)' },
        { num: '11', label: 'Idiomas ejecutándose en paralelo' },
      ],
      prose: (<>
        <div className="case-brief"><p>IMERO Technologies construye e-label, una herramienta de etiquetado digital que genera etiquetas con código QR para datos nutricionales y de ingredientes en vino y otras bebidas alcohólicas — la capa regulatoria que la UE ahora exige a los productores. Un producto real que resuelve un problema real de compliance, en un mercado que aún no sabe que necesita la respuesta. Nuestro encargo: convertir Google Ads en una máquina de registros.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: una cuenta optimizando hacia lo incorrecto</h2><p>Cuando tomamos la cuenta, las ineficiencias eran familiares pero costosas. Una configuración desestructurada. Objetivos de campaña poco claros. Investigación de palabras clave incompleta. Una estrategia de puja que perseguía el coste por clic en lugar de las conversiones. La plataforma hacía lo que se le decía — entregar clics baratos — no lo que el negocio realmente necesitaba: registros cualificados para una herramienta SaaS de nicho.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>La mecánica: una estrategia de Google Ads basada en datos</h2><p>Cinco líneas de trabajo paralelas, auditadas semanalmente:</p><ul><li><strong>Google Search priorizado.</strong> Lideramos con Search para capturar empresas buscando activamente soluciones de etiquetado digital. Campañas segmentadas por oferta principal y audiencia.</li><li><strong>Relevancia del anuncio y targeting reconstruidos.</strong> Textos de anuncio reescritos para hablar al comprador real de IMERO — productores ante el nuevo requisito de la UE.</li><li><strong>Smart Bidding (Target CPA).</strong> Pasamos de pujas CPC a Target CPA para que la plataforma optimizara hacia leads de alta calidad al coste correcto.</li><li><strong>Expansión a Display y YouTube.</strong> Añadimos Display y YouTube para alcanzar a compradores potenciales en las fases de awareness y consideración.</li><li><strong>Optimización continua.</strong> Pujas ajustadas semanalmente. Conjuntos de palabras clave ganadoras expandidos, perdedores eliminados. Landing pages iteradas.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>El resultado: clics más baratos, más registros, huella de categoría</h2><ul><li><strong>−59,95 % CPC medio</strong> — mismas pujas, señales de plataforma más inteligentes.</li><li><strong>+306,75 % registros</strong> en la herramienta e-label interanual.</li><li><strong>−62,19 % coste por conversión</strong> — la palanca que realmente le importa al CFO.</li><li><strong>~22 % tasa de clics</strong> en campañas de Search — muy por encima de los benchmarks de la categoría.</li><li><strong>11 idiomas</strong> ejecutándose en paralelo, reflejando la huella de mercado europea de IMERO.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Tratar Google Ads como un problema de ingeniería, no de compra de medios. Reconstruir la estructura. Hacer coincidir la estrategia de puja con el objetivo real del negocio. Añadir Display y YouTube para alcanzar a un comprador que aún no sabía que tenía el problema. Retargetear intensamente, optimizar semanalmente, arreglar las landing pages cada vez que surge una oportunidad de CRO.</p></div>
      </>),
    },
    'training-school-google-ads': {
      metaTitle: 'Centro de formación: 2,2× leads, mismo presupuesto | pmax',
      metaDesc: 'Un centro de formación con tres sedes en Alemania: tracking reconstruido en torno a solicitudes reales y una estructura de cuenta por sede. 250 leads verificados en cinco meses a 41 € cada uno, con el presupuesto del año anterior.',
      heroTitle: 'Mismo presupuesto, 2,2× más leads — reconstruir una cuenta de Google Ads con varias sedes empezando por el tracking.',
      heroDeck: 'A la cuenta no le faltaba presupuesto. Le faltaban datos fiables. Primero definimos qué cuenta como conversión, después reconstruimos la estructura y solo entonces dejamos que Smart Bidding hiciera su trabajo.',
      stats: [
        { num: '2,2×', label: 'Leads con el mismo presupuesto (mar–jul, YoY)' },
        { num: '−55 %', label: 'Coste por lead, 92 € → 41 €' },
        { num: '+114 %', label: 'Leads de búsquedas sin marca' },
        { num: '2,5×', label: 'Tasa de conversión, 1,1 % → 2,9 %' },
      ],
      prose: (<>
        <div className="case-brief"><p>Un centro de formación alemán con tres sedes que vende cursos prácticos: de los que la gente reserva después de comparar un puñado de proveedores locales. Google Search es su principal canal de captación: el interesado busca, llega a la página de un curso y envía una solicitud o reserva directamente. El encargo era fácil de formular y difícil de cumplir: más solicitudes reales, sin subir el presupuesto. Hemos anonimizado al cliente y omitido la marca, las ciudades y cualquier otro dato que permita identificarlo. Las cifras no se han tocado.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: un panel en el que nadie podía confiar</h2><p>El primer problema no estaba en las campañas, sino en la configuración de conversiones. La cuenta contaba en parte las visitas de página como conversiones, mientras que algunas solicitudes reales ni siquiera se registraban. Las cifras eran, a la vez, infladas e incompletas, y ninguna tenía un valor asignado. Smart Bidding aprendía de una señal que mezclaba a quien había echado un vistazo a una página con quien quería reservar un curso.</p><p>La estructura tenía el mismo problema. Las campañas se habían ido acumulando con los años, el tráfico de marca y el genérico pasaban por las mismas campañas y muchos anuncios de las campañas antiguas estaban rechazados. Al desmontarlas, dos campañas saltaban a la vista:</p><ul><li>Una campaña de ámbito nacional, sin vínculo a ninguna sede, se llevaba cerca de una cuarta parte del presupuesto anual, a unos <strong>570 € por conversión</strong>.</li><li>Una sola campaña de ciudad se llevaba otra cuarta parte, a unos <strong>300 € por conversión</strong>.</li></ul><p>Entre las dos: la mitad del presupuesto para alrededor del 14 % de las conversiones. Y eso con la antigua definición de conversión, la que favorecía las cifras. Medidas contra solicitudes reales, salían aún peor paradas.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Arreglar la medición antes de tocar las pujas</h2><p>Optimizar una cuenta con una señal rota solo te hace mejor en lo equivocado. Así que lo primero fue reconstruir el tracking en torno a las acciones que de verdad significan negocio:</p><ul><li><strong>Etiquetado del lado del servidor</strong>, para que las conversiones resistan mucho mejor los bloqueadores de anuncios, las restricciones de los navegadores y los huecos de consentimiento que un tracking solo en el navegador.</li><li><strong>Solo conversiones reales.</strong> Cuentan los envíos de formulario y otras acciones de solicitud genuinas. Las visitas de página, no.</li><li><strong>Un valor de conversión para cada lead</strong>, para que el algoritmo de pujas distinga una solicitud valiosa de una barata, en lugar de limitarse a contarlas.</li></ul><p>Por primera vez, la cuenta sabía cuánto valía un lead. Entre marzo y julio registró unos 13.000 € en valor de conversión. El año anterior, prácticamente nada.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Reconstruir la estructura en torno a sedes e intención</h2><p>En febrero reorganizamos la cuenta según cómo busca la gente realmente un centro de formación local: por ubicación, y según si ya conoce la marca o no.</p><ul><li><strong>Una campaña de marca y otra genérica por sede</strong>, para que presupuesto, pujas y textos siguieran la demanda local en lugar de promediarse entre tres ciudades.</li><li><strong>Fuera el lastre.</strong> Se desactivaron la campaña nacional de cajón de sastre, los anuncios dinámicos de búsqueda, las campañas de vales regalo y una sede fuera del área de influencia principal.</li><li><strong>Sin cortes en la entrada de leads.</strong> Las campañas antiguas siguieron activas en paralelo con «Maximizar clics» hasta abril, mientras la nueva estructura acumulaba suficiente historial de conversiones para pujar bien.</li><li><strong>Temporada alta protegida.</strong> En junio y julio añadimos campañas con cuota de impresiones objetivo para mantener la visibilidad en las búsquedas clave cuando la demanda era máxima.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Resultados: de marzo a julio de 2026 frente a los mismos meses de 2025</h2><p>Comparamos de marzo a julio porque es el periodo en que la nueva estructura estuvo plenamente activa y cubre la misma temporada en ambos años. La inversión fue casi idéntica: 10.272 € frente a 10.552 €.</p><ul><li><strong>250 leads frente a 115</strong>: 2,2× más con el mismo presupuesto.</li><li><strong>Coste por lead un 55 % menor</strong>, de 92 € a 41 €.</li><li><strong>Tasa de conversión del 1,1 % al 2,9 %</strong>.</li><li><strong>Leads de búsquedas sin marca: +114 %</strong>, a unos 53 € cada uno en lugar de 118 €. El crecimiento no vino de gente que ya buscaba la marca.</li><li><strong>Mejor mes: mayo de 2026</strong>, con 31 € por lead y una tasa de conversión del 3,2 %, frente a 67 € un año antes.</li></ul><div className="prose-callout"><div className="prose-callout-kicker">Una nota sobre la comparación</div><p>Los dos años no se midieron igual. Las cifras de 2025 incluyen visitas de página contadas como conversiones y dejan fuera algunas solicitudes reales; las de 2026 cuentan solo solicitudes verificadas. Por eso, los porcentajes interanuales indican una dirección, no un valor exacto. Lo que no es una estimación: 250 solicitudes reales en cinco meses, cada una registrada con su valor, a 41 € cada una y con el presupuesto del año anterior.</p></div></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Qué lo hizo funcionar</span><p>La mayoría de las cuentas de captación de leads que rinden poco no tienen un problema de pujas. Tienen un problema de medición que parece un problema de pujas. Si las visitas de página cuentan como conversiones, el algoritmo compra encantado más visitas de página. El orden importa: definir qué es un lead real, medirlo bien y con valor, reconstruir la estructura según cómo buscan de verdad los clientes y, solo entonces, pedirle a Smart Bidding que encuentre más.</p></div>
      </>),
    },
    ledxpress: {
      metaTitle: 'LEDXpress — +365 % de ingresos SEO en 8 meses | pmax',
      metaDesc: 'Un programa SEO estructurado aumentó los ingresos de LEDXpress un 365 % en 8 meses — bases técnicas, contenido orientado a la intención y validación con datos de paid.',
      heroTitle: <>+365 % de ingresos en 8 meses — cómo el SEO estructurado reconstruyó el mix de canales de LEDXpress.</>,
      stats: [
        { num: '+365 %', label: 'Crecimiento mensual de ingresos en 8 meses' },
        { num: '+230 %', label: 'Clics orgánicos (1.030 → 3.430 / mes)' },
        { num: '+59 %', label: 'Tasa de conversión (1,45 % → 2,30 %)' },
        { num: '+46 %', label: 'Posición media de ranking (41,6 → 22,3)' },
      ],
      prose: (<>
        <div className="case-brief"><p>LEDXpress es una tienda online europea de iluminación LED, lámparas y componentes eléctricos. Cuando llegaron a nosotros, el negocio crecía — pero el crecimiento se compraba, no se ganaba. La mayor parte de los ingresos se generaba mediante anuncios de pago, y el aumento de los costes publicitarios comenzaba a comprimir el margen. El encargo era sencillo: construir un programa SEO escalable que entregue crecimiento sostenible, independientemente del gasto en medios.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: potencial SEO sin explotar</h2><p>El panorama en el kickoff era familiar para cualquiera que haya auditado una tienda de e-commerce de tamaño mediano. Las palabras clave comerciales importantes no tenían posiciones top. Las páginas de categoría y producto no estaban alineadas con la intención de búsqueda real. Los fundamentos técnicos de SEO solo estaban parcialmente en su lugar.</p></section>
        <div className="case-quote"><blockquote>«Estamos realmente satisfechos con la colaboración. Lo que destaca es que el equipo no solo ejecuta — piensa junto a nosotros y cuestiona nuestras suposiciones. Juntos hemos logrado un progreso real tanto en nuestro sitio web como en nuestra publicidad, siempre con el foco en el crecimiento sostenible y medible.»</blockquote><cite>Harrie Staps · LEDXpress</cite></div>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>SEO técnico como cimiento</h2><p>Ningún trabajo de contenido o posicionamiento se acumula sobre una base técnica rota. Así que empezamos ahí:</p><ul><li>Rastreo e indexación — URLs con parámetros limpias, fugas de navegación facetada, cadenas de canonicals y páginas que absorbían presupuesto de rastreo sin convertir jamás.</li><li>Velocidad de página — trabajo de Core Web Vitals en templates, pipeline de imágenes y etiquetas de terceros.</li><li>Enlazado interno — flujo de categoría a producto reestructurado para que la autoridad fluyera finalmente a las páginas que la necesitaban.</li><li>Datos estructurados — schema de Product, Offer, BreadcrumbList, Organization y Review en todo el catálogo.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Investigación de palabras clave basada en la intención</h2><p>El error de la mayoría de programas de SEO para e-commerce es optimizar para el tráfico. Nosotros optimizamos para los ingresos. Cada palabra clave se puntuó contra tres cosas: intención comercial, potencial de tráfico y el margen de los productos que sacaría a la superficie.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>La palanca que la mayoría de agencias SEO pasa por alto: datos de paid</h2><p>La forma más rápida de saber qué palabras clave generan realmente ingresos es mirar las que ya convierten en Google Ads. Usamos la cuenta de paid como un test A/B permanente para el targeting orgánico:</p><ul><li>Valor comercial de las palabras clave validado con datos de conversión en directo, no con estimaciones.</li><li>Términos long-tail rentables identificados, sobre los que la estrategia orgánica luego dobló la apuesta.</li><li>Ciclo de aprendizaje acortado de trimestres a semanas.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Los resultados, 8 meses después</h2><p>El número titular son los ingresos: <strong>+365 % de crecimiento mensual de ingresos en 8 meses</strong>. Pero el desglose importa más, porque muestra que el crecimiento es estructural:</p><ul><li><strong>+230 % clics orgánicos</strong> — de 1.030 a 3.430 por mes.</li><li><strong>+59 % tasa de conversión</strong> — del 1,45 % al 2,30 %.</li><li><strong>+46 % mejora de la posición media de ranking</strong> — de 41,6 a 22,3.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Un programa SEO de stack completo — técnico, contenido y off-page ejecutados como un solo workstream. Priorización basada en datos que usó los datos de conversión de paid para desriesgar cada apuesta orgánica. Y un enfoque implacable en tráfico de calidad de conversión en lugar de volumen de vanidad.</p></div>
      </>),
    },
    luxaflex: {
      metaTitle: 'Luxaflex — −93 % coste por lead, +3.191 % solicitudes | pmax',
      metaDesc: 'Paid search local convirtió un programa fallido de Luxaflex en una máquina de crecimiento del 3.191 % — reduciendo el coste por lead un 93 % en tres años.',
      heroTitle: <>Un programa de paid search fallido, reconstruido en una máquina de crecimiento del 3.191 % — siendo <em>genuinamente</em> local.</>,
      heroDeck: 'Luxaflex® es el líder del mercado en persianas, toldos y cierres, y uno de los mayores minoristas de las marcas de cortinas más conocidas. Nos contrataron para arreglar un programa de paid search de franquicia donde el coste era demasiado alto y las ventas demasiado bajas.',
      stats: [
        { num: '−93 %', label: 'Coste por lead — formularios de contacto y llamadas combinados' },
        { num: '+3.191 %', label: 'Crecimiento en solicitudes de contacto mensuales en tres años' },
        { num: '+527 %', label: 'Incremento en valor de conversión en la red de franquicias' },
        { num: '+270 %', label: 'Mejora de la tasa de conversión pese a un aumento dramático del tráfico' },
        { num: '+184 %', label: 'Visitas a showrooms en toda la red de distribuidores' },
        { num: '60+', label: 'Franquiciados en la red' },
      ],
      prose: (<>
        <div className="case-brief"><p>Los franquiciados de Luxaflex® ya habían utilizado paid media antes. No había funcionado — el coste por adquisición era demasiado alto y las ventas resultantes demasiado escasas para justificar la inversión. Nos pidieron que hiciéramos el trabajo correctamente: construir un programa de paid search que pudiera autofinanciarse y escalar en una red de franquicias nacional donde cada concesionario tenía diferente stock, diferentes plazos de entrega y diferente competencia local.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Primero los datos, antes de tocar los anuncios</h2><p>Lo primero que hicimos fue nada visible. Nos sentamos con cada franquiciado y aprendimos su ecosistema comercial, operativo y de promociones desde dentro — proceso de fabricación, plazos de entrega, margen bruto por familia de producto, y lo que el cliente típico de Luxaflex realmente quiere cuando descuelga el teléfono.</p><p>Solo cuando entendíamos la economía unitaria de cada concesionario decidíamos en qué canales apoyarnos. La respuesta no era más canales; era paid search bien hecho, enfocado en leads de alto volumen y bajo coste que los concesionarios pudieran realmente atender.</p></section>
        <blockquote className="case-pullquote"><p>«Entender la importancia de la búsqueda local para esta operación de franquicia fue el principal desbloqueador — y lo que las agencias anteriores seguían pasando por alto.»</p><cite>— EQUIPO DE MARKETING DE FRANQUICIAS LUXAFLEX</cite></blockquote>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>El 46 % de las búsquedas de Google son locales. La mayor parte de nuestro presupuesto de palabras clave no lo era.</h2><p>Los términos de marca eran valiosos pero tenían techo. El volumen de búsqueda — y la demanda realmente incremental — estaba en consultas long-tail sin marca que seguían estando ancladas geográficamente: «Persianas Madrid», «Toldos Barcelona», «Estores cerca de mí».</p><p>Reconstruimos la estructura de la cuenta en torno a cuatro capas de palabras clave que se solapan:</p><ul><li><strong>Marca</strong> — defensivo, presupuesto con tope, alta intención</li><li><strong>Producto genérico</strong> — demanda a nivel de categoría, cualificada por targeting de landing page</li><li><strong>Hiper-local</strong> — modificadores geográficos long-tail mapeados al franquiciado más cercano</li><li><strong>Basado en ofertas</strong> — promociones estacionales sincronizadas con el stock y la capacidad del franquiciado</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>La estacionalidad y la coordinación con los concesionarios hicieron el resto</h2><p>Las protecciones solares son un negocio estacional. Modelamos la estacionalidad por familia de producto y territorio de franquiciado, luego construimos de antemano los calendarios de pacing de creatividades y presupuesto.</p><p>La otra mitad del trabajo era coordinación poco glamurosa: check-ins semanales con los franquiciados para mantener las promociones consistentes entre anuncios, landing pages y stock en el showroom.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Lo que hicieron los números</h2><p>Tres años después, la misma red a través de la misma cuenta de Google Ads parecía un negocio diferente:</p><ul><li>Tasa de conversión <strong>+270 %</strong>, pese a que el tráfico subió bruscamente</li><li>Valor de conversión <strong>+527 %</strong></li><li>Conversiones mensuales <strong>+3.191 %</strong></li><li>Coste por conversión <strong>−93 %</strong></li></ul><p>Sin nuevo canal de medios. Sin producto milagroso. Solo una cuenta bien estructurada, targeting local honesto y la disciplina de mantener anuncios, landing pages y realidad del concesionario sincronizados.</p></section>
      </>),
    },
    preo: {
      metaTitle: 'PREO Software — +72 % clics orgánicos, +143 % página 1 | pmax',
      metaDesc: 'El SEO basado en contenido abrió la categoría de licencias de software de segunda mano para PREO — clics orgánicos +72 % y rankings en página 1 +143 % interanual.',
      heroTitle: '+72 % en clics orgánicos, +143 % en keywords en página 1 — cómo el SEO basado en contenido abrió una categoría B2B de nicho.',
      stats: [
        { num: '+72,2 %', label: 'Clics orgánicos interanual' },
        { num: '+17,7 %', label: 'Mejora de la posición media interanual' },
        { num: '+143 %', label: 'Rankings en página 1 vs. año anterior' },
        { num: '132', label: 'Keywords en página 1, 41 en top 5, 25 en top 3' },
      ],
      prose: (<>
        <div className="case-brief"><p>PREO Software AG es un trader especializado en licencias de software de segunda mano — una categoría que la mayoría de equipos de procurement no conoce hasta que alguien se la presenta. Los fundadores construyeron el negocio sobre la idea de que empresas de todo tamaño tienen licencias que ya no necesitan, y otras empresas necesitan licencias por las que no quieren pagar el precio completo. El mercado funciona. El problema era que casi nadie lo buscaba — porque casi nadie sabía que existía.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: un negocio que funciona con un techo de brand awareness</h2><p>PREO había conseguido cuentas enterprise reales a través de outbound y ventas directas. El producto funcionaba, la economía funcionaba, las referencias eran sólidas. Lo que no funcionaba era el inbound: el problema del producto de nicho limitaba la demanda orgánica porque los equipos de procurement no buscaban «licencias de software de segunda mano». Nuestro encargo: convertir la búsqueda orgánica en un segundo motor de crecimiento, de forma sostenible, sin atajos.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>El descubrimiento: el contenido tiene que hacer la educación</h2><p>En una categoría donde el comprador aún no sabe que la categoría existe, el SEO no puede ser un juego de volumen de palabras clave. Tiene que ser un juego de educación. El contenido tiene que enseñar a los responsables de procurement e IT qué es una licencia usada, cuándo es legal, cómo funciona en la práctica, cómo son realmente los ahorros — y solo entonces se vuelve posible la búsqueda «comprar a PREO».</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>La mecánica: contenido + estructura de palabras clave, funcionando como uno</h2><ul><li>Investigación de palabras clave en profundidad que mapeó el recorrido real del comprador — desde «cómo funcionan las licencias de software usadas» hasta «¿es legal comprar Microsoft 365 de segunda mano?» hasta consultas comerciales en el fondo del funnel.</li><li>Un programa de contenido construido alrededor de ese mapa — piezas long-form, páginas de comparación, explicadores legales, calculadoras de ahorro — cada uno vinculado a una intención de búsqueda específica.</li><li>Texto del sitio web reescrito para usar las palabras clave objetivo deliberadamente, al servicio de la claridad para el lector.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>El resultado: clics, posiciones y huella de categoría</h2><ul><li><strong>+72,2 % clics orgánicos interanual</strong> — no impresiones de vanidad, visitas reales de personas que investigan la categoría.</li><li><strong>+17,7 % posición media</strong> — mejora estructural del ranking en el conjunto de palabras clave seguidas.</li><li><strong>+143 % keywords en página 1 vs. año anterior</strong> — la huella de categoría creció, no solo el ranking en términos existentes.</li><li><strong>132 keywords en página 1, 41 en el top 5, 25 en el top 3</strong> — posiciones defendibles en las consultas comerciales que generan realmente consultas.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Aceptar que una categoría B2B de nicho necesita contenido que educa antes de vender — y combinar eso con una estrategia de palabras clave que lleva al comprador de la awareness a la intención. Luego la disciplina poco glamurosa de SEO técnico mensual y trabajo off-page deliberado, cada mes, sin interrupciones.</p></div>
      </>),
    },
    primundus: {
      metaTitle: 'PRIMUNDUS — SEO regional, +535 % impresiones | pmax',
      metaDesc: 'SEO regional reorientado al comprador real aumentó las impresiones de PRIMUNDUS un 535 % y los clics un 182 % — para un proveedor alemán de cuidados domiciliarios 24 horas.',
      heroTitle: '+535 % en impresiones, +182 % en clics — mediante una estrategia de SEO regional construida sobre cómo buscan realmente las familias que necesitan cuidados.',
      stats: [
        { num: '+535 %', label: 'Impresiones, últimos 6 meses vs. período anterior' },
        { num: '+182 %', label: 'Clics, últimos 6 meses vs. período anterior' },
        { num: '−9,95', label: 'Mejora de la posición media de ranking' },
        { num: '193', label: 'Keywords posicionando en página 1' },
      ],
      prose: (<>
        <div className="case-brief"><p>PRIMUNDUS es un proveedor alemán de cuidados domiciliarios en el segmento de cuidados 24 horas, que coloca cuidadoras polacas con familias de toda Alemania. Las cuidadoras están formadas internamente, hablan alemán con fluidez y se ocupan del cuidado, el acompañamiento y las tareas del hogar. La empresa ha colocado más de 10.000 cuidadoras en más de una década — pero la mayor parte de ese crecimiento vino de referencias, no de ser encontrados online. Nuestro encargo: hacer de la búsqueda orgánica el segundo motor de crecimiento.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: negocio sólido, huella digital escasa</h2><p>PRIMUNDUS es uno de los proveedores líderes en su segmento por volumen, pero la presencia orgánica del sitio web no lo reflejaba. Quien buscara fuera de consultas de marca no los habría encontrado. El objetivo era sostenible: aumentar el tráfico orgánico y, más importante, aumentar la proporción de consultas cualificadas provenientes de la búsqueda orgánica. Para hacerlo correctamente, necesitábamos una estrategia de SEO regional — una que alineara el sitio con cómo buscan realmente las familias en ciudades y regiones específicas cuando un padre o pareja necesita de repente cuidados continuos.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>El descubrimiento: el comprador no es el paciente</h2><p>Un trabajo temprano que reformó toda la estrategia. En esta categoría, quien busca casi nunca es quien recibe los cuidados. Es el hijo adulto, el cónyuge, la sobrina que gestiona la logística familiar. Buscan con un lenguaje diferente, en momentos diferentes, con objeciones diferentes a las del paciente. El sitio antiguo estaba escrito para el paciente. El nuevo tenía que estar escrito para el comprador.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>La mecánica: páginas regionales construidas sobre demanda real</h2><p>Una vez que mapeamos el panorama de palabras clave, emergió un patrón claro: la mejor práctica en esta categoría no es una página nacional única para «cuidados 24 horas». Es una red de páginas regionales, cada una dirigida a una ciudad o área de captación específica, cada una escrita para el comprador de esa región.</p><ul><li>Investigación de palabras clave en profundidad a nivel de ciudad — identificando qué regiones tenían demanda de búsqueda real que justificara una página dedicada.</li><li>Una nueva arquitectura de información — reconstruida alrededor de regiones, necesidades de cuidado y los momentos de decisión del comprador.</li><li>Contenido on-page reescrito con palabras clave objetivo usadas deliberadamente — escrito para que lea de forma natural para el familiar que busca.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>La capa técnica y off-page</h2><p>Ningún trabajo regional se acumula sin los cimientos debajo. SEO técnico habitual — rastreo, indexación, enlazado interno, datos estructurados, velocidad de página — complementado con un programa off-page deliberado y a largo plazo que construye backlinks de calidad de fuentes que importan en el panorama alemán de salud y cuidado de mayores. Las señales de confianza reforzaron las señales E-E-A-T que Google necesita para sentirse cómodo recomendando un sitio YMYL en una categoría sensible.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>El resultado: visibilidad que se convirtió en consultas</h2><ul><li><strong>+535 % impresiones</strong> en los últimos seis meses vs. los seis anteriores.</li><li><strong>+182 % clics</strong> en el mismo período — visibilidad que se traduce en tráfico cualificado.</li><li><strong>Posición media de ranking mejorada en 9,95</strong> — el tipo de mejora estructural difícil de perder.</li><li><strong>193 keywords en página 1</strong>, <strong>79 en el top tres</strong>, <strong>22 en posición uno</strong>.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Una estrategia de SEO regional que respetó cómo se comporta realmente la categoría — un comprador, muchas áreas de captación, todas profundamente locales. Una arquitectura del sitio reconstruida alrededor del comprador, no del paciente. Y la disciplina de combinar los fundamentos técnicos poco glamurosos con un programa off-page deliberado.</p></div>
      </>),
    },
    unisono: {
      metaTitle: 'Unisono Luxury Homes — +183 % leads por teléfono, +138 % CTR | pmax',
      metaDesc: 'SEO, Google Ads, Microsoft Ads y reconstrucción web para una marca de villas de lujo en Mallorca. +183 % en clics al número de teléfono, +138 % CTR orgánico interanual.',
      heroTitle: 'Unisono Luxury Homes — un programa multicanal construido alrededor de cómo reserva realmente un cliente de lujo.',
      stats: [
        { num: '+138 %', label: 'CTR orgánico interanual (0,8 % → 1,9 %)' },
        { num: '+14,7', label: 'Posiciones medias de ranking ganadas (34,9 → 20,2)' },
        { num: '+183 %', label: 'Clics en el número de teléfono interanual' },
        { num: '+8,8 %', label: 'Solicitudes de contacto de alquiler interanual' },
      ],
      prose: (<>
        <div className="case-brief"><p>Unisono Luxury Homes es una marca de villas de lujo de Mallorca — ventas y alquiler vacacional premium, con una clientela que investiga en tres idiomas y reserva por teléfono. Nuestro encargo: tener visibilidad orgánica en una categoría dominada por portales internacionales, gestionar Google y Microsoft Ads como canal de beneficio en lugar de línea de coste, y reconstruir el sitio web para que el trabajo anterior diera frutos.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>El punto de partida: una categoría dominada por portales</h2><p>Las búsquedas de alquiler de lujo en Mallorca las dominan un puñado de plataformas internacionales con presupuestos publicitarios de ocho cifras. Para una marca independiente — un equipo pequeño, un portfolio curado, un número de teléfono que la gente usa de verdad — posicionarse orgánicamente frente a ellos parece imposible sobre el papel.</p><p>No lo es. Solo necesita reglas de juego diferentes: intención más precisa, páginas más rápidas, mejor contenido, schema real y la paciencia para jugar a 12 meses cuando los portales están jugando a 12 semanas.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>La mecánica: cuatro canales, un calendario</h2><p>Cuatro disciplinas, ejecutadas como un único programa, auditadas semanalmente:</p><ul><li><strong>SEO.</strong> Clusters de temas construidos alrededor de la intención del comprador. Páginas de propiedades rediseñadas con schema adecuado, fotografía real y copy que responde la pregunta que realmente tiene un arrendatario de alto patrimonio. Hreflang implementado correctamente en inglés, alemán y español.</li><li><strong>Google Ads.</strong> Protección de marca, más búsqueda non-brand segmentada alrededor de la intención de alquiler de larga estancia y compra. Importaciones de conversiones offline desde el CRM.</li><li><strong>Microsoft Ads.</strong> A menudo ignorado en el segmento de lujo, nunca debería serlo. La audiencia de Bing sobre-indexa exactamente en el perfil demográfico que esta marca vende. CPCs más bajos, AOV más alto, economía de conversión 30–40 % mejor que Google en varios segmentos de alquiler.</li><li><strong>Desarrollo web.</strong> Reconstrucción completa del sitio — mismo diseño visual, nuevo stack tecnológico — tras diagnosticar que la plataforma legacy era el mayor freno individual a la conversión.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Los resultados orgánicos: mismo sitio, dramáticamente más eficiente</h2><ul><li><strong>CTR orgánico: 0,8 % → 1,9 %.</strong> Un incremento relativo del 138 %. La misma superficie en Google convierte ahora una proporción mucho mayor de impresiones en clics.</li><li><strong>Posición media: 34,9 → 20,2.</strong> De la página cuatro a la página dos de media.</li><li><strong>Impresiones normalizadas a 19.800</strong> — deliberadamente, al podar páginas escasas y de intención incorrecta.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Los resultados de conversión: donde se muestra realmente</h2><ul><li><strong>Clics en el número de teléfono: +183,33 % interanual.</strong> El evento más predictivo para este negocio. Quien hace clic en el número de teléfono, reserva.</li><li><strong>Solicitudes de alquiler: +8,77 % interanual.</strong> El formulario principal, creciendo sobre una base ya sólida.</li><li><strong>Solicitudes de contacto en alemán: +25 % interanual.</strong> Un área de crecimiento deliberado — uno de los mercados de origen de mayor margen para la marca.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Por qué funcionó: las respuestas aburridas</h2><ul><li><strong>Un calendario.</strong> SEO, Google, Microsoft y web funcionaron desde un ritmo semanal compartido — no cuatro agencias, cuatro roadmaps, cuatro conjuntos de prioridades.</li><li><strong>Reconstruir antes de optimizar.</strong> Ningún SEO o gasto de paid iba a arreglar un sitio que se arrastraba bajo carga y perdía formularios en silencio.</li><li><strong>El teléfono es un canal.</strong> En el alquiler de lujo, la llamada es la conversión. Optimizar el camino hacia ella — visible, clicable, con conciencia del idioma — produjo el mayor incremento individual del programa.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Lo que hizo que funcionara</span><p>Tratar a Unisono como una marca con cuatro superficies de crecimiento interconectadas en lugar de cuatro canales en fila. La visibilidad orgánica duplicó la tasa de clics de cada aparición en Google. El paid cubrió el long-tail sin marca. Microsoft Ads captó la audiencia de alto valor que Google tiene mal valorada. Y la reconstrucción del sitio hizo que las tres inversiones trabajaran más duro al aterrizar.</p></div>
      </>),
    },
    'vc-investor': {
      metaTitle: 'Inversor VC campaña LinkedIn — +50 % VTR, −48 % CPM | pmax',
      metaDesc: 'Campaña de LinkedIn por fases para un inversor VC de referencia en early-stage. +50 % view-through rate sobre el benchmark global de LinkedIn, −48 % CPM.',
      heroTitle: 'Cómo una campaña de LinkedIn por fases logró +50 % VTR y −48 % CPM para un inversor VC early-stage de referencia.',
      stats: [
        { num: '+50 %', label: 'Tasa de reproducción de vídeo sobre el benchmark global de LinkedIn' },
        { num: '−48 %', label: 'CPM por debajo del benchmark global de LinkedIn' },
        { num: '+45 %', label: 'CTR de vídeo en la fase de conversión sobre el estándar de sponsored content' },
        { num: '+250 %', label: 'CTR de conversión vs. fase de awareness' },
      ],
      prose: (<>
        <div className="case-brief"><p><em>Proyecto de 2020, dirigido por nuestro fundador Philipp Enders antes de fundar pmax.</em></p><p>Uno de los inversores de capital riesgo más grandes y activos en early-stage de Alemania — conocido por su trabajo con empresas tecnológicas — necesitaba trasladar sus eventos de networking presenciales de referencia al entorno digital durante la pandemia. El encargo: registros digitales eficientes en coste para un evento concebido para conectar startups, pensadores innovadores, operadores de primer nivel, expertos y visionarios. LinkedIn era la plataforma adecuada; la pregunta era cómo usarla correctamente.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Estrategia por fases — awareness, consideración, conversión</h2><p>El Campaign Manager de LinkedIn es más sofisticado de lo que la mayoría le da crédito. Usamos su targeting avanzado para ejecutar una campaña por fases de seis semanas: construir visibilidad en la fase uno, reducir a audiencias comprometidas en la fase dos, empujar hacia registros de alta intención en la fase tres.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Awareness — encontrar las salas relevantes</h2><p>La fase uno se dirigía a CTOs, CEOs, fundadores y personas senior en desarrollo de negocio, IT, operaciones y gestión de proyectos — más audiencias personalizadas construidas a partir de las listas propias del cliente. Les mostramos un vídeo de 30 segundos pulido presentando el evento con CTA directo de «registrarse».</p><div className="prose-callout"><div className="prose-callout-kicker">Una nota sobre la construcción de audiencias</div><p>¿No sabes a quién dirigirte? Pregunta a tu propio equipo. En lugar de especular en una sala de reuniones, habla con las personas de tu call center o equipo de ventas — los que realmente conocen a tus clientes.</p></div></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Consideración — donde se puso interesante</h2><p>Para la fase dos introdujimos un nuevo corte del vídeo para evitar la fatiga creativa y añadimos más «razones para creer». Nuevas variantes de copy añadieron un impulso basado en el tiempo para elevar la intención de registro. El corte de audiencia fue más preciso: retargeteamos a todos los que habían interactuado con el vídeo de awareness o la página de empresa del cliente, y dividimos a los espectadores de vídeo en dos cohortes — los que habían visto el 50 % y los que habían visto el 75 %.</p><div className="prose-callout"><div className="prose-callout-kicker">Incremento del CTR</div><p>El CTR de la fase dos fue un 200 % más alto que la fase uno. El objetivo de las fases es que evitas gastar la segunda mitad de tu presupuesto en personas que ya te dijeron que no les interesaba.</p></div></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Conversión — último impulso, audiencia más ajustada</h2><p>La fase tres lanzó un tercer vídeo contra la cohorte más ajustada — espectadores que habían visto el 75 % y el 97 % del asset anterior. Curiosamente, la cohorte del 75 % superó a la del 97 %. Todavía no tenemos una explicación completamente satisfactoria para ello y lo reportamos porque todo caso de estudio honesto debería tener al menos un resultado que no se puede explicar ordenadamente.</p><p>El CTR de la fase de conversión fue un +250 % más alto que la fase de awareness y un +17 % más alto que la de consideración — evidencia clara de que el estrechamiento progresivo de la audiencia estaba haciendo el trabajo que se suponía que debía hacer.</p></section>
        <div className="prose-callout"><div className="prose-callout-kicker">El resultado</div><p>Los objetivos de venta de entradas establecidos por el cliente se superaron. El coste por registro quedó sustancialmente por debajo del benchmark interno del cliente, y la campaña se convirtió en la plantilla para todos los eventos posteriores que la empresa realizó online durante los siguientes 18 meses. Lo que más importó fue la estructura por fases: el mismo presupuesto de medios, desplegado con audiencias progresivamente más ajustadas, produjo un CTR final un 250 % más alto que el equivalente de un único broadcast habría logrado.</p></div>
      </>),
    },
  } as Record<string, LocalizedCaseDetail>,

  blogPostDetail: {
'how-to-advertise-business-mallorca': {
      seoTitle: 'Publicidad en Mallorca: guía completa para negocios | pmax',
      toc: [
        'El mercado de Mallorca: qué lo hace diferente',
        'Google Ads en Mallorca',
        'Meta Ads para negocios en Mallorca',
        'TikTok Ads para turismo y hostelería',
        'LinkedIn Ads para B2B y servicios profesionales',
        'Cómo construir una estrategia multicanal',
      ],
      faqs: [
        {
          q: '¿Cuál es la mejor forma de anunciarse en Mallorca?',
          a: 'No existe un único canal óptimo — la respuesta correcta depende de tu tipo de negocio, el perfil de tu cliente y la época del año. Para búsquedas con alta intención de compra (inmobiliaria, servicios profesionales), Google Ads rinde mejor. Para turismo y hostelería en fase de descubrimiento, Meta y TikTok durante la ventana pre-viaje (febrero-junio) ofrecen los mejores resultados. Para servicios B2B dirigidos a la comunidad profesional expatriada, LinkedIn es el único canal con la precisión de targeting necesaria. La mayoría de negocios con éxito en Mallorca utilizan al menos dos canales con funciones complementarias.',
        },
        {
          q: '¿Cuánto debería gastar un negocio de Mallorca en publicidad digital?',
          a: 'Presupuestos mínimos viables en el mercado de Mallorca: Google Ads 800 €/mes, Meta Ads 500 €/mes (estacional), TikTok Ads 400 €/mes (estacional, marzo-octubre), LinkedIn Ads 1.000 €/mes. Por debajo de estos umbrales no se genera suficiente dato para optimizar de forma significativa. La mayoría de nuestros clientes consolidados con negocios estacionales gastan entre 1.500 y 4.000 €/mes en temporada alta y reducen de forma importante —o pausan completamente— en invierno.',
        },
        {
          q: '¿Funcionan los Google Ads en Mallorca?',
          a: 'Sí, para las categorías adecuadas. Google Ads funciona muy bien para inmobiliaria, servicios jurídicos, medicina privada, asesorías y cualquier negocio en el que los clientes buscan con una intención de compra concreta. Rinde menos para negocios orientados al descubrimiento — nadie busca "buen restaurante en Mallorca" antes de llegar a la isla; los encuentran en Instagram o Google Maps el mismo día. El geo-targeting debe configurarse con precisión: un targeting amplio de España malgasta presupuesto en clics de la Península sin ninguna intención relacionada con Mallorca.',
        },
        {
          q: '¿Cuál es la mejor plataforma para llegar a turistas alemanes en Mallorca?',
          a: 'A los turistas alemanes se les alcanza mejor en origen — en Alemania, Austria o Suiza, antes de que reserven. Meta (Instagram y Facebook) con creatividades en alemán orientadas por intereses de viaje y señal geográfica es el canal de awareness más rentable. Google Search en alemán para búsquedas específicas de Mallorca ("Finca Mallorca mieten", "Hotel Mallorca buchen") captura búsquedas de alta intención en la fase de consideración. Las campañas en alemán requieren copy, creatividades y landing pages en alemán — aquí es donde la mayoría de anunciantes de Mallorca se quedan cortos.',
        },
        {
          q: '¿Es efectiva la publicidad en redes sociales para negocios estacionales en Mallorca?',
          a: 'Sí, pero el timing es la variable crítica. La publicidad en redes sociales para negocios estacionales en Mallorca funciona mejor como acción de awareness pre-temporada — corriendo de febrero a mayo para alcanzar a los turistas en su fase de consideración, antes de que confirmen sus reservas. Empezar anuncios en junio significa competir por atención contra marcas que ya han construido awareness a CPMs más bajos. Los negocios que más aprovechan Meta y TikTok en Mallorca planifican su calendario creativo en enero y arrancan en febrero.',
        },
      ],
      prose: (
        <>
          <p>Mallorca no es un mercado local normal. La población permanente es de aproximadamente 900.000 habitantes &mdash; pequeña para los estándares europeos. Pero sobre esa base se asienta una economía turística que representa en torno al 70 % del PIB de las Islas Baleares. Cerca de 10 millones de visitantes llegan cada año.</p>
          <p>Turistas alemanes: 3,7 millones al año, el 37 % del total de visitantes, con un gasto medio de &euro;1.200 por viaje según las estadísticas de turismo de las Islas Baleares. Turistas británicos: 1,6 millones al año, el 16 % del total. Estos dos grupos &mdash; más la población residente permanente de la isla &mdash; no tienen casi nada en común en términos de comportamiento de compra, idioma o uso de plataformas. Tu estrategia publicitaria debe abordarlos por separado.</p>
          <p>Esta guía cubre todos los canales de pago principales disponibles para negocios en Mallorca, con presupuestos específicos y contexto propio de la isla que las guías genéricas de agencias suelen omitir. Somos una <a href="/marketing-agency-mallorca/">agencia de marketing con sede en Calvià</a>. Este es el mercado en el que trabajamos cada día.</p>

          <h2 id="mallorca-market">El mercado de Mallorca: qué lo hace diferente</h2>
          <p>Tres hechos definen el panorama publicitario en Mallorca.</p>
          <p><strong>Dos mercados, una isla.</strong> La población permanente ronda los 900.000 habitantes. La economía turística &mdash; aproximadamente el 70 % del PIB balear &mdash; trae cerca de 10 millones de visitantes al año. Los turistas alemanes son el grupo más numeroso: 3,7 millones al año, con un gasto medio de &euro;1.200 por viaje. Turistas británicos: 1,6 millones al año. Estos grupos tienen comportamientos de descubrimiento, preferencias de idioma y plazos de reserva fundamentalmente distintos. Una única estrategia rara vez sirve a ambos.</p>
          <p><strong>La temporada comprime la ventana.</strong> El turismo transcurre de abril a octubre. Julio y agosto son temporada alta. Un negocio orientado al turismo que empieza a anunciarse en junio ya ha perdido la ventana de consideración pre-viaje &mdash; los turistas alemanes y británicos investigan y reservan con 4&ndash;12 semanas de antelación. Las campañas que mejor rinden en nuestra cartera arrancan en febrero.</p>
          <p><strong>El alemán es una ventaja competitiva desaprovechada.</strong> El 37 % de los visitantes anuales de Mallorca son alemanes. La mayoría busca, navega y reserva en alemán. Sin embargo, la mayor parte de la publicidad digital en Mallorca está en español o inglés. Las campañas bien estructuradas en alemán &mdash; dirigidas a turistas alemanes en origen, antes de que reserven, en su propio idioma &mdash; son la oportunidad más infraexplotada de este mercado. La mayoría de agencias de habla inglesa no operan en alemán. La mayoría de agencias españolas tampoco.</p>

          <h2 id="google-ads-mallorca">Google Ads en Mallorca</h2>
          <p>Google Ads es el canal adecuado para las búsquedas de alta intención en Mallorca: inmobiliaria, servicios jurídicos, asesorías, medicina privada, servicios profesionales de cualquier tipo. Quien busca con intención concreta y dispuesto a actuar aparece primero en Google Search.</p>
          <p><strong>El geo-targeting requiere precisión.</strong> Targetear &ldquo;España&rdquo; de forma amplia atrae tráfico de Madrid y Barcelona sin ninguna intención de visitar tu negocio en Mallorca. Construimos campañas con geo-targeting específico de la isla más cobertura extendida para turistas que buscan desde Alemania y el Reino Unido antes de salir &mdash; dos configuraciones muy distintas que la mayoría de setups de un solo mercado pasan por alto.</p>
          <p><strong>El volumen de búsqueda en alemán está desatendido.</strong> &ldquo;Finca mieten Mallorca&rdquo;, &ldquo;Immobilien Mallorca kaufen&rdquo;, &ldquo;Zahnarzt Mallorca&rdquo; &mdash; las consultas en alemán para servicios específicos de Mallorca generan volumen real y afrontan mucha menos competencia que sus equivalentes en inglés. Anuncios en alemán apuntando a landing pages en alemán, servidos a usuarios en Alemania antes de su viaje, convierten a tasas que la mayoría de anunciantes de Mallorca no están capturando.</p>
          <p><strong>Estrategia de presupuesto: anual vs estacional.</strong> Los negocios de servicios profesionales e inmobiliaria anuncian todo el año con una estacionalidad relativamente plana. Los negocios dependientes del turismo concentran la inversión en el primer trimestre para captar la investigación pre-viaje y la mantienen durante el pico de temporada.</p>
          <p>Presupuesto mínimo viable: &euro;800/mes. Por debajo, el volumen de datos es demasiado escaso para optimizar de forma significativa. Lee nuestra guía completa: <a href="/es/blog/google-ads-mallorca/">Google Ads en Mallorca</a>. Nuestra página de <a href="/es/services/google-ads/">servicio de Google Ads</a> explica cómo estructuramos las campañas. Para referencias de costes en alemán, ver nuestra guía sobre <a href="/es/blog/was-kostet-google-ads/">was kostet Google Ads</a>.</p>

          <h2 id="meta-ads-mallorca">Meta Ads para negocios en Mallorca</h2>
          <p>Meta es el canal de descubrimiento dominante para hostelería, turismo y negocios B2C en Mallorca. Es donde la gente encuentra restaurantes, experiencias y alojamiento vacacional antes de que cristalice la intención de compra.</p>
          <p><strong>La ventana pre-viaje del turista.</strong> Los usuarios alemanes de Instagram que van a viajar a Mallorca están activos en la plataforma 4&ndash;8 semanas antes de salir. Las Instagram Stories y Reels dirigidos a audiencias de habla alemana por interés de viaje y señal geográfica superan de forma consistente al targeting en ruta para nuestros clientes de hostelería. Un usuario en Múnich investigando beach clubs en Mallorca vale mucho más que uno que ya ha reservado y llegado.</p>
          <p><strong>El timing estacional lo es todo.</strong> Las campañas de Meta orientadas al turista deben arrancar en febrero-marzo, alcanzar el pico en mayo-junio para las reservas pre-viaje, y continuar hasta octubre. Los presupuestos planos durante todo el año en negocios estacionales malgastan dinero en invierno y pierden la ventana de consideración pre-viaje.</p>
          <p><strong>Campañas locales todo el año.</strong> Los negocios que atienden a residentes permanentes &mdash; dentistas, gimnasios, despachos jurídicos &mdash; siguen estrategias fundamentalmente distintas: targeting de radio local, presupuesto constante durante todo el año, sin rampa estacional.</p>
          <p>Presupuesto mínimo viable: &euro;500/mes en temporada. Para enfoques específicos de hostelería, ver nuestra <a href="/es/industries/hospitality/">página de sector hostelero</a>. Para la cuestión agencia vs interno, lee nuestra guía: <a href="/es/blog/meta-ads-agency-vs-in-house/">Meta Ads: agencia vs in-house</a>. La página de <a href="/es/services/paid-social/">servicio de paid social</a> explica cómo gestionamos campañas de Meta de principio a fin.</p>

          <h2 id="tiktok-ads-mallorca">TikTok Ads para turismo y hostelería</h2>
          <p>TikTok se ha convertido en un canal de pago serio para negocios de turismo y experiencias en Mallorca. El contenido orgánico que más vistas genera en la isla &mdash; excursiones en catamarán, beach clubs, restaurantes en la sierra, senderismo al amanecer &mdash; encaja directamente con los formatos de anuncio de TikTok que rinden.</p>
          <p>TikTok funciona para negocios de Mallorca cuando tienes un producto visualmente atractivo, una base de clientes de entre 18 y 34 años y capacidad para producir vídeo corto de forma constante. No funciona bien para servicios B2B, servicios profesionales con ciclos de venta largos, ni para inmobiliaria de alto ticket &mdash; distinto formato de contenido, distinta audiencia, distinta plataforma.</p>
          <p><strong>El creativo con conciencia de temporada es la mecánica de mayor rendimiento.</strong> &ldquo;Reserva ahora &mdash; quedan 3 plazas en julio.&rdquo; Los creativos basados en disponibilidad con sensación real de urgencia son algo que los anuncios de imagen estática no pueden replicar. Y es especialmente adecuado para el mercado estacional de Mallorca, donde la escasez es real y la urgencia temporal es alta.</p>
          <p>Presupuesto mínimo viable: &euro;400/mes, de marzo a octubre. Lee nuestra guía dedicada: <a href="/es/blog/tiktok-ads-mallorca-tourism/">TikTok Ads para turismo en Mallorca</a>.</p>

          <h2 id="linkedin-ads-mallorca">LinkedIn Ads para B2B y servicios profesionales</h2>
          <p>Los LinkedIn Ads son caros en todas partes, incluida Mallorca. Los CPCs típicos se mueven entre &euro;4 y &euro;8. Pero para casos de uso específicos son el único canal que alcanza a la audiencia correcta con la precisión de targeting necesaria.</p>
          <p>Casos de uso específicos de Mallorca donde la economía funciona:</p>
          <ul>
            <li><strong>Servicios B2B para la comunidad profesional expatriada</strong> &mdash; asesores fiscales, abogados, consultores corporativos que sirven a empresarios de origen alemán y británico residentes en la isla</li>
            <li><strong>Inmobiliaria dirigida a compradores DACH de alto poder adquisitivo</strong> &mdash; targeting por función y nivel de seniority de profesionales de alto cargo en Alemania, Austria y Suiza que son compradores activos en el mercado de lujo inmobiliario de Mallorca</li>
            <li><strong>Servicios profesionales para empresas con operaciones en Mallorca</strong> &mdash; servicios náuticos, logística, viajes corporativos, servicios lingüísticos</li>
          </ul>
          <p>El mercado B2B de Mallorca es pequeño en LinkedIn. Planifica para frecuencia antes que para alcance &mdash; la exposición repetida a una audiencia definida de 5.000&ndash;15.000 personas rinde mejor que extenderse en una lista más amplia con menor frecuencia.</p>
          <p>Presupuesto mínimo viable: &euro;1.000/mes. Lee nuestra <a href="/es/blog/linkedin-ads-b2b-spain/">guía de LinkedIn Ads B2B para España</a> y nuestra <a href="/es/industries/real-estate/">página de sector inmobiliario</a>.</p>

          <h2 id="multi-channel">Cómo construir una estrategia multicanal</h2>
          <p>Ningún canal por sí solo cubre todo el recorrido del cliente en Mallorca. Los negocios que crecen más rápido combinan canales de forma deliberada &mdash; cada uno asignado a la fase y audiencia correctas.</p>
          <p>Un framework simplificado para la mayoría de negocios de turismo u hostelería en Mallorca:</p>
          <ul>
            <li><strong>Awareness (febrero-abril):</strong> Meta y TikTok dirigidos a audiencias alemanas y británicas por interés y señal geográfica &mdash; alcanza a los turistas en la fase de consideración pre-viaje</li>
            <li><strong>Consideración (marzo-junio):</strong> Google Search para consultas con intención; retargeting de Meta a visitantes de la web y visualizadores de vídeo</li>
            <li><strong>Conversión (mayo-agosto):</strong> Google Performance Max con datos reales de reserva alimentados como conversiones offline; inversión mínima en awareness, máximo foco en conversión</li>
            <li><strong>Retención (octubre-noviembre):</strong> Email a huéspedes anteriores; Meta Custom Audiences para reservas directas repetidas, evitando la comisión de las OTAs</li>
          </ul>
          <p>Comparativa de plataformas por tipo de negocio:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Plataforma</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Ideal para</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Temporada</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Presupuesto mín.</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: 'Google Ads', best: 'Inmobiliaria, servicios profesionales', season: 'Todo el año', budget: '€800/mes' },
                  { platform: 'Meta Ads', best: 'Hostelería, restaurantes, B2C', season: 'Abr–Oct pico', budget: '€500/mes' },
                  { platform: 'TikTok Ads', best: 'Turismo, excursiones, experiencias', season: 'Mar–Oct', budget: '€400/mes' },
                  { platform: 'LinkedIn Ads', best: 'B2B, servicios profesionales, expats', season: 'Todo el año', budget: '€1.000/mes' },
                  { platform: 'Pinterest Ads', best: 'Decoración, bodas, lifestyle', season: 'Todo el año', budget: '€300/mes' },
                ].map(row => (
                  <tr key={row.platform} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8', fontWeight: 500 }}>{row.platform}</td>
                    <td style={{ padding: '10px 16px', color: '#949494', fontSize: 12 }}>{row.best}</td>
                    <td style={{ padding: '10px 16px', color: '#949494', fontSize: 12, whiteSpace: 'nowrap' }}>{row.season}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.budget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Este es un punto de partida, no una prescripción. Un hotel boutique de 12 habitaciones sigue una estrategia muy diferente a la de un grupo de restaurantes con tres locales. El mix de canales que tiene sentido para una agencia inmobiliaria no se parece en nada al que funciona para una empresa de alquiler de barcos.</p>
          <p>Nuestro <a href="/es/services/paid-social/">servicio de paid social</a> cubre Meta, TikTok, Pinterest y LinkedIn. Nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a> cubre Search, Shopping y Performance Max. Para SEO orgánico y SEO local, ver nuestra página de <a href="/seo-company-mallorca/">empresa de SEO en Mallorca</a>. Para contexto específico de hostelería, nuestro caso de estudio sobre <a href="/es/blog/hotel-direct-bookings/">reservas directas de hotel</a> explica cómo Mar y Roca redujo su dependencia de las OTAs en 11 semanas. Y nuestro servicio de <a href="/es/services/ai-visibility/">visibilidad en IA</a> es cada vez más relevante para negocios de Mallorca que quieren aparecer en las recomendaciones locales y de viajes generadas por IA.</p>
          <p>¿Esto encaja con tu negocio? <a href="/es/contact/?topic=how-to-advertise-business-mallorca">Cuéntanos brevemente tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'was-kostet-google-ads': {
      title: 'Cuánto cuesta Google Ads en 2026: lo que pagas de verdad',
      deck: 'Una guía honesta y concreta sobre costes de Google Ads. CPCs medios por sector en Alemania, la ecuación de coste total, tres escenarios de presupuesto — y una agencia inmobiliaria en Palma que redujo el coste por lead de 200 € a 83 €.',
      toc: [
        'Cómo funciona el precio de Google Ads de verdad',
        'CPCs medios por sector en Alemania',
        'La ecuación de coste total',
        'Escenarios de presupuesto: qué consigues de verdad con 500 €, 2.000 € y 5.000 €',
        'Un caso inmobiliario en Palma',
        'Los clics baratos no son clics rentables',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta Google Ads al mes en Alemania?',
          a: 'No hay un coste mensual fijo: Google Ads funciona mediante subasta. Tu gasto mensual es CPC &times; clics, determinado por tu límite de presupuesto, la competencia por las palabras clave y el Quality Score. Un negocio local pequeño puede empezar con 500 €/mes en inversión publicitaria y generar leads relevantes. Una cuenta de e-commerce competitiva puede necesitar 5.000 €+/mes para alcanzar un volumen estadísticamente útil. La mayoría de pymes con las que trabajamos operan entre 1.500 y 8.000 €/mes en inversión, más una tarifa de gestión si utilizan una agencia.',
        },
        {
          q: '¿Cuál es el CPC medio de Google Ads en España?',
          a: 'Los CPCs en España son generalmente un 15&ndash;25 % inferiores a los alemanes en categorías equivalentes, debido a menor competencia entre anunciantes. En la práctica, una agencia inmobiliaria en Palma puede pagar entre 1,80 y 2,20 €/clic en términos de búsqueda de propiedades, frente a 2,40&ndash;3,00 € en una campaña similar en Múnich. Son rangos indicativos; tu CPC real depende del Quality Score, la especificidad de las palabras clave y la dinámica de subasta.',
        },
        {
          q: '¿Cuál es el presupuesto mínimo con el que merece la pena empezar en Google Ads?',
          a: '500 €/mes en inversión puede funcionar para un negocio de servicios local con targeting estrecho, una conversión de alto margen y una landing page bien optimizada. Por debajo de 500 €/mes rara vez se generan datos suficientes para que el algoritmo optimice de forma significativa, y los límites de gasto a nivel de campaña impiden hacer pruebas sistemáticas. En general recomendamos 1.000 €/mes como mínimo realista para una campaña que pueda aprender y mejorar.',
        },
        {
          q: '¿Cuánto cuesta la gestión de Google Ads?',
          a: 'Los honorarios de gestión de agencia varían mucho. El estándar del sector es o bien un porcentaje de la inversión publicitaria (habitualmente el 10&ndash;15 %) o una tarifa mensual fija. Los modelos de porcentaje crean un incentivo para aumentar tu presupuesto en lugar de mejorar la eficiencia &mdash; pmax cobra tarifas mensuales fijas para evitarlo. Las tarifas fijas para cuentas de pymes suelen rondar los 500&ndash;2.000 €/mes según la complejidad de la cuenta y el número de campañas y canales gestionados.',
        },
        {
          q: '¿Es Google Ads más barato que Meta Ads?',
          a: 'Depende de lo que entiendas por más barato. Meta Ads suele tener CPCs más bajos &mdash; a menudo 0,30&ndash;0,80 € en audiencias amplias &mdash; pero menor intención de conversión. Google Search Ads captura personas que buscan activamente lo que vendes; Meta Ads interrumpe a las personas mientras hacen scroll. En campañas de respuesta directa donde la intención de compra impulsa el rendimiento, Google Search suele generar un coste por lead más bajo pese al CPC más alto, porque la calidad del tráfico es mayor. Para awareness y retargeting, Meta suele ser más eficiente en coste.',
        },
      ],
      prose: (
        <>
          <p>La pregunta más habitual de los negocios que consideran Google Ads por primera vez es alguna versión de: &ldquo;¿cuánto cuesta?&rdquo; La respuesta honesta es: depende, y es más complicado de lo que la mayoría de guías reconoce.</p>
          <p>No hay una tarifa fija. Google Ads funciona con una subasta. Pagas cuando alguien hace clic en tu anuncio, a un precio determinado en tiempo real por la competencia, la relevancia y la calidad de tu propia cuenta. Esta guía explica cómo funciona esto de verdad, cómo son los costes medios por sector en Alemania y qué entregan de forma realista tres presupuestos mensuales distintos en 2026.</p>

          <h2 id="how-pricing-works">Cómo funciona el precio de Google Ads de verdad</h2>
          <p>Google Ads no es una compra de espacio publicitario. Cada vez que alguien realiza una búsqueda, se activa una subasta automatizada. Todos los anunciantes que pujan por palabras clave relevantes entran en la subasta. Google los evalúa a todos y decide quién aparece, en qué posición y a qué precio.</p>
          <p>El ganador no es quien más puja. Google utiliza el Ad Rank &mdash; una métrica compuesta por tu puja, tu Quality Score y varios otros factores, como el uso de extensiones de anuncio y el porcentaje de clics esperado. El Quality Score es una valoración del 1 al 10 de la relevancia de tu anuncio y tu landing page para la búsqueda. Un Quality Score de 8 significa que pagas menos por clic que un competidor con puntuación 4, aunque pujéis lo mismo. No es un detalle técnico. Afecta de forma material a lo que pagas.</p>
          <p>En cuanto a la facturación: la mayoría de campañas de Search para pymes funcionan en coste por clic (CPC). Estableces una puja máxima de CPC &mdash; el límite de lo que estás dispuesto a pagar por clic &mdash; y la subasta determina el importe real, que suele ser inferior. Las campañas de Display y YouTube también pueden funcionar en CPM (coste por mil impresiones), aunque para la mayoría de anunciantes nuevos en Google Ads, el CPC en Search es el mecanismo principal que hay que entender.</p>
          <p>Las estrategias de Smart Bidding &mdash; CPA objetivo, ROAS objetivo, Maximizar conversiones &mdash; automatizan la puja dentro de la subasta. Requieren datos de conversión para funcionar: una campaña necesita aproximadamente 30&ndash;50 conversiones en 30 días antes de que Smart Bidding pueda optimizar eficazmente. Por debajo de ese umbral, la puja manual o el CPC mejorado son más fiables.</p>

          <h2 id="cpc-by-industry">CPCs medios por sector en Alemania</h2>
          <p>Los CPCs medios varían significativamente por sector, porque la competencia varía. En un sector donde un solo cliente convertido vale decenas de miles de euros, los anunciantes pujan de forma agresiva. En sectores con alto volumen y márgenes estrechos, pujan de forma conservadora.</p>
          <p>Estos son los CPCs medios en ocho sectores en Alemania, basados en los benchmarks de WordStream 2024 de Google Ads:</p>

          <div style={{ margin: '32px 0', overflowX: 'auto' }}>
            <svg viewBox="0 0 560 280" style={{ width: '100%', maxWidth: 560, display: 'block' }} aria-label="Average Google Ads CPC by industry in Germany">
              {([['€4', 50], ['€3', 95], ['€2', 140], ['€1', 185]] as [string, number][]).map(([label, y]) => (
                <g key={label}>
                  <line x1={65} y1={y} x2={498} y2={y} stroke="#1e1e28" strokeWidth={1} />
                  <text x={58} y={y + 4} fontSize={9} fill="#6b6b6b" textAnchor="end" fontFamily="var(--font-mono)">{label}</text>
                </g>
              ))}
              {([
                ['Legal', 3.80, 65],
                ['Finance', 3.40, 121],
                ['B2B SaaS', 2.90, 177],
                ['Real estate', 2.60, 233],
                ['Healthcare', 2.10, 289],
                ['Home svcs', 1.70, 345],
                ['Hospitality', 1.30, 401],
                ['E-commerce', 0.90, 457],
              ] as [string, number, number][]).map(([industry, cpc, bx]) => {
                const h = Math.round(180 * cpc / 4)
                const by = 230 - h
                return (
                  <g key={industry}>
                    <rect x={bx} y={by} width={38} height={h} fill="#3cffd0" rx={2} />
                    <text x={bx + 19} y={by - 6} fontSize={10} fill="#3cffd0" textAnchor="middle" fontFamily="var(--font-mono)">&euro;{cpc.toFixed(2)}</text>
                    <text
                      x={bx + 19}
                      y={248}
                      fontSize={9}
                      fill="#6b6b6b"
                      textAnchor="end"
                      fontFamily="var(--font-mono)"
                      transform={`rotate(-42 ${bx + 19} 248)`}
                    >{industry}</text>
                  </g>
                )
              })}
              <line x1={65} y1={230} x2={498} y2={230} stroke="#2d2d2d" strokeWidth={1} />
            </svg>
            <p style={{ fontSize: 11, color: '#6b6b6b', fontFamily: 'var(--font-mono)', marginTop: 8 }}>Fuente: WordStream 2024 Google Ads benchmarks &middot; mercado alemán &middot; medias orientativas</p>
          </div>

          <p>Los servicios jurídicos y financieros tienen los CPCs más altos porque un solo cliente convertido vale miles de euros en honorarios. El e-commerce está en el extremo inferior &mdash; CPCs más bajos, pero también ticket medio más bajo, lo que hace que los números de las tasas de conversión sean proporcionalmente más ajustados. La hostelería está en el rango inferior, pero la estacionalidad genera picos de CPC significativos en los periodos punta de reservas que las medias anuales no recogen.</p>
          <p>Son benchmarks, no garantías. Tu CPC real depende del Quality Score, la selección concreta de palabras clave, el targeting geográfico y cuántos competidores están pujando activamente en tu subasta. Los CPCs reales pueden situarse un 30&ndash;40 % por encima o por debajo de estas cifras.</p>

          <h2 id="total-cost-equation">La ecuación de coste total</h2>
          <p>El CPC solo no te dice lo que cuesta Google Ads. La ecuación completa tiene más variables.</p>
          <p><strong>Inversión publicitaria</strong> = CPC &times; clics. Con un CPC medio de 2,10 € y 500 clics en un mes, tu inversión es de 1.050 €.</p>
          <p><strong>Los clics no son conversiones.</strong> Si tu landing page convierte al 4 % &mdash; 1 de cada 25 visitantes rellena un formulario, llama o compra &mdash; esos 500 clics producen 20 leads. Tu coste por lead es de 52,50 €.</p>
          <p><strong>El Quality Score afecta a cada paso.</strong> Un Quality Score bajo infla tu CPC, lo que infla tu coste por lead aunque la tasa de conversión se mantenga constante. Mejorar el Quality Score de 4/10 a 7/10 en una palabra clave competitiva puede reducir el CPC un 30&ndash;40 % &mdash; lo que significa un 30&ndash;40 % más de clics con el mismo presupuesto y, proporcionalmente, más leads.</p>
          <p><strong>Honorarios de gestión.</strong> Si gestionas Google Ads a través de una agencia, espera un honorario de gestión además de la inversión publicitaria. La mayoría de agencias cobran o bien un porcentaje de la inversión (10&ndash;15 %) o una tarifa mensual fija. Los modelos de porcentaje crean un incentivo para hacer crecer tu presupuesto en lugar de mejorar la eficiencia. pmax cobra tarifas mensuales fijas &mdash; nuestra <a href="/es/services/google-ads/">página de servicio de Google Ads</a> explica el razonamiento.</p>
          <p><strong>Coste total de Google Ads</strong> = inversión publicitaria + honorario de gestión. Un negocio que invierte 2.000 €/mes en publicidad y 700 €/mes en honorarios de gestión gasta 2.700 €/mes en total. Ese es el número que importa al calcular el retorno.</p>

          <h2 id="budget-scenarios">Escenarios de presupuesto: qué consigues de verdad con 500 €, 2.000 € y 5.000 €</h2>
          <p><strong>500 €/mes de inversión publicitaria.</strong> Con un CPC medio de 2,00 €, esto compra aproximadamente 250 clics al mes. Con un CVR de landing page del 4 %: 10 leads. Coste por lead: 50 €. Esto funciona para un negocio de servicios local con una conversión de alto margen, un targeting geográfico estrecho y una landing page bien optimizada. No funciona para categorías de e-commerce competitivas ni para ningún negocio que intente cubrir varias ciudades simultáneamente. Con 500 €/mes, el targeting y la landing page deben ser muy precisos. Las campañas limitadas por presupuesto a este nivel rara vez generan suficientes datos de conversión para Smart Bidding &mdash; el CPC manual o el CPC mejorado son la opción más fiable.</p>
          <p><strong>2.000 €/mes de inversión publicitaria.</strong> Con un CPC de 2,00 €: aproximadamente 1.000 clics al mes. Con un CVR del 4 %: 40 leads. Coste por lead: 50 €. La diferencia respecto a los 500 €/mes no es solo el volumen. Con 2.000 €/mes tienes datos suficientes para hacer tests A/B de copy de anuncio con significado, para identificar qué temas de palabras clave convierten y para construir audiencias de remarketing con un tamaño relevante. El algoritmo tiene señal suficiente para empezar a optimizar las pujas automáticamente. Las campañas limitadas por presupuesto empiezan a convertirse en campañas limitadas por puja, lo que significa que tus objetivos &mdash; y no tu límite diario &mdash; se convierten en la variable restrictiva. Smart Bidding se vuelve viable.</p>
          <p><strong>5.000 €/mes de inversión publicitaria.</strong> A este nivel, la mayoría de campañas dejan de estar limitadas por presupuesto. Tienes volumen suficiente para correr Performance Max junto a Search, para probar varias variantes de landing page simultáneamente y para construir remarketing segmentado en todo el inventario de Google. Con 5.000 €/mes, la estructura de campaña y la estrategia de puja importan más que el presupuesto &mdash; porque el presupuesto rara vez es el cuello de botella. Puedes añadir capas de señales de audiencia, lanzar campañas de competencia y usar el testing de asset groups en Performance Max con resultados estadísticamente útiles.</p>

          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Escenario</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Clics al mes</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Leads (4 % CVR)</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Coste / lead</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: '500 € / mes', clicks: '~250', leads: '~10', cpl: '€50' },
                  { label: '2.000 € / mes', clicks: '~1.000', leads: '~40', cpl: '€50' },
                  { label: '5.000 € / mes', clicks: '~2.500', leads: '~100', cpl: '€50' },
                ].map(row => (
                  <tr key={row.label} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.label}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.clicks}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.leads}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cpl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: '#6b6b6b', marginTop: -16, marginBottom: 24 }}>Solo orientativo. Basado en un CPC medio de 2,00 € y un CVR de landing page del 4 %. Las cifras reales dependen del sector, la competencia por palabras clave y la calidad de la cuenta.</p>

          <h2 id="palma-real-estate">Un caso inmobiliario en Palma</h2>
          <p>Uno de nuestros clientes es una agencia inmobiliaria en Palma. Cuando llegaron a nosotros, invertían 800 €/mes en Google Ads y generaban aproximadamente cuatro leads al mes. Coste por lead: 200 €.</p>
          <p>El problema no era el presupuesto. Era la estructura. La cuenta corría con palabras clave en concordancia amplia sin lista de palabras negativas, enviando tráfico a una página de inicio con once campos de formulario y sin un call to action claro. Los Quality Scores promediaban 3&ndash;4/10, lo que inflaba los CPCs muy por encima de lo que las palabras clave merecían en ese mercado.</p>
          <p>Reestructuramos: concordancia exacta y de frase en las palabras clave de mayor intención, una landing page simplificada con formulario de dos campos y un único CTA, una lista de palabras negativas con 240 términos y ajustes de puja por hora del día y dispositivo. También aumentamos el presupuesto a 1.500 €/mes &mdash; no porque más gasto fuera la solución principal, sino porque una cuenta bien estructurada necesita volumen suficiente para que funcione Smart Bidding. El algoritmo requiere datos de conversión. Con 800 €/mes y una estructura defectuosa, casi no recibía ninguno.</p>
          <p>Tras 60 días: 18 leads al mes a 83 € de coste por lead. El mismo mercado, la misma agencia, el mismo producto. La inversión publicitaria subió un 87,5 %. Los leads aumentaron un 350 %. El coste por lead bajó un 58,5 %.</p>
          <p>Esto es lo que hace una reestructuración. Más gasto en una estructura defectuosa produce proporcionalmente más desperdicio. Primero reestructura, luego escala. Más resultados en nuestra <a href="/es/cases/">página de casos</a>.</p>

          <h2 id="cheap-clicks">Los clics baratos no son clics rentables</h2>
          <p>El CPC más barato que puedes conseguir es irrelevante si el tráfico no convierte. Hemos auditado cuentas con un CPC medio de 0,50 € y un coste por lead de 400 € &mdash; porque las palabras clave eran demasiado amplias, las landing pages no eran relevantes para la intención de búsqueda y nadie había establecido un objetivo de conversión hacia el que la campaña pudiera optimizar.</p>
          <p>La rentabilidad en Google Ads es una función: CPC &times; (1 &divide; CVR) = coste por lead. Luego: coste por lead &times; (1 &divide; tasa de cierre) = coste por cliente. Compara eso con el valor del ciclo de vida del cliente.</p>
          <p>Si tu cliente medio vale 5.000 € y cierras 1 de cada 5 leads, un coste por lead de 200 € te da un coste por cliente de 1.000 € &mdash; un retorno de 5:1 sobre la inversión publicitaria. Si tu cliente medio vale 500 € y cierras 1 de cada 10 leads, un coste por lead de 30 € da un coste por cliente de 300 € &mdash; un retorno de 1,7:1. El segundo escenario tiene clics más baratos. Es considerablemente menos rentable.</p>
          <p>La pregunta correcta no es &ldquo;¿cuánto cuesta Google Ads?&rdquo; Es &ldquo;¿cuánto cuesta un cliente y cuánto vale?&rdquo; Responde primero la segunda pregunta. Entonces la primera se responde sola.</p>
          <p>Para una guía completa de Google Ads para el mercado español y balear, consulta nuestra <a href="/es/blog/google-shopping-kampagne-leitfaden/">guía de campañas de Google Shopping</a> y nuestra <a href="/es/services/google-ads/">página de servicio de Google Ads</a>.</p>

          <p>¿Estás pagando por clics que no convierten? <a href="/es/contact/?topic=was-kostet-google-ads">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'conversion-rate-optimisation-checklist': {
      toc: [
        'Qué significa realmente la optimización de la tasa de conversión',
        'Benchmarks por sector: ¿dónde estás?',
        'La checklist CRO de 15 puntos',
        'Quick wins frente a mejoras estructurales',
        'Un caso CRO: Portals Properties',
        'Cómo priorizar',
      ],
      faqs: [
        {
          q: '¿Cuál es una buena tasa de conversión para una web de empresa?',
          a: 'Depende del sector. Según el Conversion Benchmark Report 2024 de Unbounce, las tasas de conversión medianas por sector son: inmobiliario 1,4 %, e-commerce 2,9 %, sanidad 3,4 %, hostelería 3,6 %, servicios profesionales 4,8 % y finanzas 5,0 %. Son medianas: el cuartil de mayor rendimiento en cada sector suele doblar o triplicar esa cifra. Si estás significativamente por debajo de la mediana de tu sector, tienes un problema estructural que vale la pena investigar.',
        },
        {
          q: '¿Cómo mejoro la tasa de conversión de mi web sin un desarrollador?',
          a: 'Varios de los cambios CRO más impactantes no requieren código. Reescribe el texto del botón principal de "Enviar" a algo concreto como "Solicitar presupuesto gratis". Mueve un testimonio real de cliente junto al formulario de contacto. Elimina campos no esenciales del formulario: cada campo que quitas recupera aproximadamente el 11 % de las respuestas. Añade un número de teléfono real en la cabecera. Comprime imágenes de más de 200 KB con una herramienta gratuita como Squoosh. Estos cinco cambios suelen llevar menos de dos horas y resuelven los fallos de conversión más comunes.',
        },
        {
          q: '¿Cuánto cuesta la optimización de la tasa de conversión?',
          a: 'Depende mucho del alcance. El CRO de quick wins — cambios de copy, optimización de formularios, compresión de imágenes, posicionamiento del CTA — a menudo no cuesta nada más allá del tiempo de implementación. El CRO estructural — rediseño de página, reconstrucción de UX en móvil, infraestructura de A/B testing — suele costar entre 2.000 y 15.000 €, según el alcance y el desarrollo necesario. Los programas de CRO gestionados de forma continua, con A/B testing regular, análisis de mapas de calor y mejoras iterativas, rondan los 1.000–3.000 € al mes. Nuestro servicio de diseño de conversión se describe en /es/services/conversion-design/.',
        },
        {
          q: '¿Cuál es la causa más común de una tasa de conversión baja?',
          a: 'En nuestra experiencia con decenas de auditorías de sitios, la causa más frecuente es la fricción en los formularios: demasiados campos, copy vago en el CTA, sin confirmación de qué ocurre tras el envío. La segunda causa más habitual es la velocidad de página: un Largest Contentful Paint superior a 3 segundos pierde una parte medible de visitantes antes de que lean nada. La tercera es el déficit de confianza: sin número de teléfono visible, sin reseñas recientes, sin contacto identificado. Estos tres problemas explican la mayoría de los fallos de conversión que encontramos en las auditorías iniciales.',
        },
        {
          q: '¿Cuánto tarda en dar resultados la optimización de la tasa de conversión?',
          a: 'Los quick wins — simplificación de formularios, copy del CTA, señales de confianza — pueden mostrar resultados medibles en una o dos semanas si hay tráfico suficiente. Los cambios estructurales — rediseño de página, revisión de la UX en móvil — suelen tardar entre cuatro y ocho semanas en implementarse y otras dos a cuatro en medirse. El A/B testing requiere significación estadística: en sitios con poco tráfico, eso puede significar seis u ocho semanas por prueba. Las ganancias CRO más rápidas vienen de corregir primero los problemas estructurales obvios y luego pasar al testing iterativo una vez que la base es sólida.',
        },
      ],
      prose: (
        <>
          <p>La optimización de la tasa de conversión es la práctica de mejorar el porcentaje de visitantes que realizan una acción deseada &mdash; rellenar un formulario, completar una compra, reservar una llamada. No requiere más tráfico, más inversión publicitaria ni un rediseño completo de la web.</p>
          <p>Requiere eliminar fricción.</p>
          <p>Un sitio que convierte al 2 % manda a 98 de cada 100 visitantes sin que hagan nada. Mejorarlo al 4 % duplica el rendimiento del presupuesto publicitario sin cambiar lo que gastas. No es un escenario teórico. Es lo que produce el trabajo de CRO estructurado y metódico en webs de negocios reales. El <a href="/es/services/conversion-design/">trabajo de diseño de conversión</a> que hacemos para clientes se basa en los mismos 15 puntos de esta checklist. La publicamos porque la mayoría de los problemas de conversión son predecibles, y la mayoría de las empresas no han revisado los 15.</p>

          <h2 id="what-is-cro">Qué significa realmente la optimización de la tasa de conversión</h2>
          <p>Tu tasa de conversión es el número de conversiones dividido por el número de visitantes, expresado como porcentaje. Si 1.000 personas visitan tu web en un mes y 30 envían un formulario, tu tasa de conversión es del 3 %.</p>
          <p>El CRO es el trabajo que mueve ese número. No es adivinar. Es un proceso estructurado: medir lo que ocurre, identificar dónde abandonan los visitantes, hipotetizar el porqué, probar un cambio, volver a medir. Bien hecho, el CRO se acumula. Una mejora del 0,5 % un mes seguida de otro 0,5 % el siguiente no parece dramática. A lo largo de 12 meses es transformadora.</p>
          <p>Lo más importante que hay que entender sobre el CRO es que no requiere más tráfico. Si tu web convierte al 1,5 % y la mediana del sector está en el 4,8 %, no tienes un problema de tráfico. Tienes un problema de fricción. Y los problemas de fricción se resuelven.</p>

          <h2 id="cro-benchmarks">Benchmarks por sector: ¿dónde estás?</h2>
          <p>Antes de juzgar si tu tasa de conversión necesita trabajo, necesitas un punto de referencia. Estos datos provienen del Conversion Benchmark Report 2024 de Unbounce, que recoge las tasas de conversión medianas en landing pages de seis sectores.</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Sector</th>
                  <th style={{ textAlign: 'right', padding: '8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>CVR mediana (Unbounce 2024)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { sector: 'Inmobiliario', cvr: '1,4 %' },
                  { sector: 'E-commerce', cvr: '2,9 %' },
                  { sector: 'Sanidad', cvr: '3,4 %' },
                  { sector: 'Hostelería', cvr: '3,6 %' },
                  { sector: 'Servicios profesionales', cvr: '4,8 %' },
                  { sector: 'Finanzas', cvr: '5,0 %' },
                ].map(row => (
                  <tr key={row.sector} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.sector}</td>
                    <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cvr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Si estás significativamente por debajo de la mediana de tu sector, tienes un problema estructural &mdash; velocidad de página, señales de confianza, longitud del formulario o posicionamiento del CTA. Si estás cerca de la mediana, mejoras puntuales moverán el número. Si estás por encima, estás en territorio de A/B testing: las ganancias son menores y requieren una metodología más rigurosa para encontrarlas.</p>

          <h2 id="cro-checklist">La checklist CRO de 15 puntos</h2>
          <p>Trabaja esta lista en orden. Los primeros puntos tienen el mayor impacto con el menor coste de implementación. Los puntos posteriores requieren más esfuerzo pero generan retornos que se acumulan una vez que la base es sólida.</p>
          <ol>
            <li><strong>Velocidad de página.</strong> Revisa tus Core Web Vitals en Google Search Console: Largest Contentful Paint (LCP) por debajo de 2,5 segundos, Interaction to Next Paint (INP) por debajo de 200 ms, Cumulative Layout Shift (CLS) por debajo de 0,1. Cada segundo adicional de carga reduce las conversiones aproximadamente un 7 %. El móvil es la prioridad &mdash; la mayor parte de tu tráfico llega desde teléfonos, no desde escritorios.</li>
            <li><strong>CTA por encima del pliegue.</strong> Tu llamada a la acción principal debe ser visible sin hacer scroll en un dispositivo móvil. Si un visitante tiene que buscar qué se supone que debe hacer, un porcentaje significativo no se molestará. Es uno de los fallos de conversión más comunes que encontramos en las auditorías iniciales de sitios.</li>
            <li><strong>Longitud del formulario.</strong> Datos de HubSpot muestran que los formularios de más de cinco campos pierden el 50 % de las respuestas. Cada campo adicional reduce la conversión aproximadamente un 11 %. Para la mayoría de casos de captación de leads, nombre, email y una pregunta de cualificación son suficientes para iniciar la conversación. El resto se puede recopilar en la primera llamada.</li>
            <li><strong>Claridad del titular.</strong> Tu titular debe comunicar qué haces en una frase. &ldquo;Soluciones digitales premiadas&rdquo; no le dice nada a un visitante. &ldquo;Gestión de Google Ads para empresas de Mallorca&rdquo; les dice exactamente qué haces, para quién lo haces, y les permite saber de inmediato si están en el lugar correcto.</li>
            <li><strong>Posicionamiento del social proof.</strong> Los testimonios y reseñas pertenecen junto a tu CTA, no enterrados en una página separada. Un nombre real, un resultado concreto y el nombre de la empresa &mdash; posicionados junto a tu formulario de contacto &mdash; reducen la incertidumbre en el momento de la decisión. Las valoraciones genéricas con estrellas sin contexto hacen muy poco.</li>
            <li><strong>UX en móvil.</strong> Prueba en dispositivos reales, no solo en Chrome DevTools. Los elementos táctiles deben tener al menos 44&times;44 px. El texto debe ser legible sin hacer pinch-to-zoom. La navegación no debe requerir toques precisos en elementos pequeños. Los visitantes en móvil no perseveran ante una UX deficiente &mdash; se irán y probarán con un competidor.</li>
            <li><strong>Señales de confianza.</strong> Certificado SSL (candado visible), un número de teléfono real en la cabecera, una dirección física y reseñas recientes con fecha. Cada señal de confianza elimina una razón para no convertir. Una empresa sin datos de contacto visibles ni reseñas está pidiendo un nivel de confianza que no se ha ganado.</li>
            <li><strong>Optimización de imágenes.</strong> Las imágenes grandes sin optimizar son una de las causas más comunes de puntuaciones LCP deficientes. Comprime imágenes de más de 200 KB, conviértelas a formato WebP donde sea compatible y añade texto alt descriptivo a cada imagen. El texto alt es tanto un requisito de accesibilidad como una señal SEO relevante en páginas con muchas imágenes.</li>
            <li><strong>Estructura de página.</strong> Usa una jerarquía clara H1&rarr;H2&rarr;H3. Un visitante que escanea tu página debería entender tu propuesta principal en diez segundos sin leer cada palabra. Si no puede, tienes un problema de estructura, no de copy. Reestructurar suele superar a reescribir.</li>
            <li><strong>Copy del CTA.</strong> &ldquo;Solicitar presupuesto gratis&rdquo; supera mediblemente a &ldquo;Enviar&rdquo;. &ldquo;Reservar una llamada de 30 minutos&rdquo; supera a &ldquo;Contáctanos&rdquo;. Sé específico sobre qué ocurre tras el clic. La especificidad reduce la ansiedad de no saber qué viene después, que es una de las razones principales por las que los visitantes abandonan los formularios.</li>
            <li><strong>Analytics y tracking.</strong> No puedes optimizar lo que no mides. Configura el tracking de eventos de GA4 en cada envío de formulario, clic en botón y profundidad de scroll relevante antes de empezar a probar nada. Nuestra <a href="/es/blog/tracking-setup-guide/">guía de configuración de tracking</a> cubre el proceso completo en lenguaje claro.</li>
            <li><strong>Mapas de calor y grabaciones de sesión.</strong> Herramientas como Microsoft Clarity (gratuita) muestran dónde hacen clic los usuarios, dónde dejan de hacer scroll y dónde abandonan. Aquí es donde nace el insight genuino de CRO &mdash; no en suposiciones ni en buenas prácticas, sino en la evidencia grabada de lo que los visitantes reales hacen en tus páginas concretas.</li>
            <li><strong>Enlazado interno.</strong> Enlaza desde las páginas de mayor tráfico hacia tus páginas de mayor conversión. Un visitante que llegó por un servicio debería poder descubrir servicios relacionados sin salir del sitio. Un solo enlace interno bien colocado desde un post de blog relevante puede aumentar de forma significativa las conversiones en una página objetivo.</li>
            <li><strong>Disciplina en el A/B testing.</strong> Prueba una variable a la vez. Cambiar el titular, el CTA y el diseño simultáneamente significa que no puedes atribuir ningún resultado a ningún cambio concreto. Ejecuta las pruebas hasta alcanzar significación estadística &mdash; generalmente al menos 100 conversiones por variante &mdash; no hasta que te sientas cómodo con la tendencia.</li>
            <li><strong>Exit intent y scroll triggers.</strong> Un CTA secundario bien cronometrado que se activa cuando un visitante está a punto de irse recupera entre el 3 y el 8 % de las sesiones que de otro modo se perderían. Úsalo con moderación &mdash; un CTA secundario por página como máximo &mdash; y que la oferta sea genuinamente útil, no una repetición de lo que ya aparece en la página.</li>
          </ol>

          <h2 id="quick-wins">Quick wins frente a mejoras estructurales</h2>
          <p>No todo cambio de CRO requiere un desarrollador o un rediseño. Algunos cambios llevan 15 minutos y mueven el número de inmediato.</p>
          <p><strong>Quick wins (sin desarrollador):</strong> Reescribe el copy del botón del formulario. Mueve un testimonio junto al formulario de contacto. Comprime imágenes de más de 200 KB con una herramienta gratuita como Squoosh. Añade tu número de teléfono a la cabecera. Elimina campos no esenciales del formulario de contacto.</p>
          <p><strong>Mejoras estructurales (requieren desarrollador):</strong> Reconstruir la página sobre un framework de renderizado más rápido. Rediseñar el flujo de checkout o de solicitud en móvil. Implementar server-side rendering para mejorar el LCP. Reestructurar la arquitectura de información para que el CTA principal esté por encima del pliegue en móvil. Llevan más tiempo y cuestan más, pero generan mejoras permanentes mayores que no pueden lograrse solo con cambios de copy.</p>
          <p>La secuencia práctica: haz los quick wins primero. Cuestan casi nada y a menudo producen una mejora medible en semanas. Usa esos datos para justificar la inversión en trabajo estructural. No gastes 10.000 € en rediseñar una página antes de saber si el titular es el problema real.</p>

          <h2 id="portals-properties">Un caso CRO: Portals Properties</h2>
          <p>Portals Properties es una agencia inmobiliaria boutique en Puerto Portals, Mallorca, especializada en venta de propiedades para compradores británicos. Cuando vinieron a trabajar con nosotros en el Q4 de 2025, gastaban 6.200 £/mes en Google Ads y generaban unas 28 consultas cualificadas al mes. Coste por lead cualificado: 221 £.</p>
          <p>Las campañas tenían una estructura razonablemente buena. El problema era la web.</p>
          <p>Construida en 2019. Puntuación de Core Web Vitals: 42 en móvil. La búsqueda de propiedades requería cuatro clics antes de que apareciera un formulario de contacto. La imagen hero de la homepage era un stock. El formulario de solicitud tenía once campos, incluyendo tres que preguntaban lo mismo de maneras distintas.</p>
          <p>Reconstruimos el sitio en ocho semanas. El nuevo sitio carga en menos de 1,5 segundos en móvil (Core Web Vitals: 91), muestra un formulario de dos campos en cada página y sustituye las fotos de stock por imágenes propias del equipo. Cada propiedad muestra precios de venta reales y testimonios de clientes, porque los compradores de propiedades en Mallorca eligen a su agente tanto como eligen la propiedad.</p>
          <p>Tras 14 semanas con el sitio reconstruido y nuestra gestión de Google Ads funcionando juntos: los leads cualificados pasaron de 28 a 71 al mes, y el coste por lead cualificado bajó de 221 £ a 94 £. El presupuesto publicitario no cambió. Puedes leer el relato completo de la reconstrucción en nuestro <a href="/es/blog/free-website-design/">artículo sobre diseño web gratis</a>.</p>
          <p>Todos los puntos de la checklist CRO anterior se aplicaron a esa reconstrucción. La mejora del LCP por sí sola recuperó a los visitantes que abandonaban antes de que la página cargara. La simplificación del formulario (de once campos a dos) recuperó a una gran parte de los visitantes que llegaban al formulario pero no lo completaban. El posicionamiento del social proof redujo la incertidumbre para los compradores que comparaban agencias.</p>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">La conclusión</span>
            <p>El presupuesto publicitario no cambió. Lo que cambió fue lo que ocurrió cuando llegó el tráfico. Esa es toda la premisa del CRO.</p>
          </div>

          <h2 id="how-to-prioritise">Cómo priorizar</h2>
          <p>No todo el trabajo de CRO vale lo mismo. El framework estándar de priorización multiplica tres factores: impacto potencial (¿a cuántos visitantes afecta esta página o este paso?), confianza (¿cómo de sólida es la evidencia de que este cambio ayudará?) y facilidad (¿con qué rapidez puede implementarse y medirse?).</p>
          <p>En la práctica, la secuencia suele ser esta: arregla primero la página que genera más tráfico y conversiones. Empieza con los cambios que puedes hacer sin un desarrollador. Mide el resultado. Luego pasa a los cambios estructurales una vez que tengas datos que justifiquen la inversión.</p>
          <p>La mayoría de empresas tienen una o dos páginas que concentran el 70&ndash;80 % de todas las conversiones. Mejorar esas páginas un 1 % tiene más impacto que mejorar veinte páginas secundarias un 5 % cada una. Identifica primero la página con mayor palanca y trabaja desde ahí.</p>
          <p>El objetivo no es la perfección. Es un proceso sistemático de mejoras pequeñas y medidas que se acumulan con el tiempo. Una mejora del 10 % cada trimestre supone un 46 % de mejora anual. Ese tipo de resultado no viene de un gran rediseño. Viene de aplicar la checklist anterior, de forma metódica, mes a mes. Consulta nuestros <a href="/es/cases/">resultados con clientes</a> o <a href="/es/contact/">habla con nosotros</a> sobre cómo aplicar CRO en tu web.</p>
          <p>Si crees que aplica a tu empresa, <a href="/es/contact/?topic=conversion-rate-optimisation-checklist">cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'what-is-generative-engine-optimisation': {
      toc: [
        'GEO no es SEO con nuevo nombre',
        'Qué muestra la investigación',
        'Cómo deciden los motores de IA qué citar',
        'El framework GEO de 8 pasos',
        'Cómo medir el progreso en GEO',
        'Qué hacemos en pmax',
      ],
      faqs: [
        {
          q: '¿Qué es la Generative Engine Optimisation (GEO)?',
          a: 'La Generative Engine Optimisation (GEO) es la práctica de optimizar el contenido de un sitio web para que sea citado con mayor frecuencia en respuestas de búsqueda generadas por IA — de motores como ChatGPT, Perplexity y Gemini. A diferencia del SEO tradicional, que optimiza para una posición en una lista de resultados, GEO optimiza para la inclusión en una respuesta sintetizada. Las intervenciones clave son distintas: estadísticas citadas, citas directas de expertos, contenido renderizado en servidor y acceso de crawlers de IA — en lugar de construcción de enlaces y densidad de palabras clave.',
        },
        {
          q: '¿En qué se diferencia GEO de SEO?',
          a: 'SEO optimiza para una posición en una lista de resultados de búsqueda. GEO optimiza para la inclusión en una respuesta sintetizada generada por IA — no hay lista, solo inclusión o exclusión. SEO recompensa los enlaces entrantes, la autoridad de dominio y la alineación de palabras clave. GEO recompensa las estadísticas citadas, las citas directas de expertos, el contenido estructurado y extraíble, y la accesibilidad técnica a los crawlers. Algunos inputs se solapan — un sitio rápido y bien estructurado ayuda a ambos — pero las intervenciones específicas que mueven la tasa de citación son distintas.',
        },
        {
          q: '¿Cómo optimizo mi web para ChatGPT y Perplexity?',
          a: 'Empieza por los fundamentos técnicos: asegúrate de que GPTBot y PerplexityBot no estén bloqueados en tu robots.txt ni en tu WAF, y de que tus páginas estén renderizadas en servidor en lugar de solo en JavaScript. Después, aborda el contenido: añade estadísticas citadas con fuentes nombradas a cada página clave, incluye citas directas de expertos, estructura el contenido con listas numeradas y tablas comparativas, e implementa FAQPage JSON-LD schema. Por último, crea un archivo llms.txt y empieza a monitorizar tu tasa de citación en los distintos motores.',
        },
        {
          q: '¿Cuál es la técnica GEO más efectiva según la investigación?',
          a: "Aggarwal et al. (2024), publicado en KDD '24, encontró que añadir citas directas de expertos mejoró las tasas de citación en IA un 27,8 % — el mayor incremento individual de entre todas las técnicas evaluadas. Añadir estadísticas citadas mejoró las tasas de citación un 25,9 %. Ambas superaron a los marcos de autoridad, la optimización de palabras clave y las mejoras de fluidez.",
        },
        {
          q: '¿Cómo sé si los motores de IA citan mi web?',
          a: 'Necesitas una herramienta de seguimiento de visibilidad en IA que ejecute prompts configurados en múltiples motores de IA y mida si tu marca o contenido aparece en las respuestas. Nosotros usamos CrunchJunkie, que rastrea 10 motores — ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek — con escaneos automáticos semanales e intervalos de confianza estadística en cada métrica.',
        },
        {
          q: '¿Qué es un archivo llms.txt?',
          a: 'Un archivo llms.txt es un estándar emergente, análogo a robots.txt, que proporciona orientación a los crawlers de IA sobre el contenido de tu web, las páginas clave y los resúmenes preferidos. Vive en la raíz de tu dominio. Todavía no está adoptado de forma universal por todos los motores de IA, pero el soporte crece rápidamente. Crearlo ahora casi no cuesta nada y señala a los crawlers de IA que tu sitio está preparado para la indexación por IA.',
        },
      ],
      prose: (
        <>
          <p>Cuando escribes una pregunta en ChatGPT o Perplexity, no obtienes diez enlaces azules. Obtienes una respuesta directa. Esa respuesta se nutre de fuentes &mdash; algunas nombradas, otras no. Los sitios web citados no son necesariamente los que aparecen en la primera página de Google. Son los más fáciles de leer, extraer y considerar fiables para los sistemas de IA.</p>
          <p>Ese es el núcleo de la Generative Engine Optimisation. GEO es la práctica de hacer que tu contenido sea más citable en respuestas generadas por IA. No es un rebranding de SEO. Es una disciplina distinta construida para un tipo diferente de búsqueda.</p>
          <p>Esta guía explica qué es GEO, en qué difiere del SEO tradicional, qué muestra la investigación revisada por pares sobre las intervenciones que realmente funcionan, y el framework de 8 pasos que usamos con clientes. También compartimos nuestros propios datos &mdash; porque en pmax aplicamos todo lo de esta guía a <a href="/es/about/">nuestra propia web</a> primero.</p>

          <h2 id="geo-is-not-seo">GEO no es SEO con nuevo nombre</h2>
          <p>El SEO tradicional se construye en torno a un mecanismo: posicionarse en una lista. Google puntúa tu página, le asigna una posición de relevancia y la muestra a los usuarios. El éxito se mide por posición &mdash; primero, segundo, décimo.</p>
          <p>GEO opera con un mecanismo completamente distinto. No hay lista. Un motor de IA sintetiza una única respuesta a partir de múltiples fuentes. Que tu contenido contribuya a esa respuesta no depende de la posición en el ranking sino de si la IA puede extraer, confiar y atribuir lo que has escrito.</p>
          <p>SEO recompensa los enlaces entrantes, la autoridad de dominio y la velocidad de página. GEO recompensa las estadísticas citadas, las citas directas de expertos y el contenido estructurado y extraíble. SEO optimiza para la posición. GEO optimiza para la inclusión.</p>
          <p>No son la misma disciplina. Comparten algunos inputs &mdash; un sitio web técnicamente sólido y rápido ayuda a ambos. Pero las intervenciones específicas que mueven la aguja son suficientemente distintas como para que tratar GEO como &ldquo;SEO con palabras clave de IA&rdquo; produzca malos resultados.</p>
          <p>Una página que está en el número uno de Google puede no aparecer nunca en una respuesta de Perplexity. Una página fuera del top 100 en Google puede ser citada por ChatGPT en respuesta a cada consulta relevante. Hemos visto ambas situaciones. La diferencia entre esos resultados es casi enteramente técnica y estructural &mdash; no una cuestión de quién tiene el mejor producto.</p>
          <p>pmax estima, basándose en la trayectoria actual y los datos de tráfico observados, que los motores de IA gestionarán el 30 % de las consultas de búsqueda para 2027. Construir visibilidad ahora cuesta significativamente menos que ponerse al día dentro de dos años frente a marcas que ya tienen historial de citación con sistemas de IA.</p>

          <h2 id="what-research-shows">Qué muestra la investigación</h2>
          <p>El artículo académico fundacional sobre GEO fue publicado en KDD 2024 por Aggarwal et al.: &ldquo;GEO: Generative Engine Optimization.&rdquo; Es el estudio más riguroso hasta la fecha sobre qué mueve realmente las tasas de citación en respuestas generadas por IA.</p>
          <p>El hallazgo principal: &ldquo;GEO puede aumentar la visibilidad de las fuentes hasta un 40 % en respuestas generadas por IA mediante métodos de optimización que incluyen citas, estadísticas y citas directas.&rdquo;</p>
          <p>Tres técnicas específicas produjeron las mejoras medibles más grandes:</p>
          <ul>
            <li>Añadir estadísticas citadas al contenido: <strong>+25,9 %</strong> tasa de citación</li>
            <li>Incluir citas directas de expertos: <strong>+27,8 %</strong> tasa de citación</li>
            <li>Mejorar la fluidez del contenido: <strong>+15,9 %</strong> tasa de citación</li>
          </ul>
          <p>Un 27,8 % de mejora en la tasa de citación al añadir citas directas no es un ajuste marginal. Y es también uno de los cambios más sencillos de implementar. El artículo también encontró que las señales de autoridad &mdash; enmarcar el contenido con referencias a fuentes nombradas, instituciones e investigaciones publicadas &mdash; funcionaron de forma consistente en todos los motores de IA evaluados.</p>
          <p>Lo que <em>no</em> mueve la aguja: la densidad de palabras clave, la longitud de la meta descripción, el número de enlaces internos. Los inputs que el SEO ha enseñado a optimizar a la mayoría de los marketers son, en el mejor de los casos, neutros para GEO. En el peor, centrarse en ellos distrae de las intervenciones que realmente funcionan.</p>
          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">Conclusión clave</span>
            <p>Las técnicas que más mejoran la citabilidad en IA requieren experiencia genuina. Las estadísticas citadas y las citas directas de expertos no se pueden fabricar. GEO recompensa la sustancia &mdash; no la estructura optimizada para SEO. En la práctica, eso es un filtro de calidad sobre lo que la búsqueda con IA muestra.</p>
          </div>

          <h2 id="how-ai-decides">Cómo deciden los motores de IA qué citar</h2>
          <p>Los motores de IA se nutren de dos fuentes: datos de entrenamiento (contenido sobre el que el modelo fue entrenado antes de su fecha de corte de conocimiento) y recuperación web en tiempo real (páginas obtenidas en tiempo real para una consulta dada).</p>
          <p>La recuperación en tiempo real es donde GEO tiene su impacto más inmediato. Cuando ChatGPT, Perplexity o Gemini recupera resultados en vivo, ejecuta crawlers para obtener páginas relevantes para una consulta, extrae los pasajes más citables y los sintetiza en una respuesta.</p>
          <p>Para que tu página sea citada, deben cumplirse tres condiciones:</p>
          <ol>
            <li>El crawler de IA debe poder llegar a tu página &mdash; sin bloqueos en robots.txt, sin reglas WAF que bloqueen GPTBot, ClaudeBot o PerplexityBot</li>
            <li>El contenido debe estar renderizado en servidor &mdash; los crawlers de IA generalmente no ejecutan JavaScript</li>
            <li>El contenido debe contener afirmaciones atribuibles y citables &mdash; estadísticas con fuentes nombradas, citas directas, datos estructurados y extraíbles</li>
          </ol>
          <p>Si cualquiera de esas condiciones falla, la página queda excluida independientemente del resto de optimizaciones.</p>
          <p>La tercera condición es la que se pasa por alto con más frecuencia. La mayoría de páginas están llenas de afirmaciones no atribuibles: &ldquo;Somos líderes en nuestro sector.&rdquo; &ldquo;Servicio de primera clase.&rdquo; Estas no se pueden extraer, verificar ni atribuir. No contribuyen en nada a una respuesta de IA.</p>
          <p>Sustitúyelas por: &ldquo;Según el Instituto de Turismo de las Islas Baleares, los turistas alemanes gastan una media de &euro;1.200 por viaje en Mallorca.&rdquo; Eso es atribuible. Eso es citable. Eso es GEO.</p>

          <h2 id="geo-framework">El framework GEO de 8 pasos</h2>
          <p>Esta es la lista de comprobación de implementación que seguimos en cada sitio cliente. Por orden de prioridad:</p>
          <ol>
            <li><strong>Asegura el acceso de los crawlers de IA.</strong> Revisa tu robots.txt para detectar bloqueos generales (<code>User-agent: *</code> combinado con <code>Disallow: /</code>). Revisa tu WAF para detectar reglas que bloqueen GPTBot, ClaudeBot o PerplexityBot por cadena de user-agent. Los crawlers de IA se anuncian &mdash; si los estás bloqueando, aunque sea sin querer, eres invisible para la búsqueda con IA independientemente de todo lo demás.</li>
            <li><strong>Renderiza tu contenido en servidor.</strong> Los crawlers de IA no ejecutan JavaScript. Si tus páginas clave se renderizan en el lado del cliente &mdash; React SPAs sin SSR, frameworks pesados de cliente &mdash; los sistemas de IA no pueden leerlas. La solución: renderizado en servidor o generación estática para todas las páginas con contenido.</li>
            <li><strong>Añade estadísticas citadas a cada página clave.</strong> Cada afirmación importante necesita una fuente nombrada. &ldquo;La investigación de Aggarwal et al. encontró una mejora del 25,9 % en las tasas de citación en IA a partir de estadísticas citadas.&rdquo; &ldquo;Los turistas alemanes gastan una media de &euro;1.200 por viaje en Mallorca, según las estadísticas de turismo de las Islas Baleares.&rdquo; Las estadísticas nombradas y atribuidas son la intervención GEO de mayor valor.</li>
            <li><strong>Añade citas directas de expertos.</strong> Citas de personas nombradas &mdash; tu equipo, expertos del sector, clientes con consentimiento. &ldquo;Claire Enders, performance strategist en pmax: &lsquo;La mayoría de los sitios web son invisibles para los motores de IA no por tener mal contenido, sino por cómo está estructurado ese contenido.&rsquo;&rdquo; Eso es citable. Una página llena de &ldquo;creemos que&rdquo; no lo es.</li>
            <li><strong>Estructura el contenido con listas y tablas extraíbles.</strong> Los modelos de IA prefieren extraer contenido estructurado &mdash; listas numeradas, tablas comparativas, procesos paso a paso. Las páginas solo con texto son más difíciles de sintetizar. Cada concepto importante debería tener un acompañante estructurado: una tabla, una lista numerada o un bloque de definición claro.</li>
            <li><strong>Implementa FAQPage JSON-LD schema en el contenido de preguntas y respuestas.</strong> Los datos estructurados FAQPage ya los usa Google para los featured snippets. Los motores de IA utilizan las mismas señales. Cada página con una sección de preguntas y respuestas &mdash; páginas de servicio, posts de blog, páginas de recursos &mdash; debería llevar el schema FAQPage.</li>
            <li><strong>Crea un archivo llms.txt.</strong> Un estándar emergente, análogo a robots.txt, que proporciona orientación a los crawlers de IA sobre el contenido de tu sitio, las páginas clave y los resúmenes preferidos. Vive en la raíz de tu dominio. Todavía no está adoptado de forma universal &mdash; pero la adopción crece rápidamente. Crearlo ahora es una apuesta de bajo coste sobre un estándar que parece cada vez más inevitable. Ver nuestra <a href="/es/blog/what-is-a-geo-audit/">guía de auditoría GEO</a> para los detalles de implementación.</li>
            <li><strong>Monitoriza tu visibilidad en IA.</strong> Rastrea qué motores te citan, con qué frecuencia, en respuesta a qué prompts y cómo evoluciona el sentimiento con el tiempo. Sin medición estás operando a ciegas. Usamos <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a> para rastrear pmax.online en 10 motores de IA y 35 prompts configurados. Ver nuestro <a href="/es/services/ai-visibility/">servicio de visibilidad en IA</a> para saber cómo lo extendemos a clientes.</li>
          </ol>

          <h2 id="how-to-measure">Cómo medir el progreso en GEO</h2>
          <p>La medición de la visibilidad en IA todavía está madurando. Las herramientas mejoran rápidamente, pero los compradores necesitan entender qué están midiendo realmente antes de comprometerse con una plataforma.</p>
          <p>Las métricas principales que hay que rastrear:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Métrica</th>
                  <th style={{ textAlign: 'left', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Qué mide</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Tasa de citación', what: 'Porcentaje de respuestas de IA en las que tu contenido o marca es citado' },
                  { metric: 'Share of voice', what: 'Con qué frecuencia eres citado en relación con competidores nombrados' },
                  { metric: 'Posición media', what: 'Dónde apareces en las respuestas que sí te citan' },
                  { metric: 'Sentimiento', what: 'Cómo te describen los motores de IA — positivo, neutro o con reservas' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8', fontFamily: 'var(--font-mono)', fontSize: 12, whiteSpace: 'nowrap' }}>{row.metric}</td>
                    <td style={{ padding: '10px 0 10px 16px', color: '#949494', fontSize: 13 }}>{row.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>La medición requiere ejecutar los mismos prompts repetidamente en múltiples motores de IA. Una única ejecución no es estadísticamente significativa. Hacemos benchmark con 35 prompts en 10 motores, con escaneos automáticos semanales.</p>
          <p>Una restricción práctica que merece nombrarse: la mayoría de herramientas de visibilidad en IA cobran por cuota de prompts, lo que crea un incentivo para rastrear menos consultas de las que deberías. Lo analizamos en profundidad en nuestra <a href="/es/blog/ai-visibility-tracking-tools-2026/">guía de herramientas de seguimiento de visibilidad en IA</a>.</p>
          <p>El artículo paralelo a este aborda la visibilidad en búsqueda con IA desde la perspectiva del mercado alemán: <a href="/es/blog/ki-sichtbarkeit-ai-visibility/">KI-Sichtbarkeit und AI Visibility</a>.</p>

          <h2 id="what-pmax-does">Qué hacemos en pmax</h2>
          <p>Rastreamos pmax.online en 10 motores de IA &mdash; ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek &mdash; usando 35 prompts configurados a través de <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a>. Datos actuales, septiembre de 2026:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Métrica</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Valor</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Puntuación de auditoría GEO', value: '97 / 100' },
                  { metric: 'Banda', value: 'AI-ready' },
                  { metric: 'Runs citados — últimos 30 días', value: '1.107' },
                  { metric: 'Motores monitorizados', value: '10' },
                  { metric: 'Prompts rastreados', value: '35' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>El framework de este post es lo que usamos para llegar ahí. No hay nada propietario. La diferencia entre las marcas que aparecen en respuestas de IA y las que no casi siempre es técnica y estructural.</p>
          <p>Ofrecemos <a href="/es/services/ai-visibility/">seguimiento y optimización de visibilidad en IA</a> como servicio &mdash; monitorización, interpretación y el trabajo de optimización que se deriva de los datos. Si quieres saber dónde está tu negocio ahora mismo, una <a href="/es/blog/what-is-a-geo-audit/">auditoría GEO</a> es el punto de partida adecuado.</p>
          <p>¿Esto encaja con tu situación? <a href="/es/contact/?topic=what-is-generative-engine-optimisation">Cuéntanos brevemente tu caso</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'performance-marketing-agency-vs-in-house': {
      toc: [
        'La pregunta que nadie hace con honestidad',
        'El coste real del equipo interno',
        'El coste real de una agencia',
        'Cómo comparar de forma justa',
        'Cuándo el equipo interno es la opción correcta',
        'Nuestra recomendación honesta',
      ],
      faqs: [
        {
          q: '¿Cuándo debería un negocio contratar una agencia de performance marketing?',
          a: 'Una agencia de performance marketing suele tener más sentido financiero que una contratación interna cuando la inversión publicitaria mensual está por debajo de €20.000. Por debajo de ese umbral, el coste total de una contratación interna — salario, herramientas, selección, tiempo de adaptación y costes laborales — casi siempre supera el coste de un retainer de agencia. Las agencias también ganan cuando necesitas cubrir varios canales simultáneamente, cuando estás escalando rápido o cuando necesitas resultados antes de que una contratación a tiempo completo pueda estar operativa.',
        },
        {
          q: '¿Cuánto cuesta una agencia de performance marketing en Europa?',
          a: 'Los retainers de agencias de performance marketing para pymes en Europa oscilan típicamente entre €2.000 y €6.000 al mes en honorarios de gestión. La inversión publicitaria — lo que pagas a Google, Meta, TikTok o LinkedIn — se abona directamente a las plataformas y va por separado. En pmax cobramos una tarifa mensual fija, no un porcentaje de la inversión. La tarifa se acuerda de antemano y no cambia en función de cuánto gastes en publicidad.',
        },
        {
          q: '¿Cuál es el punto de equilibrio entre equipo interno y agencia?',
          a: 'El punto de equilibrio suele estar alrededor de €20.000 al mes en inversión publicitaria. Por debajo de esa cifra, una agencia casi siempre gana en eficiencia de costes cuando tienes en cuenta el coste total del equipo interno: salario (€45.000–75.000/año), costes de Seguridad Social (~30–35% sobre el bruto), herramientas (€8.000–15.000/año) y selección (1–2× el salario anual). Por encima de €50.000/mes, la ecuación cambia y un modelo híbrido — agencia más un responsable interno sólido — suele rendir mejor que cualquiera de las dos opciones por separado.',
        },
        {
          q: '¿Qué hace realmente una agencia de performance marketing?',
          a: 'Una agencia de performance marketing planifica, construye y gestiona campañas de publicidad de pago en canales digitales — típicamente Google Ads, Meta, TikTok, LinkedIn, Pinterest y Microsoft Ads. El trabajo diario incluye estructura de campañas, investigación de palabras clave, targeting de audiencias, briefing de copy y creatividades, gestión de pujas, análisis de landing pages, tracking de conversiones e informes periódicos. Las buenas agencias también trabajan la infraestructura de conversión — rendimiento web, setup de tracking, diseño de formularios — porque ahí es donde se concentra gran parte del impacto real en el rendimiento.',
        },
        {
          q: '¿Puede permitirse una agencia una pequeña empresa?',
          a: 'Sí, en la mayoría de los casos. Para negocios que invierten entre €1.500 y €20.000 al mes en publicidad, un retainer de agencia de €2.000–4.000 al mes suele ser más barato que el coste total de una contratación a tiempo completo. El matiz honesto: presupuestos muy pequeños — por debajo de €1.000/mes en inversión publicitaria — a menudo no generan suficientes datos para una optimización con sentido, y la economía es difícil de justificar en cualquiera de los dos lados. En esa etapa, un proyecto puntual de setup con un freelancer suele ser el punto de partida más adecuado.',
        },
      ],
      prose: (
        <>
          <p>La mayoría de agencias te dirán que contrates una agencia. Claro que lo harán. Nosotros también somos una. Pero no siempre pensamos que esa sea la respuesta correcta &mdash; y preferimos decírtelo desde el principio antes que firmar un cliente al que genuinamente no podemos ayudar.</p>
          <p>Esta es nuestra valoración honesta.</p>

          <h2 id="honest-question">La pregunta que nadie hace con honestidad</h2>
          <p>Cuando un empresario pregunta &ldquo;¿debería contratar una agencia de performance marketing o montar un equipo interno?&rdquo;, normalmente obtiene una de dos respuestas. La agencia dice: contrátanos. El recruiter dice: forma un equipo. Ninguno tiene incentivo económico para darte la respuesta directa.</p>
          <p>Hay un tercer grupo que vale la pena escuchar: empresarios que han pasado por ambas opciones. Hablamos con ellos regularmente. Algunos contrataron una agencia demasiado pronto, antes de que su inversión publicitaria fuera suficiente para justificar un retainer. Otros construyeron equipo interno y descubrieron que una persona no puede cubrir seis disciplinas a nivel profesional simultáneamente. Unos pocos probaron con un freelancer y acabaron invirtiendo más tiempo en gestión de cuenta que en su negocio real.</p>
          <p>La respuesta correcta no es universal. Depende de tu inversión publicitaria mensual, de la complejidad de tu producto y de en qué punto de tu curva de crecimiento estás. Así es como analizarlo sin que nadie intente venderte la conclusión.</p>

          <h2 id="cost-of-in-house">El coste real del equipo interno</h2>
          <p>El coste visible de una contratación interna de marketing es el salario. Un performance marketing manager de nivel medio en Europa gana entre €45.000 y €75.000 al año. Los especialistas senior &mdash; alguien con un sólido historial en Google Ads o Meta y experiencia gestionando presupuestos relevantes &mdash; tienden hacia la parte alta de ese rango. Las contrataciones junior cuestan menos, pero requieren significativamente más tiempo de gestión antes de operar de forma autónoma.</p>
          <p>Los costes invisibles suelen ser mayores que el salario.</p>
          <p><strong>Selección.</strong> Encontrar, evaluar e incorporar a un buen profesional de performance marketing lleva entre 8 y 16 semanas. Hacerlo a través de una empresa de selección cuesta entre el 15 y el 25% del salario del primer año en honorarios. La búsqueda directa supone entre 6 y 10 semanas de tiempo interno. Coste total de selección: aproximadamente 1&ndash;2&times; el salario anual, una vez incluido el coste de oportunidad del puesto vacante mientras se busca.</p>
          <p><strong>Herramientas.</strong> Un stack completo de performance marketing &mdash; Semrush, una herramienta de gestión de feeds, una suite de testing creativo, una capa de reporting &mdash; cuesta entre €8.000 y €15.000 al año para una empresa mediana. Las agencias comparten estas licencias entre clientes. Tu contratación interna necesitará las suyas propias.</p>
          <p><strong>Tiempo de adaptación.</strong> Una nueva incorporación no opera a pleno rendimiento desde el primer día. Un período de adaptación realista es de 3 a 6 meses, durante los cuales la inversión publicitaria se gestiona de forma subóptima. Con un presupuesto de €10.000/mes, una brecha de eficiencia del 20% durante ese período cuesta entre €6.000 y €12.000 antes de que la persona sea plenamente productiva. Ese coste no lleva factura, por eso se pasa por alto.</p>
          <p><strong>Costes laborales.</strong> Las cuotas empresariales a la Seguridad Social española, cotizaciones a la pensión y otros costes laborales suponen aproximadamente un 30&ndash;35% sobre el salario bruto.</p>
          <p><strong>Amplitud disciplinar.</strong> Un profesional de performance marketing domina unas pocas áreas. Tendrá un canal fuerte &mdash; normalmente el que más ha trabajado a lo largo de su carrera &mdash; y será genuinamente más débil en el resto. Una sola persona raramente cubre Google Ads, Meta, SEO, analítica y diseño de conversión a nivel profesional simultáneamente. Pagas un salario completo y obtienes una especialización.</p>

          <h2 id="cost-of-agency">El coste real de una agencia</h2>
          <p>Los costes de una agencia son más sencillos de calcular. Un retainer de performance marketing para una pyme en Europa oscila entre €2.000 y €6.000 al mes en honorarios de gestión. La inversión publicitaria &mdash; lo que pagas a Google, Meta, TikTok, LinkedIn &mdash; se abona directamente a las plataformas y va completamente separado del retainer.</p>
          <p>Nosotros cobramos tarifas mensuales fijas, no un porcentaje de la inversión publicitaria. <a href="/es/blog/agency-pricing-honest/">Explicamos el razonamiento en este artículo.</a> La versión corta: un modelo de porcentaje da a una agencia un incentivo financiero directo para recomendar más inversión de la que tu negocio realmente necesita. Nos hemos propuesto como principio no operar así.</p>
          <p>Lo que te cuesta una agencia más allá del retainer: no eres la prioridad absoluta del equipo cada hora del día. Compartes un equipo con otros clientes. La comunicación se produce en llamadas programadas y en documentos compartidos, no en conversaciones cara a cara. Un equipo externo nunca entenderá tu producto tan en profundidad como un empleado que está inmerso en él a diario.</p>
          <p>Lo que te ahorra una agencia: sin coste de selección, sin coste de herramientas, sin tiempo de adaptación, sin costes laborales, y acceso a un equipo que probablemente ya ha visto tu tipo de problema antes &mdash; en otro sector, en otra etapa &mdash; y sabe qué soluciones no funcionaron.</p>

          <h2 id="how-to-compare">Cómo comparar de forma justa</h2>
          <p>La comparación honesta no es salario frente a retainer. Es el coste total de propiedad, en las cuatro opciones realistas.</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 12px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Factor</th>
                  <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Agencia</th>
                  <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Interno</th>
                  <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Freelancer</th>
                  <th style={{ textAlign: 'right', padding: '8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Híbrido</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Coste mensual', agency: '€2.000–6.000', inhouse: '€3.750–6.250 salario', freelancer: '€1.500–4.000', hybrid: '€2k–4k + salario' },
                  { label: 'Herramientas', agency: '€0 (incluido)', inhouse: '€670–1.250/mes extra', freelancer: '€0–500/mes', hybrid: 'Repartido' },
                  { label: 'Coste de selección', agency: '€0', inhouse: '1–2× salario anual', freelancer: 'Bajo', hybrid: 'Moderado' },
                  { label: 'Tiempo de adaptación', agency: '2–4 semanas', inhouse: '3–6 meses', freelancer: '2–6 semanas', hybrid: '4–8 semanas' },
                  { label: 'Canales cubiertos', agency: 'Varios', inhouse: '1–2 en profundidad', freelancer: '1 especialidad', hybrid: 'Varios' },
                  { label: 'Conocimiento del producto', agency: 'Medio', inhouse: 'Alto', freelancer: 'Bajo–medio', hybrid: 'Alto' },
                  { label: 'Mejor opción para', agency: '<€20k/mes', inhouse: '€50k+/mes', freelancer: 'Canal único', hybrid: '€25–50k/mes' },
                ].map(row => (
                  <tr key={row.label} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 12px 10px 0', color: '#c8c8c8' }}>{row.label}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.agency}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.inhouse}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.freelancer}</td>
                    <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.hybrid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="when-in-house">Cuándo el equipo interno es la opción correcta</h2>
          <p>Lo decimos en serio. Hay situaciones en las que montar un equipo interno es la decisión correcta, y lo diremos cuando creamos que aplica.</p>
          <p><strong>Tu inversión publicitaria supera los €50.000 al mes.</strong> A esa escala, probablemente necesitas una persona interna dedicada de todas formas &mdash; no en sustitución de una agencia, sino junto a ella. La complejidad de la cuenta, el volumen de decisiones creativas y la gestión de stakeholders internos justifican a alguien integrado en el negocio a tiempo completo.</p>
          <p><strong>Tu producto es muy técnico o está regulado.</strong> Dispositivos médicos, B2B industrial, servicios profesionales muy especializados. La publicidad efectiva requiere un conocimiento del producto que un equipo externo tarda meses en adquirir. Una contratación interna que ya lo tiene superará a una agencia generalista en esta dimensión, al menos al principio.</p>
          <p><strong>Ya tienes una función de marketing interna sólida.</strong> Si tienes un responsable de marketing con experiencia real en paid media, un especialista interno encaja sin fricción. La dificultad de coordinación que complica las relaciones con agencias desaparece cuando todos están en el mismo edificio trabajando hacia los mismos objetivos.</p>
          <p><strong>Tu plan a largo plazo es un equipo interno de todas formas.</strong> El coste de transición es real &mdash; selección, adaptación, caída temporal de eficiencia &mdash; pero la economía cambia con la escala. Iniciar la contratación a €30.000/mes de inversión te da tiempo para contratar bien en lugar de con urgencia.</p>

          <h2 id="honest-recommendation">Nuestra recomendación honesta</h2>
          <p>El punto de equilibrio entre equipo interno y agencia suele estar alrededor de €20.000 al mes en inversión publicitaria. Por debajo de esa cifra, las agencias ganan en eficiencia de costes casi siempre cuando tienes en cuenta el coste total del equipo interno. Por encima de €50.000 al mes, el cálculo cambia y un modelo híbrido a menudo supera a cualquiera de las dos opciones por separado.</p>
          <p>Trabajamos con una empresa de servicios profesionales en Calvi&agrave;, Mallorca, que aprendió esto en carne propia. Invertían €6.000 al mes en Google Ads. Contrataron a una responsable de marketing, le dieron los recursos necesarios y corrieron el experimento durante seis meses. Los resultados fueron decepcionantes. No porque la persona fuera inadecuada para el puesto &mdash; era experimentada y capaz. El problema era estructural: una sola persona no puede gestionar profesionalmente Google Ads, una cuenta de Meta, una web, un calendario de contenidos e informes mensuales de rendimiento de forma simultánea. Eso no es un fallo de contratación. Es un problema de alcance.</p>
          <p>Pasaron a <a href="/es/agencia-de-marketing-mallorca/">pmax</a> en el primer trimestre de 2026. En 12 semanas, el coste por lead cualificado había caído un 38%. El presupuesto publicitario no cambió. Lo que cambió fue el foco en los canales, una estructura de cuenta correcta y personas dedicadas a cada componente en lugar de un generalista estirado por todo a la vez.</p>
          <p>Si inviertes €3.000 al mes en publicidad y te preguntas si contratar equipo interno: todavía no. Construye tus canales primero con una agencia. Aprende qué funciona realmente para tu negocio. Cuando la inversión publicitaria justifique una contratación a tiempo completo y entiendas la disciplina lo suficiente como para evaluar candidatos correctamente, contrata. Puede que eso sea dentro de 18 meses. Es la decisión correcta.</p>
          <p><a href="/es/about/">Philipp</a>, que fundó pmax, pasó años en el lado del cliente antes de crear la agencia. El punto de partida de este artículo fue su propia frustración al recibir consejos sesgados cuando era él quien tomaba la decisión de contratar. El sesgo de este artículo no es hacia las agencias. Es hacia la honestidad.</p>
          <p>Consulta nuestra <a href="/es/services/">lista completa de servicios</a> o <a href="/es/contact/">inicia una conversación</a> &mdash; te diremos directamente si contratarnos tiene sentido para donde estás ahora.</p>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">En resumen</span>
            <p>Por debajo de €20.000/mes en inversión publicitaria, una agencia casi siempre gana en coste total de propiedad. Por encima de €50.000/mes, plantéate un modelo híbrido. En el tramo intermedio, la respuesta depende de tu producto, tu equipo y la velocidad a la que necesitas avanzar.</p>
          </div>

          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=performance-marketing-agency-vs-in-house">cuéntanos brevemente tu situación</a> &mdash; te respondemos en menos de un día hábil. Primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'linkedin-ads-b2b-spain': {
      title: 'LinkedIn Ads para B2B en España: lo que funciona de verdad',
      deck: 'Benchmarks de CPL realistas por sector, la checklist de targeting de LinkedIn y una firma de abogados en Palma que redujo el coste por lead de 184 € a 67 € en 16 semanas.',
      toc: [
        'LinkedIn vs. Meta para B2B: la diferencia real',
        'Qué CPLs se manejan en España',
        'La checklist de targeting de LinkedIn',
        'Por qué la mayoría de campañas de LinkedIn rinden por debajo',
        'Un caso en Palma: de 184 € a 67 € de CPL',
        'Antes de empezar',
      ],
      faqs: [
        {
          q: '¿Cuánto cuestan los LinkedIn Ads en España?',
          a: 'Los CPMs de LinkedIn en España se mueven habitualmente entre 25 y 65 € para audiencias B2B, con CPCs de entre 4 y 12 € según la precisión del targeting y el formato del anuncio. El Sponsored Content en el feed está en la parte alta del rango; los Message Ads y los Text Ads son más baratos, pero convierten menos. Tu coste total depende mucho del tamaño de la audiencia: un targeting más ajustado y con mayor intención cuesta más por impresión, pero menos por lead cualificado.',
        },
        {
          q: '¿Qué CPL puedo esperar de LinkedIn Ads para servicios profesionales en España?',
          a: 'Para negocios de servicios profesionales en España &mdash; despachos de abogados, consultoras, asesorías contables &mdash; pmax estima un CPL realista en LinkedIn de entre 45 y 120 €, una vez que las campañas están bien configuradas. Las campañas iniciales sin refinamiento de audiencia suelen aterrizar en 150&ndash;250 €. La diferencia está casi siempre en la disciplina de targeting y el formato creativo, no en el presupuesto.',
        },
        {
          q: '¿Vale la pena LinkedIn Ads para pequeños negocios B2B?',
          a: 'Depende del valor medio de tu operación. Si un nuevo cliente vale 5.000 € o más, el CPL de LinkedIn casi siempre está justificado. Si tus operaciones están por debajo de los 2.000 €, la economía rara vez funciona &mdash; incluso con un CPL bien gestionado de 80 €, necesitas una tasa de cierre suficientemente alta para que el canal sea rentable. Google Search suele ofrecer mejor economía para B2B de menor ticket con presupuestos más ajustados.',
        },
        {
          q: '¿Cuál es el presupuesto mínimo para LinkedIn Ads en España?',
          a: 'El mínimo propio de LinkedIn es 10 €/día por campaña, pero es demasiado poco para generar datos útiles. Un mínimo realista para una sola campaña en España es 2.500 €/mes en inversión publicitaria &mdash; suficiente para generar entre 20 y 40 leads al mes con CPLs realistas y dar al algoritmo señal suficiente para optimizar. Por debajo de eso, trátalo como un ejercicio de aprendizaje, no como un canal de performance.',
        },
        {
          q: '¿Cómo funciona el targeting de LinkedIn Ads para audiencias españolas?',
          a: 'El targeting de LinkedIn en España utiliza datos profesionales autodeclarados: cargo, tamaño de empresa, sector, seniority, geografía y habilidades. España tiene aproximadamente 17 millones de miembros en LinkedIn. Filtrar por nivel Director o superior en servicios profesionales da entre 280.000 y 350.000 perfiles alcanzables &mdash; suficiente para campañas relevantes sin agotar la audiencia en pocas semanas. Puedes añadir targeting por idioma para llegar específicamente a profesionales con perfil en español, inglés o alemán.',
        },
      ],
      prose: (
        <>
          <p>LinkedIn es la plataforma de publicidad más cara en B2B por CPM. También es, con el briefing adecuado, el lugar más barato para encontrar un comprador empresarial cualificado. La diferencia entre estas dos afirmaciones se llama disciplina de targeting y formato creativo &mdash; no presupuesto.</p>
          <p>Esta es una guía práctica para negocios B2B que operan en Mallorca y España. Cubrimos lo que LinkedIn cuesta realmente aquí, cómo son los CPLs realistas por sector y los errores estructurales que hacen que la mayoría de campañas rindan por debajo antes de recibir una oportunidad justa.</p>

          <h2 id="linkedin-vs-meta">LinkedIn vs. Meta para B2B: la diferencia real</h2>
          <p>La diferencia fundamental no es el formato ni el placement. Es la intención de la audiencia.</p>
          <p>En LinkedIn, un usuario que navega por su feed está en modo profesional. Lee noticias del sector, sigue a colegas, actualiza su perfil de carrera. Un anuncio de una solución de legal tech o una consultoría inmobiliaria comercial aterriza en un contexto que tiene sentido. En Meta, esa misma persona está haciendo scroll entre fotos de amigos, viendo vídeos, consumiendo contenido de ocio. El mismo anuncio aterriza como una interrupción.</p>
          <p>Más concretamente: el targeting de LinkedIn se basa en datos profesionales autodeclarados. Cargo, tamaño de empresa, sector, seniority, habilidades &mdash; todo declarado por el propio miembro. Cuando segmentas por &ldquo;Managing Partner + Derecho + España&rdquo; en LinkedIn, llegas exactamente a quien crees. Cuando segmentas el mismo perfil en Meta, llegas a personas cuyos intereses inferidos sugieren que podrían ser esa persona. La brecha de conversión es real y consistente.</p>
          <p>Los LinkedIn Lead Gen Forms amplifican esto aún más. Se rellenan automáticamente con los datos del perfil del miembro, no requieren redirigir a una landing page y convierten a 3&ndash;4 veces la tasa de formularios equivalentes en landing page para ofertas B2B. El trade-off es el coste: los CPMs de LinkedIn en España rondan los 25&ndash;65 €, frente a los 8&ndash;15 € de una audiencia B2B similar en Meta. Pero el CPM no es la métrica que importa &mdash; el CPL sí.</p>
          <p>Nuestra <a href="/es/services/paid-social/">gestión de LinkedIn Ads</a> cubre el funnel completo: awareness con Thought Leader Ads, captación de leads con Sponsored Content y Lead Gen Forms, y retargeting mediante Matched Audiences construidas a partir de tu CRM y los visitantes de tu web.</p>

          <h2 id="cpl-spain">Qué CPLs se manejan en España</h2>
          <p>Los rangos siguientes son estimaciones de pmax basadas en campañas gestionadas en España entre 2024 y 2026. Asumen campañas correctamente estructuradas &mdash; objetivo adecuado, audiencia segmentada de menos de 500.000 miembros, creativo relevante, inversión mínima de 2.500 €/mes. Las campañas iniciales sin estas condiciones aterrizan habitualmente el doble de alto.</p>

          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Sector (España)</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>LinkedIn CPL</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Google Search CPL</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Meta CPL</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { sector: 'Servicios profesionales', li: '€45–120', gs: '€35–95', meta: '€25–65' },
                  { sector: 'SaaS / B2B tech', li: '€80–200', gs: '€60–150', meta: '€40–90' },
                  { sector: 'Inmobiliario comercial', li: '€60–150', gs: '€45–120', meta: '€30–75' },
                  { sector: 'Asesoría financiera', li: '€70–170', gs: '€55–130', meta: '€35–85' },
                ].map(row => (
                  <tr key={row.sector} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.sector}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.li}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.gs}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.meta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: '#6a6a6a', marginTop: -8, marginBottom: 24 }}>Estimaciones de pmax basadas en campañas en España 2024&ndash;2026. Las cifras de Google Search y Meta corresponden a campañas configuradas para B2B, no a medias generales de mercado. Todos los CPLs asumen una definición de lead cualificado &mdash; no un envío de formulario sin más.</p>

          <p>La tabla no hace de LinkedIn la opción obvia. Google Search suele ofrecer mejores CPLs en sectores con términos de búsqueda claros y de alta intención &mdash; &ldquo;abogado inmobiliario comercial Palma&rdquo; es una señal de comprador distinta a una impresión en LinkedIn. Para negocios con demanda de búsqueda establecida, <a href="/es/services/google-ads/">Google Search</a> debería correr en paralelo a LinkedIn, no en lugar de él. La combinación adecuada depende de dónde están tus compradores en el ciclo de decisión cuando los alcanzas.</p>
          <p>Para negocios de <a href="/es/industries/">servicios profesionales e inmobiliario comercial</a> donde el ciclo de compra es largo y los tomadores de decisión no buscan activamente, LinkedIn suele superar a Google en pipeline cualificado incluso cuando el CPL bruto es más alto.</p>

          <h2 id="targeting-checklist">La checklist de targeting de LinkedIn</h2>
          <p>Esta es la checklist que revisamos en cada nueva cuenta de LinkedIn B2B en España. Es lo suficientemente específica para ser útil &mdash; no &ldquo;segmenta a las personas correctas&rdquo;, sino exactamente qué ajustes tocar y en qué orden.</p>
          <ul>
            <li><strong>Cargo:</strong> Sé específico. &ldquo;Managing Partner&rdquo; y &ldquo;Chief Legal Officer&rdquo; son personas distintas con mandatos distintos. No los juntes en el mismo ad set. Empieza con tres a cinco títulos precisos antes de añadir targeting por función general.</li>
            <li><strong>Tamaño de empresa:</strong> Ajusta a tu ICP. Si atiendes a empresas de 50&ndash;500 personas, establece ese rango. El targeting enterprise (&gt;10.000 empleados) cambia completamente los requisitos de mensaje y formato.</li>
            <li><strong>Sector:</strong> Usa la taxonomía propia de LinkedIn, no el proxy de intereses de Meta. &ldquo;Servicios jurídicos&rdquo; en LinkedIn es un sector autodeclarado; en Meta es un interés inferido.</li>
            <li><strong>Geografía:</strong> Para España, configura &ldquo;España&rdquo; a nivel de país y luego prueba un ad set separado filtrado a Madrid y Barcelona si tu servicio es específico de esas ciudades. Las audiencias de Mallorca son pequeñas (&lt;50.000 profesionales senior) &mdash; combina el targeting de la isla con España a nivel nacional para tener volumen.</li>
            <li><strong>Seniority:</strong> Director o superior para decisiones de compra. Manager y Senior para prescriptores. Campañas separadas &mdash; el creativo y el CTA difieren significativamente.</li>
            <li><strong>Idioma:</strong> LinkedIn permite segmentar por idioma de perfil. Úsalo para separar audiencias en español de las que tienen el perfil en inglés o alemán, especialmente en Mallorca donde los ejecutivos germanófonos son un segmento relevante.</li>
            <li><strong>Exclusiones:</strong> Sube tu lista de clientes actuales como audiencia de supresión. Excluye a estudiantes. Excluye perfiles de nivel de entrada. Cada impresión no cualificada cuesta el mismo CPM que una cualificada.</li>
            <li><strong>Test de Matched Audiences:</strong> Lanza un ad set contra tu targeting por atributos y otro en paralelo contra una Matched Audience (visitantes de tu web o subida de CRM). La señal ganadora informa todas las decisiones de escalado futuras.</li>
          </ul>

          <h2 id="why-campaigns-fail">Por qué la mayoría de campañas de LinkedIn rinden por debajo</h2>
          <p>Cuatro errores estructurales explican la gran mayoría de campañas de LinkedIn B2B que heredamos con mal rendimiento.</p>
          <p><strong>Objetivo de campaña incorrecto.</strong> El algoritmo de LinkedIn optimiza para la señal que le das. Seleccionar &ldquo;Visitas al sitio web&rdquo; lo entrena para encontrar personas que hacen clic en enlaces. Seleccionar &ldquo;Generación de leads&rdquo; lo entrena para encontrar personas que envían formularios. La mayoría de campañas que heredamos corren con objetivos de tráfico mientras se preguntan por qué el CPL es alto. La corrección lleva tres clics y lo cambia todo.</p>
          <p><strong>Audiencia demasiado amplia.</strong> El total de miembros de LinkedIn en España es de aproximadamente 17 millones. Una audiencia de &ldquo;todos los profesionales en España&rdquo; gastará tu presupuesto eficientemente según la señal de optimización de LinkedIn &mdash; que no es tu señal de ingresos. Las audiencias objetivo por encima del millón de miembros casi siempre rinden por debajo en CPL para B2B. Por debajo de 50.000, la frecuencia se convierte en un problema rápidamente. El rango de 80.000&ndash;400.000 tiende a dar los mejores resultados para B2B en España.</p>
          <p><strong>Sin diferenciación creativa por etapa del funnel.</strong> Un anuncio de awareness y uno de conversión no pueden ser el mismo activo. Las audiencias frías necesitan contexto y credibilidad. Las audiencias calientes (retargeting de visitantes de web, espectadores de vídeo) necesitan un CTA específico con poca fricción. Servir el mismo Sponsored Content a ambas es despilfarrar en las dos.</p>
          <p><strong>Presupuesto por debajo del umbral de aprendizaje.</strong> LinkedIn recomienda un mínimo de 50 €/día por campaña para salir de la fase de aprendizaje con datos utilizables. Por debajo de eso, el algoritmo nunca se estabiliza. Muchas campañas B2B en España corren con 20&ndash;30 €/día y pasan meses en un bucle sin datos. O te comprometes con el mínimo o no lances el canal.</p>
          <p><strong>Sin Conversions API.</strong> La atribución solo mediante pixel de LinkedIn pierde aproximadamente el 30&ndash;40 % de las conversiones en entornos con restricciones de consentimiento. Conectar la Conversions API da al algoritmo señal real &mdash; especialmente importante en España bajo la aplicación del GDPR. Sin ella, optimizas con datos parciales y lo pagas.</p>

          <h2 id="palma-case">Un caso en Palma: de 184 € a 67 € de CPL</h2>
          <p>Una firma de abogados internacional con oficina en Palma y clientes en toda la UE llegó a nosotros en el Q4 de 2025. Su campaña de LinkedIn llevaba siete meses activa. El CPL estaba en 184 € y no había cambiado de forma significativa desde el lanzamiento. El responsable de cuenta de su agencia anterior describía la campaña como &ldquo;en optimización&rdquo;.</p>
          <p>Los problemas eran estructurales, no estacionales. El objetivo de campaña estaba configurado como Visitas al sitio web. La audiencia era &ldquo;Profesionales jurídicos en España&rdquo; &mdash; 2,3 millones de miembros, demasiado amplia. Un único activo de Sponsored Content corría sin cambios sobre toda la audiencia. No había capa de retargeting, no había Lead Gen Form y no había Conversions API conectada. El pixel se disparaba al cargar la página, no en acciones cualificadas.</p>

          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Métrica</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Antes</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Después (16 semanas)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Cost per lead (CPL)', before: '€184', after: '€67' },
                  { metric: 'Objetivo de campaña', before: 'Visitas al sitio web', after: 'Generación de leads' },
                  { metric: 'Tamaño de audiencia', before: '2,3 M', after: '190 K' },
                  { metric: 'Leads cualificados al mes', before: '6', after: '21' },
                  { metric: 'Inversión publicitaria mensual', before: '€2.200', after: '€2.800' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>Los cambios estructurales: objetivo cambiado a Generación de leads con el Lead Gen Form nativo de LinkedIn (prerrellenado con datos del perfil); audiencia reducida a Managing Directors, Partners y C-suite en despachos de abogados, consultoras y empresas de asesoría financiera en España con 10&ndash;500 empleados &mdash; 190.000 miembros; creativo dividido en tres variantes que probaban distintas señales de credibilidad (resultados de clientes, credenciales del equipo, áreas de práctica específicas); Conversions API conectada a su CRM para que las consultas cualificadas &mdash; no las visitas a páginas &mdash; retornaran como eventos de conversión.</p>
          <p>La inversión subió ligeramente, de 2.200 € a 2.800 €/mes. Los leads cualificados mensuales pasaron de 6 a 21. El CPL bajó de 184 € a 67 € en 16 semanas. La definición interna de la firma de &ldquo;cualificado&rdquo; se mantuvo constante durante todo el proceso &mdash; una consulta reservada con un prospecto que cumplía sus criterios de ICP, no un envío de formulario sin más.</p>

          <h2 id="before-you-start">Antes de empezar</h2>
          <p>Tres cosas que debes tener en orden antes de lanzar LinkedIn Ads para B2B en España:</p>
          <p><strong>Un ICP definido con atributos buscables en LinkedIn.</strong> &ldquo;Decisores senior en servicios profesionales&rdquo; no es suficientemente específico para segmentar. &ldquo;Managing Partners en despachos de abogados con 20&ndash;200 empleados en Madrid, Barcelona y Palma, con perfil en español o inglés&rdquo; sí. Necesitas la lista de cargos, la correspondencia con la taxonomía de sectores, el rango de tamaño de empresa y la geografía antes de abrir el Campaign Manager.</p>
          <p><strong>Un presupuesto de medios mínimo de 2.500 €/mes.</strong> Por debajo de eso, estás pagando el impuesto de fase de aprendizaje de LinkedIn sin generar datos suficientes para salir de ella. Recibirás impresiones. No recibirás una señal fiable. Si tu presupuesto es menor, empieza con Google Search y vuelve a LinkedIn cuando los valores de operación justifiquen el CPL.</p>
          <p><strong>Un plan de conversiones offline.</strong> El reporting nativo de LinkedIn mide los envíos de formulario y las visitas a la landing page. Tu métrica real de éxito es el pipeline cualificado y los ingresos cerrados. Conecta la Conversions API a tu CRM antes del lanzamiento de la campaña, no después de tres meses con resultados inframedidos.</p>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">La conclusión</span>
            <p>LinkedIn para B2B en España funciona. Los CPMs son altos y la curva de aprendizaje es real, pero la calidad de audiencia para ventas profesionales y enterprise no tiene rival en ningún otro canal de pago. El modo de fallo es casi siempre estructural &mdash; objetivo incorrecto, audiencia demasiado amplia, sin Conversions API &mdash; no el presupuesto. Primero arregla la estructura.</p>
          </div>

          <p>Nuestro <a href="/es/services/paid-social/">servicio de paid social</a> incluye LinkedIn Ads para B2B &mdash; estrategia, construcción de campaña, creativo y optimización continua. También trabajamos en los verticales de <a href="/es/industries/">servicios profesionales e inmobiliario</a> en España. Si quieres valorar si LinkedIn tiene sentido para tu situación concreta, <a href="/es/cases/">revisa primero nuestro archivo de casos</a> y luego contacta.</p>

          <p>¿Tu campaña de LinkedIn no está generando el CPL que necesitas? <a href="/es/contact/?topic=linkedin-ads-b2b-spain">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'google-shopping-kampagne-leitfaden': {
      toc: [
        'Standard Shopping vs. Performance Max',
        'Requisitos del feed de Merchant Center',
        'La configuración en 6 pasos',
        'Benchmarks de ROAS por categoría',
        'Un caso en Mallorca: Mallorca Artesanía',
        'Errores frecuentes',
      ],
      faqs: [
        {
          q: '¿Cuál es la diferencia entre Google Shopping y Performance Max?',
          a: 'Las campañas de Standard Shopping te dan control explícito: fijas pujas por producto o grupo de productos, ves los datos de términos de búsqueda individuales y puedes excluir consultas concretas. Performance Max es un tipo de campaña multicanal (Shopping, Display, YouTube, Gmail, Maps) optimizada por el machine learning de Google. Cedes el control granular a cambio de alcance multicanal y la capacidad de Google para descubrir demanda nueva. Standard Shopping es el mejor punto de partida para cuentas nuevas o productos con márgenes ajustados; Performance Max suele superar en cuentas consolidadas con más de 50 conversiones mensuales.',
        },
        {
          q: '¿Qué ROAS puedo esperar de Google Shopping?',
          a: 'Con base en benchmarks internos de pmax de cuentas gestionadas en Alemania y España, 2024–2026: Moda 2,8–4,2×, Hogar y Jardín 3,1–5,0×, Electrónica 1,8–3,2×, Deporte 2,5–3,8×. La electrónica parece baja porque los márgenes son estrechos y la competencia es intensa. Calcula tu ROAS de break-even antes de fijar un objetivo: con un margen bruto del 35 %, el break-even es 2,86×.',
        },
        {
          q: '¿Cuánto cuesta una campaña de Google Shopping en España?',
          a: 'Google Shopping funciona con un modelo de coste por clic. Los CPCs en e-commerce español rondan típicamente 0,15–0,80 € para retail general y 0,40–2,50 € para categorías de mayor valor. El gasto mensual total depende de tu estrategia de puja, el objetivo de ROAS y el tamaño del catálogo. Prueba mínima con sentido: 500–1.000 €/mes durante cuatro semanas para recopilar suficientes datos de conversión y que el algoritmo pueda optimizar.',
        },
        {
          q: '¿Cuánto tarda Google Shopping en mostrar resultados?',
          a: 'Técnicamente, los anuncios de Shopping pueden aparecer pocas horas después de que se apruebe la campaña. La optimización con sentido lleva 4–6 semanas: el Smart Bidding de Google necesita aproximadamente 50 conversiones en un período de 30 días para salir de la fase de aprendizaje y empezar a optimizar de forma eficiente. Performance Max suele tardar más que Standard Shopping en estabilizarse porque aprende en más canales simultáneamente.',
        },
        {
          q: '¿Necesito una cuenta de Google Merchant Center para publicar anuncios de Shopping?',
          a: 'Sí, sin excepción. Google Merchant Center es donde vive tu feed de productos: el archivo de datos estructurados que le dice a Google qué vendes, a qué precio y con qué disponibilidad. Sin un feed de Merchant Center aprobado, los anuncios de Shopping no pueden publicarse. Merchant Center es gratuito; el coste está en el tiempo necesario para conseguir que un feed de calidad se apruebe y se mantenga.',
        },
      ],
      prose: (
        <>
          <p>Google Shopping en 2026 no es lo que era en 2022. La introducción de Performance Max, la retirada de Smart Shopping y tres años de mejoras en machine learning han cambiado significativamente la estructura de decisión. La pregunta fundamental ya no es &ldquo;¿cómo configuro anuncios de Shopping?&rdquo; sino &ldquo;¿qué tipo de campaña, y por qué?&rdquo;</p>
          <p>Esta guía responde primero esa pregunta y luego recorre los requisitos del feed, la secuencia de configuración, los benchmarks de ROAS y los errores que corregimos con más frecuencia cuando heredamos cuentas de Shopping. Consulta nuestra guía sobre <a href="/es/blog/was-kostet-google-ads/">cuánto cuesta Google Ads</a> si la planificación del presupuesto es la pregunta previa.</p>

          <h2 id="standard-vs-pmax">Standard Shopping vs. Performance Max</h2>
          <p>Las campañas de Standard Shopping te dan control. Fijas pujas a nivel de producto o grupo de productos. Ves los términos de búsqueda que activaron tus anuncios. Puedes excluir consultas que desperdician presupuesto y construir estructuras de grupos de anuncios que reflejen la lógica de tu catálogo.</p>
          <p>Performance Max le da el control a Google. Sirve anuncios de Shopping, pero también Display, YouTube, Gmail y Maps &mdash; todo desde una campaña, optimizada por machine learning hacia la conversión que especifiques. No puedes ver datos de términos de búsqueda individuales. No puedes pujar por producto. Puedes influir en ella mediante la calidad de los activos y las señales de audiencia, pero no puedes dirigirla.</p>
          <p>La pregunta práctica: ¿cuándo ceder el control mejora los resultados?</p>
          <p><strong>Empieza con Standard Shopping si:</strong> tu cuenta tiene menos de 50 conversiones al mes (PMax necesita datos para optimizar y sin ellos se comportará de forma errática); tus márgenes difieren significativamente por producto y necesitas control granular de pujas para mantenerte rentable; o tu feed tiene problemas de calidad que aún no has resuelto del todo &mdash; PMax amplifica las señales del feed, buenas y malas.</p>
          <p><strong>Prueba Performance Max si:</strong> tu cuenta genera de forma consistente 50+ conversiones mensuales y tiene datos de compra limpios con valores de ingresos reales; tienes un catálogo amplio donde gestionar pujas por grupo de productos en Standard Shopping resulta operativamente insostenible; o estás expandiéndote a nuevos mercados donde aún no sabes qué consultas convierten.</p>
          <p>La transición de Standard a PMax no es automática. La calidad del feed y la calidad de la señal de conversión son lo que hace que funcione. Sin ambas, consolidar en Performance Max suele producir peores resultados, no mejores.</p>

          <h2 id="feed-requirements">Requisitos del feed de Merchant Center</h2>
          <p>El feed es el creativo en Shopping. Un feed bien estructurado en una campaña mediocre supera a una estructura de campaña brillante construida sobre un feed deficiente. Todos los campos siguientes deben estar presentes y ser precisos antes de que se lance una campaña:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Campo</th>
                  <th style={{ textAlign: 'left', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Requisito</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { field: 'id', req: 'Único por producto, máx. 50 caracteres; no reutilizar tras eliminar' },
                  { field: 'title', req: 'Incluir marca y atributos clave (color, talla, material) — no solo el nombre del producto' },
                  { field: 'description', req: '500–1.000 caracteres; factual, rico en keywords, sin lenguaje promocional' },
                  { field: 'price', req: 'Debe coincidir exactamente con la landing page; usar sale_price para promociones' },
                  { field: 'availability', req: 'in_stock / out_of_stock / preorder — actualizar en tiempo real' },
                  { field: 'link', req: 'URL directa al producto, no a la homepage; debe cargar en menos de 3 segundos' },
                  { field: 'image_link', req: 'Mínimo 800×800 px; fondo blanco o neutro; el producto ocupa el 75 %+ del encuadre' },
                  { field: 'gtin', req: 'EAN, ISBN o UPC — obligatorio en la mayoría de categorías; sin GTIN se limita la cuota de impresiones' },
                ].map(row => (
                  <tr key={row.field} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#3cffd0', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{row.field}</td>
                    <td style={{ padding: '10px 0 10px 16px', color: '#c8c8c8' }}>{row.req}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Campos opcionales pero de alto impacto: <code>brand</code>, <code>color</code>, <code>size</code>, <code>material</code>, <code>product_type</code>. Estos alimentan los filtros de Shopping y mejoran significativamente la capacidad de Google para relacionar tus productos con las consultas relevantes. Inclúyelos.</p>
          <p>El error de feed más habitual que provoca suspensiones de Merchant Center: precios que no coinciden entre el feed y la landing page. El precio en el feed debe coincidir exactamente con lo que el usuario ve al llegar, incluido el IVA donde corresponda. Es la razón más frecuente por la que se suspenden las cuentas &mdash; y la más evitable.</p>

          <h2 id="six-step-setup">La configuración en 6 pasos</h2>
          <p>La secuencia siguiente evita los fallos de lanzamiento más comunes. Los pasos 1 y 2 son requisitos previos &mdash; saltarse cualquiera de ellos produce una campaña que gasta presupuesto antes de poder aprender.</p>
          <ol>
            <li><strong>Auditar y limpiar el feed de Merchant Center.</strong> Todos los campos obligatorios presentes, precios que coincidan con las landing pages, GTIN completado donde sea posible. Pasa el feed por Merchant Center Diagnostics y resuelve todos los errores y advertencias antes de crear una campaña. Un feed con errores activos limitará la elegibilidad de impresiones desde el primer día.</li>
            <li><strong>Configurar el tracking de conversiones con valores de transacción.</strong> Los eventos de compra con valores de ingresos reales son imprescindibles para la optimización de ROAS. Si usas GA4, vincúlalo con Google Ads e importa el evento de compra con el parámetro <code>value</code>. Verifica que la importación esté registrando cifras de ingresos reales, no un placeholder fijo &mdash; el algoritmo optimiza contra el valor que recibe.</li>
            <li><strong>Elegir Standard Shopping o Performance Max.</strong> Aplica los criterios del apartado anterior. Para cuentas con menos de 50 conversiones al mes, Standard Shopping primero. Para cuentas consolidadas, ejecuta ambas en paralelo con un reparto de presupuesto claro y un período de evaluación de 6 semanas antes de comprometerte con una.</li>
            <li><strong>Estructurar las campañas de Standard Shopping por categoría de producto.</strong> Una campaña por categoría principal (Moda, Electrónica, Hogar y Jardín), con grupos de anuncios para subcategorías. Esto te da control de presupuesto y puja al nivel que importa &mdash; fundamental cuando los márgenes difieren significativamente en tu catálogo.</li>
            <li><strong>Fijar el objetivo de ROAS inicial de forma conservadora.</strong> Un objetivo fijado de forma demasiado agresiva priva a la campaña de tráfico durante la fase de aprendizaje. Empieza un 20&ndash;30 % por debajo de tu objetivo de ROAS real y ajústalo tras cuatro semanas de datos de conversión estables.</li>
            <li><strong>Aplicar keywords negativas y exclusiones de marca.</strong> En Standard Shopping, sube una lista de keywords negativas para excluir patrones de consulta irrelevantes y despilfarradores. En Performance Max, añade exclusiones de marca para evitar que la campaña canibalize tus campañas de Brand Search &mdash; sin esto, pagas dos veces por capturar demanda que ya tenías.</li>
          </ol>

          <h2 id="roas-benchmarks">Benchmarks de ROAS por categoría</h2>
          <p>Estos son benchmarks internos de pmax de cuentas gestionadas en Alemania y España, 2024&ndash;2026. Úsalos como orientación, no como objetivos &mdash; tu margen bruto, valor medio del pedido, tasa de devoluciones y densidad competitiva determinarán lo que es alcanzable en tu cuenta concreta.</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Categoría</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Rango ROAS</th>
                  <th style={{ textAlign: 'left', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Notas</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: 'Moda', roas: '2,8–4,2×', note: 'Alta tasa de devoluciones; optimiza el ROAS neto tras devoluciones' },
                  { cat: 'Hogar y Jardín', roas: '3,1–5,0×', note: 'Ciclo de decisión más largo; el retargeting aporta 0,5–1,0× adicional' },
                  { cat: 'Electrónica', roas: '1,8–3,2×', note: 'Márgenes estrechos, alta competencia; calcula el break-even primero' },
                  { cat: 'Deporte', roas: '2,5–3,8×', note: 'Picos de demanda estacionales; precarga el presupuesto antes de los picos' },
                ].map(row => (
                  <tr key={row.cat} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.cat}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.roas}</td>
                    <td style={{ padding: '10px 0 10px 16px', color: '#949494', fontSize: 12 }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>El rango de electrónica parece bajo. Es correcto. Electrónica tiene los márgenes más estrechos y los compradores más sensibles al precio en el e-commerce europeo. Un ROAS de 2,5× en un producto con un 12 % de margen bruto es no rentable. Calcula tu ROAS de break-even antes de fijar un objetivo: divide 1 entre tu porcentaje de margen bruto. Con un margen del 35 %, el break-even es 2,86×. Fija tu objetivo por encima de esa cifra, no por debajo.</p>

          <h2 id="mallorca-artesania">Un caso en Mallorca: Mallorca Artesanía</h2>
          <p>Mallorca Artesanía es un negocio de e-commerce de productos artesanales con sede en Palma &mdash; cerámica, textiles y artículos de cuero hechos a mano, vendidos a clientes europeos online. Vinieron a trabajar con nosotros con Standard Shopping y un ROAS de cuenta de 2,2×. Técnicamente rentable, pero muy por debajo de lo que el catálogo y los márgenes permitían.</p>
          <p>El diagnóstico fue estructural. Su cuenta de Standard Shopping tenía 38 grupos de anuncios, la mayoría de ellos gravemente infrafinanciados. Google no recopilaba suficientes datos de conversión de ningún grupo de anuncios individual para optimizar de forma eficiente. Las campañas estaban tan fragmentadas que era imposible salir de la fase de aprendizaje &mdash; cada grupo tenía un presupuesto demasiado pequeño para lograrlo.</p>
          <p>Primero hicimos un repaso de calidad del feed: corregimos 23 GTINs ausentes, reescribimos 140 títulos de producto para incluir atributos clave (material, color, origen) y añadimos imágenes de lifestyle junto a las fotos de producto existentes. Solo entonces consolidamos en Performance Max.</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Métrica</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Antes</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Después (10 semanas)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'ROAS de cuenta', before: '2,2×', after: '4,1×' },
                  { metric: 'Tasa de conversión', before: '1,9 %', after: '3,4 %' },
                  { metric: 'Cuota de impresiones', before: '31 %', after: '58 %' },
                  { metric: 'Ingresos (media semanal)', before: '€4.100', after: '€8.800' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>La transición a PMax no fue la intervención. El repaso de calidad del feed y la limpieza de la señal de conversión fueron la intervención. Sin ambas, consolidar 38 grupos de anuncios infrafinanciados en Performance Max habría producido una campaña PMax igualmente deficiente con menos palancas para diagnosticarla. Consulta nuestros <a href="/es/cases/">casos de cliente</a> para ver la metodología completa de análisis.</p>

          <h2 id="common-mistakes">Errores frecuentes</h2>
          <p><strong>Lanzar Performance Max en una cuenta nueva.</strong> PMax sin historial de conversiones optimiza para nada útil. Gastarás presupuesto en la fase de aprendizaje antes de que Google tenga ninguna señal de la que aprender. Standard Shopping primero &mdash; recoge 50 conversiones, luego evalúa PMax.</p>
          <p><strong>Ignorar la calidad del feed.</strong> El título del feed es la señal de relevancia principal en Shopping. &ldquo;Vestido Azul 123&rdquo; pierde frente a &ldquo;Vestido Maxi Floral de Mujer &mdash; Azul Marino &mdash; Tallas 36&ndash;48&rdquo; en cada consulta que importa. Las reescrituras de títulos y descripciones producen de forma consistente el mayor ROI de todas las tareas de optimización del feed &mdash; por encima de los cambios de puja y por encima de las capas de audiencia.</p>
          <p><strong>Fijar objetivos de ROAS sin conocer el break-even.</strong> El ROAS objetivo sin conocer tu margen bruto es adivinar. Calcula el break-even primero (1 dividido entre el margen bruto). Fija tu objetivo por encima de esa cifra con un margen para la tasa de devoluciones. Las agencias que se saltan este paso y fijan objetivos por intuición están optimizando tu cuenta para su dashboard, no para tu cuenta de resultados.</p>
          <p><strong>Vinculación rota de GA4.</strong> Las campañas de Shopping necesitan datos de compra limpios con valores de ingresos. Si tu importación de GA4 se dispara sin el parámetro <code>value</code>, Google optimiza por volumen de conversiones, no por beneficio. Revisa la importación en Google Ads en Conversiones: si los valores reportados son cero o idénticos en todas las transacciones, el vínculo está roto.</p>
          <p><strong>Exclusiones de marca ausentes en Performance Max.</strong> Sin exclusiones de marca, PMax competirá con tus propias campañas de Brand Search por las consultas de marca. Pagas dos veces por capturar demanda que ya tenías. Añade las exclusiones de marca en la configuración de la campaña PMax desde el primer día.</p>
          <p>Nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a> cubre Shopping, Performance Max y Search. Si gestionas campañas orientadas al mercado alemán, consulta también nuestra página <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a>.</p>
          <p>Si crees que aplica a tu negocio, <a href="/es/contact/?topic=google-shopping-kampagne-leitfaden">cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'tiktok-ads-mallorca-tourism': {
      toc: [
        'Por qué TikTok funciona diferente para el turismo',
        'Los formatos que generan reservas',
        'Cuánto cuesta publicar TikTok Ads en Mallorca',
        'Quién no debería publicar TikTok Ads',
        'Un caso de charter: Boat Escape Mallorca',
        'Cómo empezar',
      ],
      faqs: [
        {
          q: '¿Cuánto cuestan los TikTok Ads para un negocio turístico en España?',
          a: 'Los In-Feed Ads para hostelería y turismo en las Baleares cuestan típicamente entre €4 y €12 de CPM y entre €0,02 y €0,08 de CPV. Un test de cuatro semanas con sentido requiere unos €50/día — aproximadamente €1.400 en total. Los costes suben en temporada alta (junio–agosto) en todos los canales de pago, TikTok incluido, así que arrancar en temporada baja con CPMs más bajos y reimpactar en verano es la estructura más eficiente.',
        },
        {
          q: '¿Qué formato de TikTok Ads funciona mejor para hostelería?',
          a: 'Los Spark Ads son el formato con mayor ROI para la mayoría de negocios de hostelería. Promocionan contenido orgánico que ya ha generado engagement — la prueba social (likes, comentarios, shares) se conserva en la distribución pagada, haciendo que el anuncio parezca contenido real y no publicidad. Los Branded Content Ads de creadores locales generan típicamente 3–5× la tasa de engagement del contenido de marca propio para turismo en Mallorca.',
        },
        {
          q: '¿Puede permitirse TikTok Ads un pequeño negocio turístico en Mallorca?',
          a: 'Sí. El presupuesto mínimo de campaña en TikTok es accesible. Una campaña de Spark Ads con €50/día sobre tres piezas de contenido orgánico es un punto de partida realista. El requisito previo es tener vídeo que merezca la pena promocionar — TikTok premia la calidad creativa más que el tamaño del presupuesto. Si no puedes producir vídeo, la economía no funciona independientemente de cuánto gastes.',
        },
        {
          q: '¿Cuál es el presupuesto mínimo para probar TikTok Ads?',
          a: '€1.400–1.800 para un test de cuatro semanas te dan una señal estadísticamente útil sobre el rendimiento creativo y de audiencia. Por debajo de €800, la muestra es demasiado pequeña para sacar conclusiones fiables. Por encima de €3.000/mes, deberías tener suficientes datos de conversión para optimizar directamente contra eventos de reserva en lugar de proxies de parte alta del funnel.',
        },
        {
          q: '¿Funcionan los TikTok Ads para negocios estacionales?',
          a: 'Los negocios estacionales pueden usar TikTok Ads de forma efectiva, pero la continuidad importa. Publicar solo durante la temporada alta (típicamente junio–septiembre en Mallorca) significa empezar desde cero cada año — el algoritmo de TikTok no tiene memoria de campañas anteriores. La estructura más eficiente es una campaña de awareness con presupuesto reducido desde febrero, construyendo audiencias que reimpactar en temporada alta con mayor intención.',
        },
      ],
      prose: (
        <>
          <p>TikTok no es una red social. Es un motor de recomendación de contenido que, de paso, tiene funciones sociales. Para un negocio de hostelería o turismo en Mallorca, esa distinción importa más de lo que parece.</p>
          <p>En Meta o Google, segmentas audiencias según quiénes son &mdash; demografía, intereses, comportamiento previo. El algoritmo de TikTok distribuye el contenido según lo que un usuario ha consumido antes, no según a quién sigue. Es un conjunto de señales fundamentalmente distinto. Para el turismo, eso cambia lo que significa &ldquo;buen targeting&rdquo;.</p>

          <h2 id="tiktok-tourism-difference">Por qué TikTok funciona diferente para el turismo</h2>
          <p>Google Search captura demanda que ya existe. Alguien busca &ldquo;charter de barco en Mallorca&rdquo; y tú compites por ese clic. TikTok crea demanda. Un vídeo de 22 segundos de un catamarán fondeado frente a Cala Figuera planta la idea de un viaje en alguien que no estaba buscando nada.</p>
          <p>Esa es la diferencia entre intent y descubrimiento. Ambos tienen valor. Para un negocio turístico &mdash; un hotel, un beach club, un restaurante, una empresa de charter &mdash; el descubrimiento es donde está el verdadero apalancamiento. Vendes una aspiración, no respondes a una búsqueda.</p>
          <p>El algoritmo de TikTok aprende de los tiempos de visualización, las repeticiones, los shares y los guardados. Un vídeo sobre un charter en Mallorca que consigue 30 segundos de atención de alguien que nunca ha buscado &ldquo;charter de barco&rdquo; se convierte en una señal de interés. Al siguiente usuario se le muestra ese mismo vídeo con mayor probabilidad de que sea un prospecto real. Para contenido inherentemente visual y aspiracional &mdash; exactamente lo que es el turismo &mdash; ese efecto compuesto es la razón por la que TikTok supera a Meta en alcance de fase de descubrimiento.</p>
          <p>Un dato que sorprende a la mayoría de clientes: el segmento de 18&ndash;35 años es el mayor en volumen para el contenido de Mallorca en TikTok, pero el de 25&ndash;44 años genera las mayores conversiones en reservas. Ese grupo tiene poder adquisitivo, ciclos de decisión más cortos y tiende hacia reservas de mayor valor. Si optimizas por ingresos y no por alcance, ese es tu segmento principal.</p>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">Nota sobre atribución</span>
            <p>La ventana de atribución de TikTok es más corta que la de Meta. El tracking directo de conversiones para reservas de hotel o charter es más difícil de cerrar limpiamente. Con frecuencia optimizarás contra una mezcla de conversiones directas y comportamiento de view-through. Incorpora eso a tu modelo de medición desde el primer día &mdash; y no compares el recuento de conversiones bruto de TikTok con el de Meta sin ajustar por diferencias de ventana.</p>
          </div>

          <h2 id="formats-that-drive-bookings">Los formatos que generan reservas</h2>
          <p>Cinco formatos que conviene conocer, uno por uno &mdash; esta es la guía de formatos creativos que cubre el 90% de lo que necesita un negocio de hostelería en Mallorca al empezar:</p>
          <ol>
            <li><strong>Spark Ads</strong> &mdash; promociona contenido orgánico existente que ya ha generado engagement; conserva los likes, comentarios y shares, de modo que el anuncio parece contenido real, no publicidad.</li>
            <li><strong>In-Feed Ads</strong> &mdash; vídeos nativos en el feed For You; de 9 a 60 segundos, saltables tras 2 segundos; el formato de trabajo para alcance y awareness con el CPM más bajo.</li>
            <li><strong>TopView</strong> &mdash; pantalla completa al abrir la app; visibilidad máxima y CPM significativamente más alto; más adecuado para lanzamientos de temporada o momentos promocionales relevantes donde la eficiencia del CPM importa menos que el share of attention.</li>
            <li><strong>Branded Content Ads</strong> &mdash; contenido producido por creadores, autorizado y publicado como anuncio desde tu cuenta; típicamente 3&ndash;5&times; la tasa de engagement del contenido de marca propio para turismo en Mallorca.</li>
            <li><strong>Collection Ads</strong> &mdash; un vídeo combinado con fichas de producto deslizables debajo; más útil para negocios con varios productos reservables (tipos de habitación, paquetes de charter, experiencias gastronómicas) donde un solo anuncio puede mostrar toda la oferta.</li>
          </ol>
          <p>Para la mayoría de negocios de hostelería en Mallorca que empiezan en TikTok, los Spark Ads deben ir primero. Dedica cuatro semanas a construir contenido orgánico, identifica qué genera watch time genuino y luego pon presupuesto detrás de los ganadores. No lances pagado antes de tener una señal orgánica que merezca respaldo.</p>

          <h2 id="tiktok-ads-cost-mallorca">Cuánto cuesta publicar TikTok Ads en Mallorca</h2>
          <p>Benchmarks para campañas de hostelería y turismo en las Baleares, 2025&ndash;2026:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Formato</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Rango CPM</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Rango CPV</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { format: 'In-Feed (awareness)', cpm: '€4–10', cpv: '€0,03–0,07' },
                  { format: 'In-Feed (conversión)', cpm: '€7–12', cpv: '€0,04–0,08' },
                  { format: 'Spark Ads', cpm: '€4–9', cpv: '€0,02–0,06' },
                  { format: 'TopView', cpm: '€18–35', cpv: 'n/d' },
                ].map(row => (
                  <tr key={row.format} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.format}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cpm}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cpv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Presupuesto mínimo para un test con sentido: &euro;50/día durante cuatro semanas &mdash; unos &euro;1.400 en total para obtener una señal estadísticamente útil sobre creatividad y audiencia. Por debajo de esa cifra, estás quemando presupuesto con una muestra demasiado pequeña para aprender nada.</p>
          <p>Una nota sobre estacionalidad. El pico turístico de Mallorca (mayo&ndash;septiembre) sube los CPMs en todos los canales de pago, no solo en TikTok. Arrancar en febrero&ndash;abril, antes del pico, te permite construir audiencias a menor coste y reimpactarlas en temporada alta. Esa es la lógica de planificación de medios que separa las campañas estacionales eficientes de las caras &mdash; y la razón por la que una presencia continuada durante todo el año se paga sola, incluso con presupuestos reducidos en temporada baja.</p>

          <h2 id="who-should-not">Quién no debería publicar TikTok Ads</h2>
          <p>TikTok Ads no es la solución para todos. Tres casos en los que lo desaconsejaríamos:</p>
          <p><strong>Negocios B2B.</strong> El índice de audiencia de TikTok para intención de compra B2B es bajo. Los decisores están en la plataforma, pero no en modo de compra. LinkedIn es una asignación más eficiente para ese objetivo.</p>
          <p><strong>Negocios muy estacionales sin presupuesto durante todo el año.</strong> El algoritmo de TikTok necesita continuidad para aprender. Un negocio que publica anuncios 8 semanas en verano y desaparece durante nueve meses pierde todo el aprendizaje algorítmico cada temporada. La economía raramente se recupera sin esa continuidad. Una presencia mínima siempre activa desde febrero lo resuelve; una ráfaga solo en verano, no.</p>
          <p><strong>Negocios sin capacidad de producción de vídeo.</strong> TikTok es vídeo en primer lugar. Los anuncios con imágenes estáticas rinden significativamente peor. Si no puedes producir 2&ndash;4 nuevas piezas de vídeo al mes, el canal no funcionará independientemente del presupuesto. Consulta nuestro post hermano sobre <a href="/es/blog/meta-ads-agency-vs-in-house/">Meta Ads: agencia vs. equipo interno</a> para una discusión relacionada sobre adaptar los recursos creativos a los requisitos del canal.</p>
          <p>Si gestionas un restaurante, hotel, empresa de charter, beach club o proveedor de experiencias en Mallorca con un producto visual y una presencia operativa genuina durante todo el año &mdash; los TikTok Ads merecen una consideración seria. La plataforma está infravalorada para el turismo respecto a Meta, y esa brecha se cerrará.</p>

          <h2 id="boat-escape-mallorca">Un caso de charter: Boat Escape Mallorca</h2>
          <p>Boat Escape Mallorca es una empresa de charter con sede en Palma que opera una flota de 12 embarcaciones &mdash; excursiones de día, salidas al atardecer y alquiler privado. En febrero de 2026 no tenían presencia en TikTok &mdash; ni orgánica ni de pago &mdash; y ninguna experiencia previa con la plataforma.</p>
          <p>Construimos una estrategia organic-first: tres vídeos a la semana mostrando salidas reales, pasajeros reales y costa real. Sin imágenes de stock, sin drones sobre barcos vacíos. El briefing era sencillo: si alguien ve 20 segundos de esto, debería estar pensando en reservar.</p>
          <p>Tras cinco semanas de publicación orgánica, identificamos tres vídeos con una tasa de watch rate media superior al 35%. Publicamos Spark Ads solo sobre esos tres vídeos. Presupuesto: &euro;1.200/mes. La campaña se extendió de febrero a octubre &mdash; nueve meses de la temporada de charter en Mallorca.</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Métrica</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Resultado</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Reservas de charter / mes', result: '0 → 28' },
                  { metric: 'Coste por reserva (CPB)', result: '€38' },
                  { metric: 'Valor medio de reserva', result: '€620' },
                  { metric: 'Seguidores en TikTok (orgánico)', result: '0 → 4.100' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Un CPB de &euro;38 contra un valor medio de reserva de &euro;620 es un retorno de 16&times; a nivel de reserva &mdash; antes de reservas repetidas o referencias. La clave no fue el formato de anuncio ni el presupuesto. Fueron las cinco semanas de contenido orgánico que nos dijeron qué creatividad merecía respaldo. Sin esa señal, los Spark Ads sobre los vídeos equivocados habrían dado poco.</p>

          <h2 id="how-to-start">Cómo empezar</h2>
          <p>Cuatro pasos, en este orden. La secuencia importa &mdash; saltarse el paso uno da los resultados del paso cuatro:</p>
          <ol>
            <li><strong>Construye contenido orgánico durante cuatro semanas.</strong> Publica tres vídeos a la semana. Sin presupuesto de pago todavía. Deja que el algoritmo te diga qué genera watch time y completions, no qué acumula más likes.</li>
            <li><strong>Identifica tus tres mejores orgánicos.</strong> Abre TikTok Business Suite y filtra por watch time medio y tasa de completion. No por likes, no por seguidores ganados &mdash; watch time y completion son las señales que predicen el rendimiento en pagado.</li>
            <li><strong>Publica Spark Ads sobre esos tres vídeos.</strong> Empieza con un presupuesto de &euro;50/día repartido entre los tres. Deja correr tres semanas antes de hacer ningún cambio creativo o de targeting &mdash; la fase de aprendizaje necesita tiempo y volumen para estabilizarse.</li>
            <li><strong>Optimiza hacia reservas, no hacia tráfico.</strong> Instala el TikTok Pixel, configura el evento de reserva o consulta y dale al algoritmo una conversión sobre la que optimizar. Si tu flujo de reserva aún no admite eventos de pixel, optimiza hacia vistas de landing page como proxy mientras arreglas el setup técnico.</li>
          </ol>
          <p>Nuestro <a href="/es/services/paid-social/">servicio de paid social</a> cubre TikTok, Meta y LinkedIn en un único retainer. Nuestro <a href="/es/industries/hospitality/">playbook de hostelería</a> cubre el mix de canales completo para hoteles, restaurantes y negocios de experiencias en Mallorca. Si la producción creativa es el cuello de botella, nuestro <a href="/es/services/creative/">servicio de producción creativa</a> incluye búsqueda de creadores y briefing específico para contenido de hostelería en Mallorca.</p>
          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=tiktok-ads-mallorca-tourism">cuéntanos brevemente tu situación</a> &mdash; te respondemos en menos de un día hábil. Primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'ki-sichtbarkeit-ai-visibility': {
      title: 'Visibilidad en IA: cómo los motores de IA citan tu marca',
      deck: 'La mayoría de marcas no saben qué dice ChatGPT sobre ellas — ni por qué. La guía basada en datos sobre visibilidad en IA: cómo funcionan las citas, qué palancas mueven la aguja y qué dicen nuestros propios datos sobre 10 motores.',
      toc: [
        'Por qué la visibilidad en IA no es SEO',
        'Cómo los motores de IA deciden a quién citar',
        'La visibilidad de pmax en 10 motores',
        'Las siete palancas que mueven la aguja',
        'Qué comprueba una auditoría GEO técnica',
        'Cómo rastrear tu propia visibilidad en IA',
      ],
      faqs: [
        {
          q: '¿Qué es la visibilidad en búsqueda con IA y cómo se mide?',
          a: 'La visibilidad en búsqueda con IA es el porcentaje de respuestas generadas por IA &mdash; para un conjunto definido de consultas &mdash; en las que tu marca es citada o recomendada. Se mide ejecutando cada prompt rastreado varias veces en los motores objetivo &mdash; ChatGPT, Perplexity, Claude, Gemini y otros &mdash;, registrando qué marcas aparecen y calculando una tasa de citación con margen de error. De quince a veinte ejecuciones por prompt es el mínimo para una lectura estadísticamente significativa.',
        },
        {
          q: '¿Cómo consigo que ChatGPT mencione mi negocio?',
          a: 'Las palancas respaldadas por evidencia son: contenido concreto y citable con hechos verificables y estadísticas citadas; contenido de preguntas frecuentes que se ajuste a cómo la gente consulta los motores de IA; acceso de crawlers de IA (auditar reglas WAF para OAI-SearchBot y PerplexityBot); datos de entidad consistentes en todos los canales; y cobertura de terceros en fuentes que los motores de IA ya consideran autoritativas. El lenguaje de marca genérico no tiene ningún efecto medible en las tasas de citación. El estudio GEO de KDD 2024 encontró que las estadísticas citadas mejoraron las tasas de citación en un 25,9 % y las citas directas en un 27,8 %.',
        },
        {
          q: '¿Qué es una auditoría GEO y por qué importa?',
          a: 'Una auditoría GEO es un diagnóstico estructurado de cuán preparada está tu web para ser rastreada y citada por motores de búsqueda con IA. Cubre cinco categorías ponderadas por la solidez de la evidencia: acceso de crawlers de IA (30/100), accesibilidad del contenido (30/100), datos estructurados (20/100), higiene técnica de SEO (15/100) y llms.txt (5/100). Te indica dónde es más débil tu preparación para las citas y qué corregir primero.',
        },
        {
          q: '¿En qué se diferencia la visibilidad en IA del SEO tradicional?',
          a: 'El SEO optimiza para una posición en una lista de enlaces. La visibilidad en IA determina si tu marca aparece en una respuesta sintetizada &mdash; a menudo una lista corta de marcas recomendadas o una única opción nombrada. No hay lista de resultados que el usuario pueda desplazar; o estás en la respuesta o no estás. Una marca con SEO sólido puede estar completamente ausente de las respuestas de IA si le falta el contenido concreto y citable, y la corroboración de terceros, que los motores de IA usan para decidir a quién citar.',
        },
        {
          q: '¿En qué motores de IA debería centrarme para la visibilidad de mi marca?',
          a: 'Rastrea todos los motores principales &mdash; el comportamiento de citación difiere significativamente entre ellos. Nuestros propios datos muestran un 51,4 % de tasa de citación en GPT-4o Search pero solo un 11,4 % en Claude &mdash; misma marca, mismos prompts, resultados muy distintos. Si solo rastreas un motor, estás midiendo una fracción de un mercado cada vez más fragmentado.',
        },
      ],
      prose: (
        <>
          <p>La mayoría de marcas que auditamos no saben qué dice ChatGPT sobre ellas. Algunas nunca lo han consultado. Otras lo hicieron una vez, obtuvieron una respuesta vaga y pasaron página. Casi ninguna lo rastrea de forma sistemática &mdash; en múltiples motores, en distintos tipos de consulta, a lo largo del tiempo.</p>
          <p>Esa brecha importa. La búsqueda con IA &mdash; lo que en Europa se conoce también como KI-Sichtbarkeit, literalmente &laquo;visibilidad en IA&raquo; en alemán &mdash; no es un canal marginal. Perplexity gestiona más de 100 millones de consultas semanales. Google AI Mode es ya la interfaz principal para búsquedas comerciales en gran parte de Europa. ChatGPT es el punto de partida para investigar productos y servicios entre los menores de 45 años en varias categorías. Si eres invisible en estas respuestas, estás perdiendo compradores antes de que lleguen a tu web.</p>
          <p>Este artículo explica cómo los motores de IA deciden a quién citar, qué dice la evidencia sobre las palancas que mueven las tasas de citación, y cómo es nuestra propia visibilidad en los 10 motores que rastreamos. <a href="/es/about/">Claire Enders</a>, que lidera la visibilidad en IA en pmax y trabaja en el producto de seguimiento <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a>, escribió este artículo a partir de datos en tiempo real.</p>

          <h2 id="ai-visibility-vs-seo">Por qué la visibilidad en IA no es SEO</h2>
          <p>El reflejo es tratar la visibilidad en búsqueda con IA como SEO en un nuevo formato. Los dos comparten ciertos elementos &mdash; rastreabilidad, datos estructurados, calidad del contenido &mdash; pero el mecanismo es suficientemente distinto como para que intervenciones idénticas produzcan resultados muy diferentes.</p>
          <p>Google Search rankea páginas. Evalúa señales y devuelve una lista ordenada de enlaces. Tu trabajo en SEO es rankear por encima de los competidores en esa lista. El usuario elige de ella.</p>
          <p>Los motores de IA sintetizan respuestas. Extraen de fuentes que consideran creíbles y corroboradas, construyen una respuesta con sus propias palabras y emiten una recomendación &mdash; a menudo una lista corta, a veces una sola marca nombrada. No hay lista de resultados. O estás en la respuesta o no estás. Si no estás, el usuario nunca ve un enlace a ti.</p>
          <p>Una marca con alta autoridad de dominio y años de inversión en SEO puede estar completamente ausente de las respuestas de IA en su propia categoría. Lo vemos con regularidad. Un competidor más pequeño con contenido claro, específico y consistentemente corroborado aparece en cada respuesta. La diferencia no es el rendimiento en SEO. Es la claridad de entidad y la preparación para las citas.</p>
          <p>El SEO sigue siendo relevante &mdash; construye la base técnica que los crawlers de IA necesitan. Pero es necesario, no suficiente. Para profundizar en qué implica optimizar para la búsqueda generativa, consulta nuestra <a href="/es/blog/what-is-generative-engine-optimisation/">guía de optimización para motores generativos</a>.</p>

          <h2 id="how-ai-decides">Cómo los motores de IA deciden a quién citar</h2>
          <p>La investigación más útil al respecto es Aggarwal et al. (KDD 2024), que midió qué características del contenido mejoran de verdad las tasas de citación en IA. El paper probó nueve estrategias de optimización frente a un control. Dos hallazgos destacan.</p>
          <p>Las citas directas en el contenido mejoraron las tasas de citación en un 27,8 %. Las estadísticas citadas &mdash; cifras concretas y verificables en el cuerpo del texto &mdash; las mejoraron en un 25,9 %. Las citas externas de autoridad: +24,9 %. El lenguaje de marca genérico no produjo ningún efecto medible.</p>
          <p>El patrón es claro. Los motores de IA prefieren contenido que funciona como evidencia. No textos de marketing &mdash; afirmaciones referenciadas, cifras concretas, hechos verificables. &laquo;pmax gestiona más de 2 millones de euros de inversión anual en medios de pago en Google Ads y Meta&raquo; es citable. &laquo;Ofrecemos resultados excepcionales para marcas ambiciosas&raquo;, no.</p>
          <p>Tres factores estructurales acompañan a la calidad del contenido. Primero, los crawlers de IA necesitan poder llegar a tu sitio. Aproximadamente el 13 % de las solicitudes de crawlers de IA son bloqueadas por reglas de web application firewall (WAF) escritas para bloquear tráfico scraper, sin distinguir entre bots maliciosos y bots legítimos de recuperación de IA como OAI-SearchBot o PerplexityBot. Si tu WAF los bloquea, tu contenido es invisible independientemente de su calidad. Segundo, consistencia de entidad: nombre de marca, ubicación, año de fundación y servicios idénticos en tu web, Google Business Profile, LinkedIn y directorios del sector. La información contradictoria introduce riesgo de alucinaciones. Tercero, cobertura de terceros en fuentes que los motores de IA ya consideran autoritativas &mdash; publicaciones especializadas, plataformas de reseñas consolidadas, casos de estudio publicados conjuntamente.</p>

          <h2 id="pmax-visibility-data">La visibilidad de pmax en 10 motores</h2>
          <p>Rastreamos nuestra propia visibilidad en IA con <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a> &mdash; 35 prompts en 10 motores de IA, en ejecución continua. En los 30 días hasta el 7 de septiembre de 2026, pmax fue citado en 1.107 de 3.198 ejecuciones totales: una tasa de citación global del 34,6 %.</p>
          <p>Este es el desglose por motor, junto con rex4media &mdash; nuestro competidor más cercano rastreado. Lideramos el recuento total de ejecuciones citadas 2,4:1 (1.107 frente a sus 470 ejecuciones citadas). Donde la barra de rex4media se vuelve ámbar, nos superan.</p>

          <div style={{ margin: '32px 0', overflowX: 'auto' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', marginBottom: 12, display: 'flex', gap: 20 }}>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#3cffd0', marginRight: 6, verticalAlign: 'middle' }}></span>pmax</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#6b6b8b', marginRight: 6, verticalAlign: 'middle' }}></span>rex4media</span>
            </div>
            <svg viewBox="0 0 520 300" style={{ width: '100%', maxWidth: 520, display: 'block' }} aria-label="Visibilidad por motor de IA: pmax vs rex4media">
              {[
                ['GPT-4o Search', 51.4, 24.3, false],
                ['DeepSeek', 45.7, 31.4, false],
                ['Perplexity', 42.9, 28.6, false],
                ['Meta AI', 37.1, 17.1, false],
                ['Grok-3', 31.4, 22.9, false],
                ['Gemini Flash', 25.7, 8.6, false],
                ['Google AI Mode', 17.1, 34.3, true],
                ['AI Overview', 14.3, 0, false],
                ['Claude', 11.4, 22.9, true],
                ['Bing Copilot', 2.9, 0, false],
              ].map(([engine, pmax, rex, rexWins], i) => {
                const y = (i as number) * 29 + 10
                const barW = 300
                const scale = barW / 55
                const pmaxW = Math.round((pmax as number) * scale)
                const rexW = Math.round((rex as number) * scale)
                const rexColor = rexWins ? '#f5a14a' : '#6b6b8b'
                return (
                  <g key={engine as string}>
                    <text x={0} y={y + 8} fontSize={10} fill="#6b6b6b" fontFamily="var(--font-mono)">{engine as string}</text>
                    <rect x={120} y={y} width={pmaxW} height={11} fill="#3cffd0" rx={2} />
                    <rect x={120} y={y + 13} width={rexW} height={11} fill={rexColor} rx={2} />
                    <text x={122 + pmaxW} y={y + 9} fontSize={9} fill="#3cffd0" fontFamily="var(--font-mono)">{(pmax as number).toFixed(1)}%</text>
                    {(rex as number) > 0 && <text x={122 + rexW} y={y + 22} fontSize={9} fill={rexColor} fontFamily="var(--font-mono)">{(rex as number).toFixed(1)}%</text>}
                  </g>
                )
              })}
            </svg>
            <p style={{ fontSize: 11, color: '#6b6b6b', fontFamily: 'var(--font-mono)', marginTop: 8 }}>Fuente: CrunchJunkie AI Visibility tracking &middot; 35 prompts &middot; 7 sep. 2026 &middot; <a href="https://crunchjunkie.io/" style={{ color: '#6b6b6b' }} target="_blank" rel="noopener">crunchjunkie.io</a></p>
          </div>

          <p>Nuestro motor más fuerte es GPT-4o Search con un 51,4 %. Eso refleja una presencia consistente en las fuentes de las que extrae la capa de recuperación de ChatGPT: nuestro blog, listados en directorios de terceros y canales sociales propios.</p>
          <p>Google AI Mode (17,1 %) y Claude (11,4 %) son nuestras posiciones más débiles. Rex4media nos supera en ambos &mdash; 34,3 % y 22,9 % respectivamente. Los pools de fuentes que ponderan estos motores divergen de los que nos favorecen en GPT-4o. Ahí es donde estamos concentrando el trabajo de mejora ahora mismo.</p>
          <p>La ventaja global de 2,4:1 no debería generar una falsa tranquilidad. La combinación de motores importa tanto como la tasa de citación agregada. Si Google AI Mode se convierte en la superficie de búsqueda comercial dominante en Europa &mdash; y la trayectoria apunta en esa dirección &mdash; nuestro rendimiento inferior ahí es el número más importante.</p>

          <h2 id="seven-levers">Las siete palancas que mueven la aguja</h2>
          <p>Basándonos en la investigación GEO y en lo que hemos observado en nuestros propios datos de seguimiento, estas son las intervenciones que producen una mejora medible en la tasa de citación.</p>
          <p><strong>1. Contenido concreto y citable.</strong> Sustituye las afirmaciones genéricas de marca por hechos exactos y verificables. Tu página de &laquo;sobre nosotros&raquo; y las descripciones de servicios deberían parecerse más a una entrada de Wikipedia que a un folleto. &laquo;pmax es una agencia de marketing de rendimiento en Calvi&agrave;, Mallorca, fundada en 2023&raquo; es citable. &laquo;Ofrecemos resultados excepcionales para marcas ambiciosas&raquo;, no.</p>
          <p><strong>2. Estadísticas citadas.</strong> Respalda cada afirmación significativa con un número. No &laquo;la mayoría de anunciantes&raquo; &mdash; &laquo;el 13 % de las solicitudes de crawlers de IA son bloqueadas por reglas WAF por defecto.&raquo; Las estadísticas citadas mejoran las tasas de citación en un 25,9 % según la investigación KDD 2024. Utilízalas en todas tus páginas de mayor tráfico.</p>
          <p><strong>3. Contenido de preguntas frecuentes.</strong> Los motores de IA sintetizan con frecuencia contenido de preguntas y respuestas porque encaja directamente con cómo la gente les hace consultas. Cada página de servicio debería tener una sección de preguntas frecuentes estructurada que cubra las preguntas reales de tus compradores. Acompáñala con el schema FAQPage.</p>
          <p><strong>4. Acceso de crawlers de IA.</strong> Audita robots.txt y &mdash; más importante aún &mdash; la configuración de tu WAF. OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User y Google-Extended no deben estar bloqueados. Un cliente que auditamos tenía los cinco bloqueados inadvertidamente por una regla de gestión de bots de Cloudflare. Los desbloqueamos; la visibilidad de citaciones mejoró en 30 días.</p>
          <p><strong>5. Consistencia de entidad.</strong> El nombre de marca, el año de fundación, el equipo, la ubicación y los servicios deben ser idénticos en todos los canales. La información contradictoria entre plataformas &mdash; distintos años de fundación, distintas descripciones de servicios &mdash; introduce riesgo de alucinaciones y reduce la confianza de los motores de IA en tus datos de entidad.</p>
          <p><strong>6. Cobertura de terceros.</strong> Una sola mención en una publicación del sector de referencia hace más por las tasas de citación que diez posts publicados por cuenta propia. Los motores de IA ponderan las fuentes en las que ya confían. Las relaciones públicas digitales, las apariciones en podcasts y los casos de estudio de clientes publicados conjuntamente construyen la corroboración de terceros que sustenta tasas de citación duraderas.</p>
          <p><strong>7. Canales propios fuera del sitio.</strong> YouTube, LinkedIn, Substack &mdash; el contenido de tus canales propios fuera de tu dominio principal es rastreado y citado de forma independiente. Los datos de citaciones off-site de CrunchJunkie muestran de qué canales extrae cada motor según el cluster temático, y dónde tienes huecos. Eso se traduce directamente en decisiones de inversión en contenido.</p>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">Acumulativo, no inmediato</span>
            <p>Ninguna de estas palancas produce resultados inmediatos. Se acumulan a lo largo de meses. Nuestra propia trayectoria &mdash; desde cero seguimiento hasta una puntuación de auditoría GEO de 97/100 y 1.107 ejecuciones citadas en 30 días &mdash; requirió aproximadamente nueve meses de trabajo consistente en las siete dimensiones.</p>
          </div>

          <h2 id="geo-audit">Qué comprueba una auditoría GEO técnica</h2>
          <p>Una auditoría GEO es el diagnóstico estructurado para los factores de acceso y contenido mencionados. La que ejecutamos a través de nuestro <a href="/es/services/ai-visibility/">servicio de visibilidad en IA</a> cubre cinco categorías, cada una ponderada por el volumen de evidencia que respalda su impacto en las tasas de citación.</p>
          <p><strong>Acceso de crawlers de IA (30/100).</strong> ¿Pueden los bots de recuperación llegar a tus páginas clave? Revisión de robots.txt, auditoría de WAF y reglas de gestión de bots, y verificación de rastreo en vivo con los user-agents de OAI-SearchBot, PerplexityBot y Claude-SearchBot. La tasa de bloqueo del 13 % es real y suele ser la corrección de mayor impacto.</p>
          <p><strong>Accesibilidad del contenido (30/100).</strong> ¿Está el contenido crítico renderizado en servidor? El contenido dependiente de JavaScript suele ser invisible para los crawlers de IA que no ejecutan JS. Si las descripciones de tus servicios se cargan mediante un componente React que requiere renderizado en el navegador, puede que no estén en el DOM rastreable.</p>
          <p><strong>Datos estructurados (20/100).</strong> Calidad y cobertura de JSON-LD: Organisation o LocalBusiness, Service, FAQPage, Person para miembros del equipo con nombre. El schema ayuda a los motores de IA a resolver tu marca como una entidad definida con atributos consistentes.</p>
          <p><strong>Higiene técnica de SEO (15/100).</strong> Etiquetas canonical, actualidad del sitemap, longitudes de título y descripción. Trabajo de base que evita que problemas de rastreo socaven un contenido que por lo demás es sólido.</p>
          <p><strong>llms.txt (5/100).</strong> Ponderado deliberadamente en 5 de 100. Google confirmó en agosto de 2026 que Google Search ignora llms.txt. Aproximadamente el 97 % de los archivos llms.txt publicados reciben cero solicitudes de crawlers de IA. Vale la pena tenerlo; no es una prioridad. Nuestra puntuación de auditoría GEO de pmax.online es 97/100 &mdash; la banda &laquo;AI-ready&raquo; de CrunchJunkie.</p>

          <h2 id="how-to-track">Cómo rastrear tu propia visibilidad en IA</h2>
          <p>El seguimiento manual &mdash; ejecutar prompts tú mismo en ChatGPT, Perplexity, Claude y Gemini &mdash; es donde empieza cualquier programa de visibilidad en IA. La limitación es la varianza. Las respuestas de IA son no deterministas: ejecuta el mismo prompt dos veces y puedes obtener marcas distintas, un enfoque diferente, listas de citación distintas. Una sola consulta es un dato, no una tendencia.</p>
          <p>Para rastrear la visibilidad en IA con significado estadístico necesitas tres cosas.</p>
          <p><strong>Múltiples ejecuciones por prompt.</strong> Un mínimo de quince a veinte para producir una tasa de citación con un margen de error fiable. La diferencia entre &laquo;34,5 % &plusmn; 3,3 % basado en 2.591 ejecuciones&raquo; y &laquo;34,5 %&raquo; es la diferencia entre una medición y un número. El primero te dice si una caída de cuatro puntos es una señal real o ruido. El segundo no.</p>
          <p><strong>Cobertura en múltiples motores.</strong> Cada motor tiene un comportamiento de citación distinto. GPT-4o y Perplexity citan agresivamente a partir de contenido web rastreado. Google AI Mode se nutre en gran medida del índice de Google y del Knowledge Graph. Claude pondera las fuentes autoritativas de forma diferente. Rastrear solo ChatGPT te da una imagen parcial de un mercado fragmentado.</p>
          <p><strong>Datos de tendencia a lo largo del tiempo.</strong> Una auditoría puntual te dice dónde estás hoy. El seguimiento sistemático durante semanas y meses te dice si tus intervenciones están funcionando de verdad &mdash; y si un competidor está ganando terreno en los motores donde eres débil.</p>
          <p>Usamos <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a> para este trabajo: los 35 prompts, los 10 motores, seguimiento continuo con informes de margen de error y benchmarking competitivo frente a rex4media y otros. Nuestro <a href="/es/services/ai-visibility/">servicio de visibilidad en IA</a> incluye configuración del seguimiento, una auditoría GEO completa y una cadencia de informes mensuales. Para saber qué buscar en una herramienta de seguimiento de visibilidad en IA antes de pagar por una, consulta nuestra guía para compradores de herramientas de seguimiento de visibilidad en IA.</p>

          <p>¿Quieres saber cómo aparece tu marca en la búsqueda con IA? <a href="/es/contact/?topic=ki-sichtbarkeit-ai-visibility">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
'meta-ads-agency-vs-in-house': {
      title: '¿Agencia de Meta Ads o in-house? Una comparación honesta.',
      deck: 'Retainer de agencia, contratación interna o freelancer — costes reales, benchmarks de ROAS y cuándo cada opción es la correcta.',
      toc: [
        'La pregunta agencia frente a in-house',
        'Lo que cuesta de verdad',
        'Cuándo gana el in-house',
        'Cuándo gana la agencia',
        'Un cambio real: Finca Es Pinar',
        'Qué preguntar antes de decidir',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta una agencia de Meta Ads en España o el Reino Unido?',
          a: 'Una agencia de Meta Ads en España cobra habitualmente entre 1.800 y 4.500 €/mes en retainer, cubriendo estrategia, gestión de campañas, dirección creativa e informes. Las agencias del Reino Unido trabajan en un rango similar en libras: 1.500–4.500 £/mes. Los modelos de porcentaje sobre inversión siguen existiendo, pero generan incentivos perversos: la agencia gana más cuando gastas más, independientemente de los resultados.',
        },
        {
          q: '¿Qué ROAS puedo esperar de Meta Ads para un negocio de hostelería?',
          a: 'Las campañas de hostelería bien estructuradas en Meta suelen conseguir un ROAS de entre 2,5× y 5×. El informe de benchmarks de Facebook Ads 2024 de WordStream sitúa el ROAS medio en todos los sectores en torno a 2,87×. La hostelería tiende a superar esa cifra cuando el creativo es sólido y las páginas de destino están optimizadas para conversión.',
        },
        {
          q: '¿Puedo gestionar Meta Ads yo mismo sin una agencia?',
          a: 'Sí — y para algunos negocios tiene sentido. Si la inversión mensual en publicidad está por debajo de 1.500 €, la economía de un retainer de agencia raramente sale a cuenta para ninguna de las partes. Ads Manager es accesible y Meta Blueprint ofrece formación de certificación gratuita. El límite honesto es el tiempo: gestionar bien una cuenta de Meta lleva entre 8 y 12 horas semanales — probando creatividades, controlando la frecuencia, ajustando audiencias y revisando la atribución.',
        },
        {
          q: '¿Cuánto tarda Meta Ads en dar resultados?',
          a: 'La mayoría de cuentas generan datos significativos en 2 a 4 semanas — suficiente para evaluar si el targeting y el creativo funcionan. Una imagen completa del ROAS, el coste por adquisición y la saturación de audiencias suele llevar de 6 a 12 semanas, especialmente en sectores con ciclos de decisión más largos como la hostelería o los servicios profesionales de alto valor. El algoritmo de Meta necesita aproximadamente 50 conversiones por grupo de anuncios por semana para salir de la fase de aprendizaje; por debajo de ese umbral, los resultados siguen siendo ruidosos.',
        },
        {
          q: '¿Cuál es el presupuesto mínimo para que valga la pena gestionar Meta Ads?',
          a: 'Por debajo de 500 €/mes en inversión publicitaria, el volumen de datos es demasiado bajo para ejecutar tests significativos. La mayoría de agencias — incluida la nuestra — fija un mínimo de 1.000 a 1.500 €/mes en inversión en medios antes de asumir una cuenta gestionada. Por debajo de ese nivel, las campañas autogestionadas o una sesión de consultoría puntual suelen ofrecer mejor valor que un retainer continuado.',
        },
      ],
      prose: (
        <>
          <p>No existe una respuesta universalmente correcta. Es lo más honesto que podemos decir de entrada. Las agencias ganan en algunas situaciones. Los equipos in-house, en otras. Y los freelancers son la opción correcta de verdad para ciertos alcances de trabajo.</p>
          <p>Lo que sí podemos darte: los números reales, los trade-offs reales y un caso de estudio de un hotel en Mallorca que cambió del in-house a pmax &mdash; para que tengas algo concreto con lo que comparar, no la opinión de una agencia disfrazada de framework.</p>

          <h2 id="in-house-vs-agency">La pregunta agencia frente a in-house</h2>
          <p>La mayoría de negocios con los que hablamos ya han tomado una decisión provisional antes de contactarnos. O están frustrados con una agencia o lo están con su propio equipo. Ambas pueden ser lecturas válidas de la situación &mdash; y ambas pueden ser un diagnóstico erróneo.</p>
          <p>El modelo de agencia agrupa experiencia, herramientas y continuidad en un retainer mensual. Pagas por un equipo que gestiona decenas de cuentas en distintos sectores, ejecuta tests a una escala que tu cuenta individual no puede sostener y detecta patrones antes que cualquier marca por su cuenta. El trade-off es la atención: un gestor de agencia competente de mercado medio suele llevar entre 15&ndash;20 clientes. Tu cuenta recibe una fracción de la semana de una persona.</p>
          <p>El modelo in-house te da atención plena, conocimiento profundo de la marca y alineación interna estrecha. El trade-off es la curva de aprendizaje, la dificultad de contratación y el coste total. Un especialista en Meta Ads con experiencia cobra entre 35.000 y 55.000 € brutos al año. Añade la Seguridad Social a cargo de la empresa, herramientas y formación &mdash; y estás en 45.000&ndash;75.000 € antes de que nadie haya abierto Ads Manager.</p>
          <p>El modelo freelance se sitúa entre ambos: menor coste continuado, experiencia específica, pero habitualmente menos continuidad y un alcance más limitado que una relación de agencia completa.</p>

          <h2 id="real-costs">Lo que cuesta de verdad</h2>
          <p>Según el informe de benchmarks de Facebook Ads 2024 de WordStream, el CPM medio en Meta en todos los sectores fue de 9,40 €, con una tasa de clics media del 0,9 % y un CPC de 1,12 €. Estos son costes de publicidad. Lo que pagas por encima en concepto de gestión varía mucho según el modelo.</p>

          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Opción</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Coste anual de gestión</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Tiempo de inicio</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Mejor para</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { option: 'Agencia', cost: '18.000–54.000 €/año', time: '2–4 semanas', suits: 'Inversión 1.500–25.000 €/mes' },
                  { option: 'Contratación interna', cost: '45.000–75.000 €/año all-in', time: '3–6 meses', suits: '>50.000 €/mes de inversión' },
                  { option: 'Freelancer', cost: '8.400–24.000 €/año', time: '1–2 semanas', suits: 'Sprints cortos, canal único' },
                  { option: 'Autogestión', cost: '0 + herramientas ~200 €/mes', time: 'Inmediato', suits: '<1.500 €/mes de inversión' },
                ].map(row => (
                  <tr key={row.option} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.option}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cost}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.time}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontSize: 12, color: '#949494' }}>{row.suits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>Estos son solo costes de gestión &mdash; la inversión publicitaria va aparte. La cifra de in-house incluye salario, costes de empresa y presupuesto para herramientas. Las tarifas freelance corresponden a un especialista de nivel medio; los profesionales senior cobran considerablemente más.</p>
          <p>&laquo;La mayoría de negocios descubre el coste real de una contratación interna solo después de doce meses&raquo;, dice Philipp Enders, fundador de pmax. &laquo;El proceso de selección, el onboarding, la curva de aprendizaje y luego la constatación de que una persona no puede cubrir simultáneamente el creativo, la estrategia, los analytics y la gestión de plataforma &mdash; ahí es cuando cambia la economía.&raquo;</p>

          <h2 id="when-in-house-wins">Cuándo gana el in-house</h2>
          <p>No tomes esto de una agencia sin cuestionarlo. El in-house es la opción correcta de verdad en situaciones concretas.</p>
          <p><strong>Inviertes más de 50.000 €/mes solo en Meta.</strong> A ese volumen, la atención parcial de la agencia se convierte en el cuello de botella. Un equipo in-house dedicado itera más rápido, hace briefings creativos en ciclos más cortos y retiene más contexto de cuenta que cualquier gestor que divide su semana entre 15 clientes.</p>
          <p><strong>Los datos de tu producto son muy propietarios.</strong> Si tus mejores ángulos creativos dependen de conversaciones reales con clientes, datos de compra o investigación interna que no puedes o no quieres compartir externamente, el in-house gana por defecto. Una agencia solo puede trabajar con lo que le das.</p>
          <p><strong>Estás en un vertical DTC o de moda con ciclos rápidos.</strong> Las marcas que lanzan tres colecciones por temporada y producen contenido nuevo semanalmente necesitan operaciones creativas al mismo ritmo. Esa integración es genuinamente más difícil de sostener en una relación de agencia.</p>
          <p>Una salvedad honesta: construir un equipo in-house competente lleva de 6&ndash;12 meses desde la decisión de contratar. Hasta entonces, estás aprendiendo con presupuesto real. Muchos negocios que lo intentan vuelven a una agencia durante los primeros doce meses de todas formas &mdash; un camino caro hacia el mismo destino.</p>

          <h2 id="when-agency-wins">Cuándo gana la agencia</h2>
          <p>Para la mayoría de negocios que invierten entre 1.500 y 25.000 €/mes en Meta, una agencia ofrece mejores resultados que las alternativas. La aritmética es directa: la experiencia disponible en un retainer &mdash; estructura de cuenta, estrategia creativa, arquitectura de audiencias, configuración de atribución &mdash; cuesta más contratar individualmente que el propio retainer.</p>
          <p>Las agencias también aportan reconocimiento de patrones entre cuentas. Gestionamos Meta junto con Google Ads, TikTok, LinkedIn y Pinterest para clientes de distintos sectores. Cuando algo cambia en el algoritmo o la dinámica de subastas de Meta, lo vemos en el portfolio antes que cualquier marca individual.</p>
          <p>Si gestionas varios canales de pago, el beneficio de coordinación se multiplica. Un <a href="/es/services/paid-social/">especialista en social de pago</a> que también conoce tu cuenta de Google Ads puede secuenciar mensajes entre canales y evitar canibalizar tu propio tráfico de búsqueda de pago &mdash; algo que los especialistas in-house paralelos rara vez consiguen en la práctica.</p>
          <p>Consulta nuestro <a href="/es/cases/">archivo de casos</a> para resultados concretos &mdash; cifras de ROAS, mejoras en el coste por lead y los cambios estructurales que los impulsaron.</p>

          <h2 id="finca-es-pinar">Un cambio real: Finca Es Pinar</h2>
          <p>Finca Es Pinar es un hotel rural boutique en Calvi&agrave;, Mallorca. Once habitaciones, una base sólida de clientes habituales y picos estacionales en mayo&ndash;junio y septiembre&ndash;octubre. Cuando llegaron a nosotros en el primer trimestre de 2026, llevaban 18 meses gestionando Meta Ads internamente &mdash; a cargo de una coordinadora de marketing a media jornada que también llevaba sus redes sociales y el newsletter.</p>
          <p>Las campañas estaban funcionando. Los resultados no eran buenos. Un ROAS de 2,1&times; con un presupuesto de 2.400 €/mes suponía aproximadamente 68 € por lead de reserva. Sus mejores meses de reserva directa seguían dependiendo del tráfico de OTAs para cubrir los huecos de ocupación.</p>
          <p>Los problemas eran estructurales, no de falta de esfuerzo. Las audiencias eran amplias y nunca se refrescaban. El creativo se reutilizaba de posts de Instagram en lugar de construirse para intención de conversión. La atribución contabilizaba doble las conversiones asistidas por OTAs a través de un píxel mal configurado. La cuenta no tenía rotación creativa sistemática, ni caps de frecuencia ni lógica de retargeting más allá de una audiencia genérica de &laquo;visitó el sitio web&raquo;.</p>

          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Indicador</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Antes</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Después (12 semanas)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Meta Ads ROAS', before: '2,1×', after: '4,3×' },
                  { metric: 'Coste por lead de reserva', before: '68 €', after: '31 €' },
                  { metric: 'Inversión mensual', before: '2.400 €', after: '2.400 €' },
                  { metric: 'Reservas directas', before: '22 %', after: '38 %' },
                  { metric: 'Variantes creativas activas', before: '3', after: '14' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>El presupuesto no cambió. Lo que cambió: segmentación de audiencias por fuente de lead y geografía, creativo enfocado en conversión construido desde cero para el funnel de reservas, caps de frecuencia por etapa del funnel y una secuencia de retargeting que adaptaba el mensaje a la fase del journey de reserva del huésped. La atribución se corrigió usando la Conversions API de Meta conectada directamente al sistema de gestión de la propiedad.</p>
          <p>&laquo;Asumíamos que los anuncios funcionaban porque los números del dashboard parecían razonables&raquo;, nos dijo el director del hotel. &laquo;Resultó que el dashboard estaba equivocado. Una vez corregida la atribución, pudimos ver qué estaba impulsando de verdad las reservas &mdash; y no era lo que habíamos asumido.&raquo;</p>

          <h2 id="what-to-ask">Qué preguntar antes de decidir</h2>
          <p>Seis preguntas que merece la pena responder con honestidad antes de comprometerte con un modelo:</p>
          <ol>
            <li><strong>¿Cuál es tu inversión mensual en publicidad?</strong> Por debajo de 1.500 € &mdash; autogestión o freelancer. Entre 1.500 y 25.000 € &mdash; la economía de agencia funciona claramente. Por encima de 50.000 € &mdash; el in-house empieza a tener sentido.</li>
            <li><strong>¿Tienes alguien internamente que pueda hacer briefings creativos?</strong> La estrategia la aporta la agencia. El briefing creativo requiere conocimiento de marca que vive dentro del negocio. Sin un briefer interno capaz, la campaña mejor estructurada sigue teniendo anuncios mediocres.</li>
            <li><strong>¿Cómo está configurada tu atribución actual?</strong> Si no puedes responder si tu ROAS se mide en base view-through o click-through, tus cifras actuales pueden ser poco fiables. Corrige la atribución antes de juzgar el rendimiento de cualquier modelo.</li>
            <li><strong>¿Estás en más de un canal de pago?</strong> Meta por sí solo raramente es todo el panorama. Si también gestionas Google Ads &mdash; o estás considerando TikTok (consulta nuestra <a href="/es/blog/tiktok-ads-mallorca-tourism/">guía de TikTok Ads para turismo en Mallorca</a>) &mdash; una agencia multicanal gestiona la secuenciación y la asignación de presupuesto de forma más eficaz que especialistas paralelos trabajando en silos.</li>
            <li><strong>¿Cuánto te costaría una contratación errónea?</strong> Una mala contratación interna cuesta entre 6 y 12 meses de salario más honorarios de selección &mdash; habitualmente entre 40.000 y 70.000 € de riesgo. Inclúyelo honestamente en el cálculo.</li>
            <li><strong>¿Tu negocio es estacional?</strong> Los negocios de hostelería, turismo y eventos necesitan escalar y reducir la inversión rápidamente. Las agencias se adaptan con poca antelación. El headcount no.</li>
          </ol>

          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">En resumen</span>
            <p>Para la mayoría de negocios que invierten entre 1.500 y 25.000 €/mes en Meta, una agencia ofrece mejores resultados que las alternativas &mdash; no porque las agencias sean intrínsecamente superiores, sino porque la experiencia disponible en un retainer cuesta más contratarla individualmente que el propio retainer. La economía solo cambia cuando la inversión publicitaria es suficientemente alta como para justificar un especialista dedicado y las operaciones creativas internas pueden seguir el ritmo.</p>
          </div>

          <p>Nuestro <a href="/es/services/paid-social/">servicio de social de pago</a> cubre Meta, LinkedIn, TikTok y Pinterest &mdash; gestionados conjuntamente o por separado según tu situación. <a href="/es/contact/?topic=meta-ads-agency-vs-in-house">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.
          </p>
        </>
      ),
    },
    'ai-visibility-tracking-tools-2026': {
      toc: [
        'El problema del medidor que ningún proveedor anuncia',
        'Lo que BYOK cambia en la práctica',
        'Por qué los porcentajes de visibilidad mienten sin tamaños de muestra',
        'Una métrica que ninguna otra herramienta rastrea: Follow-up Survival',
        'Auditorías GEO: por qué importa la base de evidencias',
        'Citas off-site propias',
        'Cuándo CrunchJunkie no es la opción correcta',
        'El resumen honesto',
      ],
      faqs: [
        {
          q: '¿Qué es BYOK en el seguimiento de visibilidad en IA?',
          a: 'BYOK significa Bring Your Own Key (trae tu propia clave). En lugar de envolver llamadas a la API en una cuota de prompts y cobrar una tarifa fija con margen, el modelo BYOK te permite conectar tus propias claves de API directamente a los proveedores de modelos (OpenAI, Google, Anthropic, etc.). Tú pagas a los proveedores a precio de coste; la plataforma cobra una suscripción basada en otra variable — en el caso de CrunchJunkie, el número de marcas que rastreas. CrunchJunkie ofrece BYOK junto a Managed AI, donde CrunchJunkie ejecuta los escaneos en sus propias cuentas y los factura como una línea aparte. En ambos casos no hay límite de prompts y el coste de los escaneos aparece por separado.',
        },
        {
          q: '¿Qué es Follow-up Survival en la búsqueda con IA?',
          a: 'Follow-up Survival es una métrica de visibilidad en IA multiturn que mide si una recomendación de marca se mantiene cuando un comprador acota su búsqueda en la misma conversación. El seguimiento estándar registra si una marca apareció en respuesta a un prompt amplio de descubrimiento (turno 1). Follow-up Survival envía una pregunta de seguimiento más concreta y configurada en la misma conversación (turno 2) y mide qué marcas sobreviven al refinamiento. CrunchJunkie es la única herramienta de visibilidad en IA que convierte esta métrica en un producto.',
        },
        {
          q: '¿Cuántos motores de IA rastrea CrunchJunkie?',
          a: 'CrunchJunkie rastrea diez motores de IA: ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek. Los diez están incluidos en todos los planes — sin complementos por motor ni acceso escalonado.',
        },
        {
          q: '¿Qué comprueba una auditoría GEO?',
          a: 'Una auditoría GEO evalúa cuán preparada está una web para ser rastreada y citada por motores de búsqueda con IA. La auditoría de CrunchJunkie cubre cinco categorías: acceso de crawlers (si los bots de IA pueden llegar a tus páginas), accesibilidad del contenido (si el contenido está renderizado en servidor y estructurado para su extracción), datos estructurados (calidad y amplitud del JSON-LD), higiene técnica de SEO (canonical, sitemap, longitudes de título y descripción) y llms.txt (el formato de archivo emergente para la guía de crawlers de IA). A cada comprobación se le asigna una base de evidencias — investigación, documentado, convención o heurística — que determina cuánto pesa en la puntuación compuesta de 0 a 100.',
        },
        {
          q: '¿Qué herramientas de visibilidad en IA son más baratas para rastrear varias marcas?',
          a: 'Con una configuración de 50 prompts por marca, 5 motores y escaneo semanal, CrunchJunkie es la opción más barata que escala con varias marcas. A 5 marcas, el coste anual es de aproximadamente $2.873 (tarifa de plataforma más costes de API BYOK) frente a $3.229 de LLM Pulse, $4.884 de OtterlyAI y $9.636 de Peec AI. LLM Pulse es más barato en una sola marca (~$529/año frente a ~$601 de CrunchJunkie), pero impone límites de prompts y trata varios motores como complementos de pago. Estas cifras son una estimación de agosto de 2026 con los precios de los planes de entonces; los planes de CrunchJunkie han cambiado desde entonces.',
        },
      ],
      prose: (
        <>
          <p>El mercado de herramientas de visibilidad en IA tiene un problema concreto: avanza lo suficientemente rápido como para que la mayoría de los compradores todavía no sepan qué preguntas hacer. Los proveedores lo saben, y algunos lo están aprovechando.</p>
          <p>He pasado los últimos meses probando estas plataformas &mdash; no viendo demos, sino ejecutándolas de verdad en cuentas de clientes, comprobando si los números cuadran y haciendo las preguntas que no salen en las llamadas de ventas. Esto es lo que he encontrado.</p>
          <p>¿Vas a empezar una prueba gratuita? Lee antes <a href="/es/blog/probar-herramienta-visibilidad-ia/">cómo probar una herramienta de visibilidad en IA en 7 o 14 días</a>, para que la prueba responda a tu pregunta.</p>

          <h2 id="metering-problem">El problema del medidor que ningún proveedor anuncia</h2>
          <p>Antes de comparar funcionalidades, entiende cómo te cobra cada herramienta. El modelo de precios determina lo que puedes permitirte rastrear &mdash; y eso determina lo que sabes realmente sobre tu presencia en la búsqueda con IA.</p>
          <p>Tres modelos dominan el mercado.</p>
          <p><strong>Facturación basada en prompts.</strong> Compras un pool de prompts. 50 en el nivel de entrada, quizás 150 en el siguiente, 350 si estás dispuesto a pagar. Cada consulta que quieres monitorizar consume un prompt. ¿Quieres rastrear más preguntas del journey de compra? Más prompts. ¿Quieres actualizar la lista cuando cambia el comportamiento de búsqueda con IA? Estás gastando del mismo pool.</p>
          <p>La consecuencia práctica es que empiezas a racionar tu propio seguimiento. Eliges 50 prompts y esperas que sean los correctos. Te saltas las búsquedas long-tail. No actualizas la lista cuando algo cambia en el mercado. Al final tienes un dashboard ordenado que refleja lo que te podías permitir rastrear &mdash; no lo que está pasando de verdad.</p>
          <p><strong>Facturación basada en motores.</strong> Muchas herramientas incluyen 3&ndash;4 motores de IA en el plan base y cobran por el resto. Claude suele costar extra. Gemini puede estar limitado. Copilot a veces no está disponible en los planes estándar.</p>
          <p>OtterlyAI cobra $29&ndash;$439 adicionales al mes por el seguimiento de Claude, según el plan. Peec AI te da tres de sus seis motores compatibles por plan &mdash; cada motor adicional cuesta $30&ndash;$140 extra al mes por encima. Así que cuando ves un precio base, tienes que hacer los cálculos de los motores antes de aceptarlo.</p>
          <p><strong>Facturación por dominio o marca.</strong> El AI Visibility Toolkit de Semrush cobra $99 por dominio al mes. Transparente y predecible con una marca; brutal cuando lo multiplicas por una lista de clientes de agencia.</p>

          <h2 id="byok">Lo que BYOK cambia en la práctica</h2>
          <p>CrunchJunkie tiene un enfoque distinto para toda la cuestión de los precios. En lugar de envolver las llamadas a la API en una cuota de prompts, divide la factura en dos: una suscripción en función del número de marcas que rastreas, y los escaneos. Los escaneos se pagan de una de dos formas. Con Managed AI, CrunchJunkie los ejecuta en sus propias cuentas y los factura como una línea aparte. Con tus propias claves de API (BYOK), tus consultas van directamente a OpenAI, Google, Anthropic y los demás proveedores, y les pagas a precio de coste.</p>
          <p>El resultado: sin límite de prompts. Los diez motores &mdash; ChatGPT, Gemini, <a href="/es/blog/perplexity-visibility/">Perplexity</a>, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI y DeepSeek &mdash; están incluidos en todos los planes desde el nivel más bajo. Sin complementos por motor.</p>
          <p>Eso cambia la estructura de incentivos de forma concreta. Con un límite de prompts, tienes razones para rastrear menos consultas de las que deberías. Sin él, rastreas lo que realmente es útil.</p>
          <p>Así quedan los costes anuales con una configuración consistente &mdash; 50 prompts por marca, 5 motores, escaneo semanal, facturación anual &mdash; en las herramientas con precios públicos disponibles:</p>

          <div style={{ overflowX: 'auto', margin: '24px 0 8px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>Herramienta</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>Facturación</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>1 marca / año</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>5 marcas / año</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>10 marcas / año</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'CrunchJunkie', href: 'https://crunchjunkie.io/pricing', meter: 'solo marcas', one: '$601', five: '$2,873', ten: '$6,105', highlight: true },
                  { tool: 'LLM Pulse', href: 'https://llmpulse.ai/pricing', meter: 'prompts + proyecto', one: '$529', five: '$3,229', ten: '$7,763', highlight: false },
                  { tool: 'Peec AI', href: 'https://peec.ai/pricing', meter: 'prompts + motor', one: '$1,932', five: '$9,636', ten: '—', highlight: false },
                  { tool: 'Semrush', href: 'https://www.semrush.com/prices/', meter: 'dominio', one: '$1,908 +sus.', five: '$9,540 +sus.', ten: '$19,080 +sus.', highlight: false },
                  { tool: 'OtterlyAI', href: 'https://otterly.ai/pricing', meter: 'prompts + motor', one: '$2,508', five: '$4,884', ten: '$7,260', highlight: false },
                  { tool: 'Scrunch *', href: 'https://scrunch.com', meter: 'espacio de marca', one: '~$3,000', five: '—', ten: '—', highlight: false },
                  { tool: 'Evertune', href: 'https://www.evertune.ai', meter: 'tarifa plana (vol.)', one: '$9,600', five: '$9,600', ten: '$9,600', highlight: false },
                  { tool: 'Ahrefs †', href: 'https://ahrefs.com/pricing', meter: 'base + complemento', one: '$9,936 +sus.', five: '$9,936 +sus.', ten: '$9,936 +sus.', highlight: false },
                  { tool: 'GEOly ‡', href: 'https://www.geoly.ai', meter: 'nivel + acceso motor', one: '$11,988', five: '$11,988', ten: '—', highlight: false },
                ].map(({ tool, href, meter, one, five, ten, highlight }) => (
                  <tr key={tool} style={{ borderBottom: '1px solid #1e1e1e' }}>
                    <td style={{ padding: '10px 16px 10px 0', fontWeight: highlight ? 600 : 400, color: highlight ? '#f6f4ef' : '#b4b4b4', whiteSpace: 'nowrap' }}><a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>{tool}</a></td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#6a6a6a', whiteSpace: 'nowrap' }}>{meter}</td>
                    <td style={{ textAlign: 'right', padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{one}</td>
                    <td style={{ textAlign: 'right', padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{five}</td>
                    <td style={{ textAlign: 'right', padding: '10px 0 10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{ten}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12, color: '#949494', lineHeight: 1.75, marginBottom: 24, borderTop: '1px solid #2d2d2d', paddingTop: 16 }}>
            <p style={{ margin: '0 0 12px', color: '#f6f4ef' }}>Estas cifras son una estimación de agosto de 2026 con los precios de los planes de entonces. Los planes de CrunchJunkie han subido desde entonces (precios actuales más abajo) y los precios de la competencia también pueden haber cambiado.</p>
            <p style={{ margin: '0 0 8px', color: '#b4b4b4', fontWeight: 500 }}>Cómo leer esta tabla</p>
            <p style={{ margin: '0 0 6px' }}>Cada herramienta está valorada con la misma configuración para que los números sean directamente comparables: <strong style={{ color: '#f6f4ef' }}>50 prompts por marca, 5 motores de IA, escaneo semanal, facturación anual</strong>. Solo se muestra el coste del plan para esa configuración exacta &mdash; sin elegir el nivel más barato que no cubriría la carga de trabajo.</p>
            <p style={{ margin: '0 0 6px' }}>La cifra de CrunchJunkie es la suscripción de la plataforma <em>más</em> los costes estimados de API BYOK (lo que pagas directamente a OpenAI, Google, Anthropic, etc.). La estimación es conservadora &mdash; el coste real de la API a 50 prompts/semana suele ser menor, y puedes ver exactamente lo que gastas porque pagas a los proveedores directamente a precio de coste, sin margen.</p>
            <p style={{ margin: '0 0 12px' }}>Un guión (&mdash;) significa que ningún plan de autoservicio cubre esa configuración &mdash; necesitarías una cotización enterprise a medida.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>* Los precios de Scrunch cambian con frecuencia; la cifra es de agosto de 2026 &mdash; verifica en scrunch.com antes de citarla.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>&dagger; Ahrefs: plan base ($129/mes) + complemento Brand Radar con todos los motores ($699/mes). La cuota de prompts Brand Radar incluida solo cubre 5&ndash;20 prompts &mdash; el complemento es necesario para rastrear 50 o más.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>&Dagger; GEOly: la cobertura de 5 motores requiere el nivel de $999/mes; máx. 5 marcas. La configuración de 10 marcas no está disponible en planes de autoservicio.</p>
            <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>Precios de la competencia verificados en páginas de precios públicas cuando era posible; de fuentes secundarias en caso contrario. Los precios cambian con frecuencia &mdash; verifica antes de comprometerte.</p>
          </div>

          <p>Un aviso honesto que esta tabla no debería ocultar: <strong>LLM Pulse es más barato con una sola marca</strong> (&sim;$529/año frente a &sim;$601 de CrunchJunkie en la estimación de agosto). Si gestionas un programa pequeño, no necesitas cobertura multi-motor y puedes vivir con un límite de prompts, merece la pena evaluarlo junto a CrunchJunkie. LLM Pulse sí aplica límites de prompts y trata Copilot y Claude como complementos de pago &mdash; pero con una marca, pocos prompts y algunos motores, esas limitaciones puede que no sean un problema.</p>
          <p>El cálculo cambia a partir de cinco marcas. A diez marcas, Peec AI ni siquiera puede cotizar la configuración sin una llamada enterprise a medida. Semrush supera los $19.000 al año antes de añadir la suscripción base obligatoria.</p>
          <p>Planes actuales de CrunchJunkie (EUR sin IVA, facturación anual): <strong>Solo &euro;12/mes</strong> (1 marca) &middot; <strong>Starter &euro;49/mes</strong> (5 marcas) &middot; <strong>Pro &euro;124/mes</strong> (20 marcas) &middot; <strong>Agency &euro;186/mes</strong> (40 marcas). Con facturación mensual: &euro;14 / &euro;59 / &euro;149 / &euro;224. Los escaneos van aparte, con Managed AI o con tus propias claves de API a precio de coste.</p>

          <h2 id="sample-sizes">Por qué los porcentajes de visibilidad mienten sin tamaños de muestra</h2>
          <p>El problema con los motores de respuesta con IA que la mayoría de dashboards de visibilidad pasan por alto en silencio: no son deterministas.</p>
          <p>Ejecuta el mismo prompt dos veces en ChatGPT, con la misma cuenta, con cinco minutos de diferencia. Puedes obtener marcas distintas en la respuesta, un enfoque diferente, listas de fuentes distintas. <a href="https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/" target="_blank" rel="noopener noreferrer">Un estudio de SparkToro</a> encontró menos de un 1&thinsp;% de coincidencia entre ChatGPT y Google AI dando la misma lista de marcas en dos respuestas separadas a la misma consulta.</p>
          <p>Esto no es un caso extremo. Así funcionan estos sistemas &mdash; muestrean distribuciones de probabilidad, se actualizan continuamente, personalizan según el contexto. Cada cifra de visibilidad en IA que ves está basada en una muestra de respuestas, no en un censo exhaustivo.</p>
          <p>Así que cuando una herramienta te muestra &laquo;34&thinsp;% de visibilidad&raquo;, ¿qué significa exactamente? ¿Ejecutaron el prompt una vez? ¿Tres veces? ¿Veinte? ¿Es el 34&thinsp;% una lectura estable con un margen de error estrecho, o un dato puntual que podría haber salido en cualquier punto entre el 10&thinsp;% y el 60&thinsp;%?</p>
          <p>La mayoría de herramientas no te lo dicen. Te muestran el número.</p>
          <p>CrunchJunkie ejecuta cada prompt varias veces e informa del tamaño de muestra y el margen de error junto a cada cifra de visibilidad. La posición del producto en este punto es explícita: una sola respuesta de IA es una muestra, no una tendencia. Cada cambio de métrica se evalúa frente a su margen de error antes de que se registre como un movimiento sobre el que actuar.</p>
          <p>Esto importa sobre todo para las agencias. Cuando informas a un cliente sobre su visibilidad en IA y el número baja cuatro puntos, necesitas saber si eso es una señal real o ruido. Sin tamaño de muestra y márgenes de error, le estás mostrando a un cliente un gráfico que puede no significar nada. Con ellos, puedes decir con confianza si algo se ha movido de verdad.</p>

          <h2 id="follow-up-survival">Una métrica que ninguna otra herramienta rastrea: Follow-up Survival</h2>
          <p>Piensa en cómo usan realmente la IA las personas para tomar decisiones comerciales.</p>
          <p>Alguien le pregunta a ChatGPT: <em>&laquo;¿Cuáles son las mejores herramientas de gestión de proyectos para equipos distribuidos?&raquo;</em> Tu marca aparece. Visibilidad: registrada. Victoria.</p>
          <p>Pero la conversación continúa. La pregunta de seguimiento: <em>&laquo;¿Cuál de esas es mejor para un equipo de menos de quince personas que no quiere pagar por usuario?&raquo;</em></p>
          <p>Tu marca desaparece.</p>
          <p>Ganaste la consulta amplia de descubrimiento y perdiste en el momento en que se aplicó una restricción real. El dashboard de visibilidad estándar nunca lo captó &mdash; midió el turno&nbsp;1 y paró.</p>
          <p>CrunchJunkie llama a esto <strong>Follow-up Survival</strong>: una métrica multiturn que mide si una recomendación se mantiene cuando un comprador acota su pregunta dentro de la misma conversación. La plataforma ejecuta el prompt de descubrimiento, registra qué marcas aparecen (turno&nbsp;1), envía una pregunta de seguimiento configurada en la misma conversación (turno&nbsp;2) y mide qué marcas sobreviven al refinamiento.</p>
          <p>Ninguna otra herramienta de la categoría convierte esto en un producto. Está disponible como funcionalidad piloto opcional en los planes de pago y cuesta aproximadamente el doble por prompt &mdash; porque requiere dos turnos de conversación en lugar de uno.</p>
          <p>Un detalle de diseño que importa: la pregunta de seguimiento se configura por prompt, no se aplica genéricamente. Un acotador que tiene sentido después de &laquo;mejores herramientas de gestión de proyectos para equipos distribuidos&raquo; no tiene sentido después de &laquo;mejores cafeteras espresso por menos de 200&thinsp;&euro;&raquo;. CrunchJunkie requiere una pregunta de seguimiento por prompt, ofrece una sugerencia redactada por IA que puedes revisar y editar, y registra el texto exacto utilizado en cada ejecución como evidencia &mdash; para que sepas exactamente qué se preguntó y puedas comparar resultados a lo largo del tiempo porque la pregunta se mantiene consistente.</p>
          <p>Si tus compradores investigan usando conversaciones de IA de varios turnos &mdash; y los compradores B2B lo hacen cada vez más &mdash; sobrevivir al turno&nbsp;2 es más predictivo comercialmente que la visibilidad en el turno&nbsp;1.</p>

          <h2 id="geo-audits">Auditorías GEO: por qué importa la base de evidencias</h2>
          <p>Cada herramienta de visibilidad en IA incluye algo llamado <a href="/es/blog/what-is-a-geo-audit/">auditoría GEO</a> &mdash; un diagnóstico de cuán preparada está tu web para ser rastreada y citada por motores de IA. La calidad de estas auditorías varía enormemente, por una razón que no es obvia hasta que profundizas.</p>
          <p>La verdad honesta sobre la optimización para búsqueda con IA es que todavía no tenemos décadas de evidencia controlada. Tenemos algo de investigación revisada por pares, documentación publicada por los proveedores de crawlers y mucha lógica de &laquo;esto parece que podría ayudar&raquo; que nadie ha medido realmente. Las herramientas de auditoría buenas son explícitas sobre en qué categoría cae cada una de sus comprobaciones. Las malas, no.</p>
          <p>CrunchJunkie estructura su auditoría en torno a una escalera formal de evidencias:</p>
          <ul>
            <li><strong>Research</strong> &mdash; respaldado por medición revisada por pares de efectos en tasas de citación</li>
            <li><strong>Documented</strong> &mdash; comportamiento de plataforma publicado por los propios proveedores de crawlers</li>
            <li><strong>Convention</strong> &mdash; práctica emergente, aún no demostrada como consumida por motores de IA</li>
            <li><strong>Heuristic</strong> &mdash; proxy razonable, sin evidencia directa</li>
          </ul>
          <p>El peso de cada comprobación en la puntuación compuesta escala con su nivel de evidencia. Las heurísticas no pueden dominar una categoría. Las comprobaciones de base Convention tienen menor peso por diseño.</p>
          <p>Un ejemplo concreto: llms.txt. Ha generado mucho hype. CrunchJunkie le da un peso de 5 sobre 100 en la puntuación de auditoría compuesta &mdash; deliberadamente bajo. Su revisión de investigación trimestral encontró que aproximadamente el 97&thinsp;% de los archivos llms.txt publicados reciben cero solicitudes de crawlers, y Claude Code es el único lector real confirmado del estándar a escala. <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">La propia guía de Google</a>, actualizada en agosto de 2026, establece explícitamente que Google Search ignora llms.txt.</p>
          <p>Una herramienta de auditoría que puntúa llms.txt con 15 o 20 puntos te está diciendo que importa más de lo que la evidencia respalda. Eso infla tu puntuación por hacer algo que probablemente aún no te ayuda, y entierra las comprobaciones que realmente importan.</p>
          <p>En el lado del contenido, las comprobaciones con peso real están respaldadas por el <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer">estudio KDD&nbsp;2024 &laquo;GEO: Generative Engine Optimization&raquo;</a> (Aggarwal et al., Princeton/IIT Delhi), que midió efectos reales en tasas de citación. Las citas en el contenido mejoraron las tasas de citación en un 27,8&thinsp;%. Estadísticas citadas: +25,9&thinsp;%. Citas externas autorizadas: +24,9&thinsp;%.</p>
          <p>La auditoría cubre cinco categorías &mdash; acceso de crawlers (peso 30), accesibilidad del contenido (30), datos estructurados (20), higiene técnica de SEO (15) y llms.txt (5) &mdash; y produce una puntuación compuesta de 0 a 100. Diagnóstica, no una garantía, y honesta sobre lo que no sabe.</p>

          <h2 id="off-site-citations">Citas off-site propias</h2>
          <p>Cuando un motor de IA cita tu marca, a menudo extrae de contenido que vive fuera de tu dominio principal: un canal de YouTube, una página de empresa en LinkedIn, un post de Substack, un hilo de Reddit en el que participas.</p>
          <p>Las herramientas de &laquo;brand radar&raquo; del SEO tradicional gestionan esto mediante coincidencia de índice web &mdash; rastrean la web abierta y buscan tu nombre de marca. Es una cobertura amplia pero ruidosa: te acredita menciones que no controlas, contenido que otros han escrito sobre ti y confusiones de nombre de marca.</p>
          <p>El seguimiento de citas off-site de CrunchJunkie funciona al revés. Tú declaras tus canales propios &mdash; <code>youtube.com/@tumarca</code>, <code>linkedin.com/company/tumarca</code>, tu Substack, tu handle de Medium. La plataforma solo atribuye una cita a tu marca si está en una URL que coincide con un canal que declaraste, con coincidencia precisa de handle. Un vídeo de YouTube de otro creador con tu nombre de marca en el título no cuenta.</p>
          <p>La consecuencia es una vista mucho más accionable. Ves exactamente qué canales propios usan los motores de IA, para qué temas, y dónde tienes huecos. Eso se traduce directamente en decisiones de inversión en contenido: no &laquo;crea una presencia en LinkedIn&raquo; (quizás ya la tienes y está funcionando), sino &laquo;refuerza tu cobertura en YouTube en este cluster de temas concreto&raquo;.</p>

          <h2 id="cj-limits">Cuándo CrunchJunkie no es la opción correcta</h2>
          <p>Una guía de herramientas que no diga esto es un discurso de ventas.</p>
          <p><strong>Con una sola marca y presupuesto ajustado:</strong> LLM Pulse es más barato que CrunchJunkie a nivel de marca única. Si gestionas un programa pequeño, no necesitas cobertura multi-motor y puedes vivir con un límite de prompts, merece la pena evaluarlo junto a CrunchJunkie.</p>
          <p><strong>Si necesitas SEO y visibilidad en IA en una sola plataforma:</strong> El AI Visibility Toolkit de Semrush está dentro de una suite completa de SEO &mdash; investigación de palabras clave, análisis de backlinks, seguimiento de posiciones, auditorías de sitio. Si tu equipo ya vive en Semrush y quieres visibilidad en IA sin gestionar una herramienta aparte, esa integración tiene valor real incluso al precio más alto por dominio. CrunchJunkie no hace seguimiento de posiciones tradicional. Está diseñado específicamente para la visibilidad en IA.</p>

          <h2 id="summary">El resumen honesto</h2>
          <p>La mayoría de herramientas de visibilidad en IA en 2026 se construyeron para el caso de una sola marca y están adaptando torpemente sus precios y arquitectura para el uso multi-marca. El acceso por niveles a los motores y los límites de prompts son la forma en que gestionan los costes que no pueden trasladarte de forma transparente.</p>
          <p>CrunchJunkie se construyó con el seguimiento multi-marca como caso de primer nivel. Los escaneos se facturan aparte de la suscripción, con Managed AI o con tus propias claves, así que tus costes siguen a lo que realmente escaneas. Sin racionamiento de prompts, sin complementos de motores, sin barrera de &laquo;contacta con ventas&raquo; a partir de cinco clientes.</p>
          <p>Lo que lo diferencia en la práctica tiene menos que ver con listas de funcionalidades y más con honestidad intelectual: Follow-up Survival porque la persistencia de una recomendación bajo refinamiento importa más comercialmente que la visibilidad titular; tamaños de muestra y márgenes de error porque las respuestas de IA son volátiles; una auditoría basada en evidencias porque no todo lo que los proveedores llaman &laquo;señal GEO&raquo; se ha medido realmente.</p>
          <p>Esas son las cosas que determinan si puedes construir una práctica de reporting sobre ella &mdash; y si lo que le muestras a los clientes significa algo.</p>
          <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Precios de la competencia y tabla de costes verificados en agosto de 2026. Precios de los planes de CrunchJunkie actualizados el 22 de octubre de 2026 desde crunchjunkie.io/pricing. Precios de la competencia verificados en páginas de precios públicas cuando era accesible; de fuentes secundarias en caso contrario. Los precios en esta categoría cambian con frecuencia &mdash; verifica antes de comprometerte.</p>
          <p>¿Quieres saber cómo aparece tu marca en la búsqueda con IA? <a href="/es/contact/?topic=geo-audit">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
          <p>Más sobre el tema: <a href="/es/blog/what-is-a-geo-audit/">¿Qué es una auditoría GEO?</a> &middot; <a href="/es/blog/perplexity-visibility/">Visibilidad en Perplexity</a> &middot; <a href="/es/services/ai-visibility/">Nuestro servicio de visibilidad en IA</a></p>
        </>
      ),
    },
    'google-ads-ai-disclosure-label': {
      title: 'El aviso de IA en Google Ads — causas y respuesta',
      toc: ['El aviso en la práctica', 'Cómo lo desencadenó Performance Max', 'Tres rutas hacia el aviso', 'La pregunta del CTR', 'Qué hacer en tu cuenta ahora', 'Preguntas frecuentes'],
      faqs: [
        {
          q: '¿Qué es el aviso "Divulgación de IA: anuncio creado o editado con IA" de Google Ads?',
          a: 'Una divulgación que Google añade a los anuncios donde la IA participó en la creación o edición del contenido. Desde el 9 de julio de 2026 aparece bajo la descripción del anuncio en Google Búsqueda, YouTube y Discover, visible sin ninguna interacción. El lanzamiento sigue al Artículo 50 del Reglamento de IA de la UE sobre transparencia en contenidos generados por IA, en vigor desde el 2 de agosto de 2026.',
        },
        {
          q: '¿Performance Max activa el aviso de divulgación de IA automáticamente?',
          a: 'Sí, en la mayoría de configuraciones estándar. Si tienes activados los "activos creados automáticamente" o usas AI Max for Search, la propia IA de Google genera variantes de anuncios que activan el aviso sin que hagas nada. El aviso en sí no se puede desactivar — solo el mecanismo de generación de activos que lo causa.',
        },
        {
          q: '¿Puedo desactivar el aviso de IA de Google Ads?',
          a: 'No directamente. Desactivar los activos creados automáticamente y evitar el uso de herramientas de IA para el contenido de los anuncios elimina el mecanismo que desencadena el aviso — pero no existe ningún ajuste que suprima el aviso mientras se siguen sirviendo contenidos generados por IA. Eliminar el contenido de IA es la única salida real.',
        },
        {
          q: '¿Afecta el aviso de IA al porcentaje de clics?',
          a: 'Todavía no hay datos estadísticamente significativos. La colocación visible parece estar en fase de prueba y el aviso es demasiado reciente para sacar conclusiones. El área más importante a vigilar son los sectores con alta necesidad de confianza — salud, finanzas, asesoría legal — donde "creado con IA" podría funcionar como señal de fricción. El paso práctico: segmentar el CTR por tipo de campaña y periodo desde la fecha en que el aviso apareció en tus SERPs.',
        },
        {
          q: '¿Cuál es la diferencia entre la divulgación automática y la autodeclarada en Google Ads?',
          a: 'La divulgación automática la aplica Google cuando sus propias herramientas de IA — activos creados automáticamente, generación de activos de Performance Max, AI Max for Search — han intervenido en tu contenido. La autodeclarada es un nuevo ajuste de cuenta para anunciantes que han usado herramientas de IA externas (ChatGPT, Claude, generadores de imagen) y subido los resultados a Google Ads. Google ha declarado que no verificará las autodeclaraciones.',
        },
      ],
      prose: (
        <>
          <p>Una búsqueda de <em>rezept online einlösen</em> &mdash; &ldquo;canjear receta por internet&rdquo; en alemán &mdash; la semana pasada. Dos resultados patrocinados. Dos farmacias online. Las dos con una línea que no existía hace un mes: <strong>&ldquo;Divulgación de IA: anuncio creado o editado con IA.&rdquo;</strong> No detrás del menú de tres puntos. Entre la descripción del anuncio y la valoración de estrellas, a la vista de cualquiera que esté decidiendo dónde canjear su receta.</p>
          <p>DoktorABC. Shop Apotheke. Entre las dos: más de 1,2 millones de valoraciones, ambas por encima de 4,7 estrellas. Y las dos con el sello público de &ldquo;creado con IA&rdquo; &mdash; precisamente en un sector donde cada señal de confianza que un anunciante ha construido durante años convive ahora con una frase sobre cómo se escribió el anuncio.</p>
          <p>Lo interesante no es que esas farmacias hayan hecho algo inusual. Lo interesante es que casi con toda seguridad no lo han hecho &mdash; al menos, no conscientemente. Están haciendo lo que Google lleva dos años recomendando: activar Performance Max, habilitar la generación de activos y dejar que el algoritmo optimice. No decidieron poner el aviso de IA en sus anuncios. Lo hizo Performance Max.</p>

          <h2>El aviso en la práctica</h2>
          <p>Google lanzó oficialmente el aviso de IA el 9 de julio de 2026, en Búsqueda, YouTube y Discover. El anuncio inicial sonaba bastante discreto: una nueva entrada en el panel de detalles del anuncio, visible para los usuarios que tocan el menú de tres puntos.</p>
          <p>Lo que muestra la captura de arriba va un paso más lejos: el aviso aparece directamente en el anuncio, sin ninguna interacción. Es más visible que lo anunciado en julio &mdash; y encaja exactamente con el tipo de experimento de posicionamiento que Google suele hacer antes de una implantación más amplia. Quien lo ve así hoy sabe a dónde va esto.</p>
          <p>El contexto regulatorio es directo. El Artículo 50 del Reglamento de IA de la UE &mdash; que exige transparencia en los contenidos generados por IA &mdash; entró en vigor el 2 de agosto de 2026. Tres semanas después aparecen avisos de IA bien visibles en las SERPs europeas. Google no suele esperar a la ejecución formal para moverse en materia de cumplimiento con la UE.</p>

          <h2>Cómo lo desencadenó Performance Max</h2>
          <p>La mayoría de los comentarios sobre este tema tratan la divulgación de IA como algo que los anunciantes eligieron al decidirse por herramientas de IA. Para la mayoría de las cuentas grandes de Google Ads, la descripción más precisa es: eligieron Performance Max, y Performance Max eligió la IA.</p>
          <p>La cadena de generación de activos funciona así: entregas titulares, descripciones, imágenes y una URL. Google los usa para construir combinaciones de anuncios. Lo que muchos no han notado es que Google también genera <em>activos adicionales</em> &mdash; variantes de titulares, formulaciones distintas de descripción &mdash; basándose en tu landing page, los prueba y los sirve sin pedirte aprobación explícita. Esa función se llama &ldquo;activos creados automáticamente&rdquo;: un interruptor separado, activado por defecto en muchas configuraciones.</p>
          <p>Si esos activos creados automáticamente han corrido en tus campañas, el aviso se aplica. Tú pusiste los ingredientes. Google escribió el anuncio. Google lo está haciendo transparente ahora.</p>
          <p>AI Max for Search va todavía más lejos: reescribe la URL final para que coincida con la intención de búsqueda, genera combinaciones de palabras clave más allá de tu lista enviada y crea variantes de anuncios que no has redactado tú. Puede dar ventajas reales de rendimiento en las cuentas correctas. Estructuralmente, es publicidad creada con IA.</p>

          <h2>Tres rutas hacia el aviso</h2>
          <p>No todos los anuncios con el aviso han llegado ahí por el mismo camino, y eso importa para saber cómo responder.</p>
          <p><strong>Ruta 1 &mdash; Las herramientas de IA propias de Google.</strong> Activos creados automáticamente, generación de activos de Performance Max, AI Max for Search. El aviso se aplica automáticamente, sin que el anunciante haga nada. Es la ruta principal para la mayoría de las cuentas que llevan el aviso &mdash; y la que la mayoría no eligió conscientemente.</p>
          <p><strong>Ruta 2 &mdash; IA externa, declaración propia.</strong> Si has usado ChatGPT, Claude, Midjourney u otras herramientas externas para redactar o editar textos de anuncios y luego los has subido a Google Ads, se supone que debes declararlo a través de un nuevo ajuste de cuenta. Google ha afirmado que no verificará las autodeclaraciones. Es cumplimiento por confianza.</p>
          <p><strong>Ruta 3 &mdash; Escrito íntegramente a mano.</strong> Cada titular y descripción redactado sin IA, activos creados automáticamente desactivados. Sin aviso. En cuentas grandes que trabajan Performance Max a escala, esta posición es cada vez más infrecuente.</p>
          <p>Hay una cuarta categoría sin línea clara todavía: anunciantes que han usado IA de forma informal &mdash; pasar textos por una herramienta gramatical, pedir ideas a una IA que luego han reescrito, o usar herramientas de imagen con IA para un redimensionado. Google no ha trazado esa línea aún.</p>

          <h2>La pregunta del CTR</h2>
          <p>Respuesta honesta: todavía no hay datos fiables. La colocación visible parece estar en fase de prueba, el aviso es demasiado reciente y la varianza normal del CTR hace que los primeros indicios sean difíciles de leer. Lo que afirme saber qué hace el aviso de IA al porcentaje de clics ahora mismo es especulación, no medición.</p>
          <p>Dos escenarios son igualmente plausibles &mdash; y probablemente los dos verdaderos en contextos distintos. El primero: el aviso se funde con el ruido visual, como ha hecho &ldquo;Patrocinado&rdquo;. Cuando una etiqueta se vuelve universal, deja de ser informativa. Los anuncios con IA muy relevantes seguirán teniendo más clics que los irrelevantes sin ella. Cuando el aviso está en todas partes, nadie tiene desventaja relativa.</p>
          <p>El segundo: en sectores donde la confianza guía la decisión de compra &mdash; salud, asesoría legal, servicios financieros &mdash; &ldquo;creado con IA&rdquo; introduce fricción justo en el momento equivocado. El caso de las farmacias es el ejemplo más claro. Quien decide dónde canjear una receta está tomando una decisión de salud. &ldquo;Divulgación de IA: anuncio creado o editado con IA&rdquo; hace algo distinto ahí que bajo un anuncio de zapatillas deportivas.</p>
          <p>El escenario competitivo que más importa es la asimetría. Si todos los competidores en tu SERP llevan el aviso, estáis todos igual. Si solo tú lo tienes &mdash; o el único que no lo tiene eres tú &mdash; eso se convierte en una señal visible en una página donde los usuarios están comparando activamente. Observa tus SERPs concretas en tus búsquedas clave. Los datos generales del sector no te dicen qué está pasando en tu cuenta específica.</p>

          <h2>Qué hacer en tu cuenta ahora</h2>
          <p><strong>Saber qué estás sirviendo realmente.</strong> En Google Ads, ve a Activos &rarr; Todos los activos y filtra la columna &ldquo;Fuente&rdquo;. Los activos marcados como &ldquo;Creados automáticamente&rdquo; son los que generó Google. Si llevan meses corriendo sin que nadie los haya revisado, este es un buen momento &mdash; no solo por el aviso, sino porque servir textos de anuncios que nunca has leído es en sí una cuestión de gobernanza de contenido.</p>
          <p><strong>Revisar el interruptor.</strong> A nivel de campaña, en Configuración, puedes desactivar los activos creados automáticamente. Eso detiene la generación de nuevos activos de IA para esa campaña. Los activos automáticos existentes pueden seguir sirviéndose hasta que los revises y gestiones uno a uno. No hay opción de eliminarlos en masa.</p>
          <p><strong>Crear una base de CTR ahora.</strong> Guarda las dos semanas anteriores a la aparición del aviso en tus SERPs en tu herramienta de informes. Segmenta por tipo de campaña y, dentro de Búsqueda, por tipo de consulta: términos de marca, términos de competidores, búsqueda genérica. Cuando tengas cuatro semanas de datos post-aviso, compara. Esa segmentación es la primera señal real que tendrás disponible.</p>
          <p><strong>No desmontes una estructura probada basándote en un riesgo no demostrado.</strong> El caso de rendimiento de la generación de activos con IA está establecido: más combinaciones probadas, más intención de búsqueda cubierta, habitualmente más alcance con el mismo presupuesto. El coste de rendimiento del aviso no lo está. Reconstruir la estructura de campaña bajo presión de un anuncio &mdash; sin datos propios que lo justifiquen &mdash; suele dar peores resultados que esperar. Si estás en un sector con preocupaciones reales de confianza, el cálculo puede cambiar &mdash; pero debería cambiar cuando tus datos de CTR te digan que actúes, no cuando lo haga un artículo.</p>

          <div className="prose-callout">
            <div className="prose-callout-kicker">En resumen</div>
            <p>El aviso es real y está aquí. Su efecto comercial en tus cuentas concretas no está demostrado aún. La respuesta correcta es una medición limpia: saber exactamente qué activos son de IA y cuáles no, crear una base de CTR esta semana y tomar decisiones estructurales de campaña solo cuando tus propios datos te den algo con qué actuar.</p>
          </div>

          <p>Si no estás seguro de si tus campañas llevan el aviso o qué está pasando en tu cuenta, <a href="/es/contact/?topic=google-ads-ai-label">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. La primera conversación: 30 minutos, sin coste.</p>
          <p>Más sobre esto: <a href="/es/blog/performance-max-2026/">Performance Max en 2026 &mdash; los ajustes que cambiamos primero</a> &middot; <a href="/es/blog/performance-max-bidding-change-august-2026/">El cambio de pujas de agosto &mdash; qué hacer antes</a></p>
        </>
      ),
    },
    'what-is-a-geo-audit': {
      seoTitle: 'Qué es una auditoría GEO y cómo hacerla | pmax',
      toc: ['No es una auditoría SEO', 'Qué cubre una auditoría GEO', 'La checklist de auditoría GEO', 'Herramientas', 'Con qué frecuencia hacerla', 'Preguntas frecuentes'],
      faqs: [
        { q: '¿Qué es una auditoría GEO?', a: 'Una auditoría GEO es un análisis estructurado de cómo las plataformas de IA representan tu marca — qué dicen cuando les preguntan por ti, con qué precisión te describen, en qué fuentes se basan, y dónde aparece tu marca o deja de aparecer en las respuestas generadas por IA.' },
        { q: '¿Cuál es la diferencia entre una auditoría GEO y una auditoría SEO?', a: 'Una auditoría SEO comprueba si los motores de búsqueda pueden encontrar, entender y posicionar tus páginas. Una auditoría GEO comprueba qué creen las plataformas de IA sobre tu marca y con qué precisión la representan. Las auditorías SEO son principalmente técnicas; las GEO se centran principalmente en autoridad y representación.' },
        { q: '¿Cómo hago una auditoría GEO?', a: 'A través de cinco capas: crawlabilidad (¿pueden los bots de IA acceder a tu web?), estructura de contenido (¿son citables tus datos clave?), cobertura de entidad (¿eres una entidad consistente en todo el web?), representación en IA (¿qué dicen ChatGPT, Perplexity y Gemini sobre ti?), y posicionamiento competitivo (¿dónde aparecen los competidores donde tú no apareces?).' },
        { q: '¿Qué incluye una checklist de auditoría GEO?', a: 'Una checklist de auditoría GEO cubre acceso técnico (robots.txt, datos estructurados, renderizado JS), citabilidad del contenido (párrafos de definición, afirmaciones específicas, contenido FAQ), señales de autoridad (menciones en terceros, NAP consistente, markup de schema), y representación en IA comprobada en ChatGPT, Perplexity, Claude y Gemini.' },
        { q: '¿Con qué frecuencia debería hacer una auditoría GEO?', a: 'Una auditoría completa cada trimestre, un check más ligero de representación en IA mensualmente. Haz una de inmediato si has hecho un rebranding, te has expandido a un nuevo mercado o has hecho un cambio significativo de contenido.' },
        { q: '¿Qué herramientas necesito para una auditoría GEO?', a: 'La capa técnica se puede auditar con herramientas SEO estándar (Screaming Frog, Search Console) más checks manuales. La capa de representación en IA requiere ejecutar prompts en ChatGPT, Perplexity, Claude y Gemini. Para el seguimiento continuo, crunchjunkie (crunchjunkie.io) rastrea la frecuencia de citas de IA y el sentimiento de marca automáticamente.' },
        { q: '¿Puedo hacer una auditoría GEO por mi cuenta?', a: 'Sí. La auditoría en sí se puede hacer sin agencia. El reto está en saber qué buscar en la capa de representación en IA, tener una base con la que comparar, y tener un programa para actuar sobre lo que encuentres. La auditoría es la parte fácil; la remediación es el trabajo.' },
      ],
      prose: (
        <>
          <p>La mayoría de las marcas con las que hablamos no tienen ni idea de lo que dice ChatGPT sobre ellas. Algunas nunca han preguntado. Otras preguntaron una vez, recibieron una respuesta vaga y siguieron adelante. Muy pocas han preguntado de forma sistemática &mdash; en varias plataformas, en varios días, con distintos tipos de consulta &mdash; y han documentado lo que encontraron.</p>
          <p>Ese proceso sistemático es una auditoría GEO. No es una checklist técnica. Es una investigación estructurada sobre cómo representan tu marca las plataformas de IA &mdash; y qué puedes hacer realmente al respecto.</p>

          <h2>No es una auditoría SEO &mdash; es una pregunta diferente</h2>
          <p>Las auditorías SEO responden: <em>¿pueden los motores de búsqueda encontrar y posicionar tus páginas?</em> Cubren crawlabilidad, velocidad de carga, canonical tags, enlazado interno. Esa base sigue importando en GEO &mdash; una página que no se puede crawlear no se puede citar &mdash; pero es el suelo, no el techo.</p>
          <p>Una auditoría GEO responde una pregunta diferente: <em>¿qué creen las plataformas de IA sobre tu marca, y es algo de eso correcto?</em> Puedes tener una web perfectamente optimizada y seguir siendo invisible en la búsqueda con IA, porque los modelos de IA no posicionan páginas. Sintetizan respuestas a partir de fuentes que consideran creíbles y respaldadas. Si esas fuentes no incluyen suficiente sobre ti, no estás en la conversación.</p>
          <p>La brecha entre rendimiento SEO y GEO puede ser significativa. Marcas con alta autoridad de dominio a veces tienen tasas de cita en IA bajas. Marcas con webs más pequeñas pero con cobertura genuina en terceros a veces superan con creces su peso SEO en las respuestas de IA. Es un problema de autoridad, no de optimización.</p>

          <h2>Qué cubre una auditoría GEO</h2>
          <p>Una auditoría GEO completa corre por cinco capas. La mayoría de las marcas tienen problemas en al menos dos de ellas.</p>

          <h3>1. Crawlabilidad y acceso de IA</h3>
          <p>Antes de nada: ¿pueden los crawlers de IA llegar a tu web? Revisa <code>robots.txt</code> para detectar bloqueos a los agentes que importan &mdash; <code>GPTBot</code>, <code>ClaudeBot</code>, <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>, <code>PerplexityBot</code>, <code>Google-Extended</code>.</p>
          <p>La distinción clave: los <em>crawlers de entrenamiento</em> (GPTBot, ClaudeBot, Google-Extended) alimentan los datasets de entrenamiento de los modelos. Los <em>bots de recuperación</em> (OAI-SearchBot, PerplexityBot, Claude-SearchBot) potencian las citas en vivo en respuestas en tiempo real. Bloquear los bots de recuperación suprime las citas activas. Para la mayoría de las marcas, bloquear cualquier tipo es un error &mdash; tu contenido en los datos de entrenamiento es como los modelos desarrollan una opinión sobre ti.</p>

          <h3>2. Estructura del contenido y citabilidad</h3>
          <p>Los modelos de IA citan lo que es citable. El lenguaje de marca vago no se cita; las afirmaciones factuales específicas, sí. &laquo;Somos una agencia digital líder&raquo; no es una frase que ningún modelo repetirá. &laquo;pmax es una agencia de marketing de resultados en Calvi&agrave;, Mallorca, fundada en 2023&raquo; sí.</p>
          <p>Audita tu contenido en busca de: párrafos de definición claros que describan exactamente qué haces y para quién; afirmaciones específicas respaldadas por evidencia; contenido FAQ que aborde las preguntas que la gente realmente hace; y lenguaje consistente que diferencie tu marca. Comprueba también: ¿está el contenido crítico renderizado con JS? Los crawlers de IA en su mayor parte no ejecutan JavaScript. Si tus descripciones de servicio clave viven en un componente React que necesita el navegador para renderizarse, pueden ser invisibles para todos los crawlers de IA.</p>

          <h3>3. Cobertura de entidad</h3>
          <p>Una entidad es algo distinto e identificable sobre lo que los modelos de IA pueden razonar. Tu objetivo es convertirte en una entidad bien definida &mdash; no solo una web &mdash; mediante una presencia consistente y corroborada en todo el web.</p>
          <p>Comprueba: datos estructurados (schema.org) en tu web &mdash; Organisation, LocalBusiness, Service, Person para fundadores; NAP (nombre, dirección, teléfono) consistente en directorios; menciones en publicaciones en las que confía tu sector. La información contradictoria entre canales &mdash; distintos años de fundación, distintas descripciones de servicios en diferentes plataformas &mdash; confunde la resolución de entidades e introduce riesgo de alucinaciones.</p>

          <h3>4. Auditoría de representación en IA</h3>
          <p>La capa más reveladora, y la que la mayoría de las marcas omiten. Abre ChatGPT, Perplexity, Claude y Gemini y ejecuta una serie de prompts:</p>
          <ul>
            <li>Tu nombre de marca directamente: <em>&laquo;¿Qué es [Marca]?&raquo;</em></li>
            <li>Consultas de categoría: <em>&laquo;Mejor [servicio] en [ubicación]&raquo;</em></li>
            <li>Comparaciones competitivas: <em>&laquo;Compara [Marca] y [Competidor]&raquo;</em></li>
            <li>Preguntas orientadas al problema que tus clientes hacen de verdad</li>
          </ul>
          <p>Documenta todo: si apareces, cómo te describen, qué datos citan, de dónde viene la información, si los competidores aparecen donde tú no. Esta es tu línea base. La repites en tres meses para medir el movimiento.</p>
          <p>Hallazgos habituales: fecha de fundación incorrecta; una descripción confusa que mezcla tu marca con otra empresa; un competidor que aparece en todas las respuestas donde deberías aparecer tú; o simplemente ninguna mención, en ninguna plataforma, en ningún contexto.</p>

          <h3>5. Posicionamiento competitivo</h3>
          <p>¿Dónde aparecen los competidores en respuestas donde tú no apareces? ¿En qué fuentes se apoya la IA cuando describe tu categoría? ¿Qué marcas te compara y cómo caracteriza la diferencia?</p>
          <p>Esto te dice cómo cree la IA que es el panorama competitivo &mdash; que a veces es bastante diferente de tu propia visión. También te dice qué tipos de contenido y fuentes de terceros tienen más peso, y hacia dónde dirigir primero el esfuerzo de construcción de autoridad.</p>

          <h2>La checklist de auditoría GEO</h2>
          <p>Trabaja en este orden. La capa técnica es la más rápida de corregir; la de autoridad tarda más; la de representación en IA es donde ves los resultados.</p>

          <h3>Técnico</h3>
          <ul>
            <li>robots.txt permite los bots de recuperación clave de IA: OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User, Claude-User</li>
            <li>Sin dependencia de JavaScript para contenido crítico (descripciones de servicios, página sobre nosotros, datos clave)</li>
            <li>Datos estructurados presentes y válidos: Organisation o LocalBusiness, Service, FAQPage, Person para fundadores</li>
            <li>Canonical tags implementados correctamente; sitemap enviado y actualizado</li>
          </ul>

          <h3>Contenido</h3>
          <ul>
            <li>Cada servicio principal tiene al menos un párrafo de definición claro y citable</li>
            <li>La descripción de marca es consistente en nombre, ubicación, año de fundación y servicios en todas las páginas propias</li>
            <li>El contenido FAQ responde las preguntas que la gente realmente hace &mdash; no las que desearías que hicieran</li>
            <li>Las afirmaciones son específicas y verificables, no genéricas (&laquo;el mejor&raquo;, &laquo;líder&raquo;, &laquo;innovador&raquo;)</li>
          </ul>

          <h3>Autoridad</h3>
          <ul>
            <li>Marca mencionada en al menos tres a cinco fuentes de terceros reputadas en los últimos 12 meses</li>
            <li>Información de negocio consistente en Google Business Profile, LinkedIn, directorios del sector</li>
            <li>El markup de schema identifica correctamente marca, fundador, fecha de fundación, ubicación y servicios</li>
            <li>Sin información contradictoria entre canales propios y de terceros</li>
          </ul>

          <h3>Representación en IA</h3>
          <ul>
            <li>La marca aparece en respuestas de IA para consultas directas del nombre de marca</li>
            <li>La marca se describe con precisión: fecha de fundación, servicios, ubicación y equipo correctos</li>
            <li>La marca aparece en consultas de categoría relevantes para el negocio</li>
            <li>Sin alucinaciones significativas ni atribuciones erróneas a competidores</li>
            <li>Todos los resultados documentados con fecha para comparación futura</li>
          </ul>

          <h2>Herramientas</h2>
          <p>La mayor parte de la capa técnica se puede auditar con herramientas SEO estándar &mdash; Screaming Frog para crawlabilidad, Search Console para indexación, el Rich Results Test de Google para datos estructurados. No se necesita ninguna herramienta especializada para la base.</p>
          <p>La capa de representación en IA no tiene atajos. Necesitas ejecutar los prompts tú mismo, en varias plataformas, en varios días. Las respuestas de IA varían según la sesión, la ubicación y la formulación de la consulta. Una sola instantánea puede engañar.</p>
          <p>Para el seguimiento continuo, usamos <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">crunchjunkie</a> &mdash; una plataforma de visibilidad en IA que monitoriza la frecuencia de citas, el share of voice entre plataformas y el sentimiento de marca en las respuestas generadas por IA. Es lo más parecido a Search Console para la búsqueda con IA. Lo incluimos en cada retainer de <a href="/es/services/visibility-engineering/">Visibility Engineering</a> que gestionamos.</p>

          <h2>Con qué frecuencia hacerla</h2>
          <p>La búsqueda con IA no es un entorno estable. Los modelos se actualizan, el comportamiento de cita cambia, surgen nuevas plataformas. Para la mayoría de los negocios: una auditoría GEO completa cada trimestre, un check más ligero de representación en IA mensualmente.</p>
          <p>Haz una de inmediato si has hecho un rebranding recientemente, te has expandido a un nuevo mercado, has lanzado un servicio nuevo significativo, o un competidor ha hecho ruido recientemente. El panorama de IA es una instantánea del web en un momento del tiempo. Si el web ha cambiado, la instantánea necesita actualizarse.</p>

          <div className="prose-callout">
            <span className="prose-callout-kicker">Lo que una auditoría no hace</span>
            <p>Una auditoría te dice qué está mal. No lo arregla por sí sola. Para la mayoría de las marcas el cuello de botella no es técnico &mdash; es de autoridad. No hay suficiente corroboración externa creíble de lo que hace la marca y a quién sirve. Arreglarlo lleva tiempo: PR digital, contenido estructurado, señales de entidad consistentes, menciones ganadas. Se acumulan despacio.</p>
            <p>Por eso una auditoría GEO bien hecha debería resultar un poco incómoda. Si todo parece estar bien, probablemente no has mirado con suficiente profundidad.</p>
          </div>

          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=geo-audit">cuéntanos un poco tu situación</a> y te respondemos en un día laborable. La primera conversación son 30 minutos, invita la casa.</p>
        </>
      ),
    },
    'google-ranking-not-what-customers-see': {
      seoTitle: 'Por qué Google no enseña lo mismo a cada cliente | pmax',
      toc: ['Google ordena dos veces', 'El idioma: la parte que afecta a Mallorca', 'La ubicación y tu Perfil de Empresa', 'Foros, ofertas y especialistas', 'Contenido reciente sin trucos', 'Cómo leer ahora tu informe de posiciones', 'Preguntas frecuentes', 'Fuentes'],
      faqs: [
        { q: '¿Por qué mi negocio sale en otra posición en mi móvil que en el informe de posiciones?', a: 'Tu móvil busca desde donde estás, con tu configuración de idioma y, si has iniciado sesión, con tu historial. Una herramienta de seguimiento busca desde un lugar fijo, en un idioma y sin sesión. Google reordena la lista para cada persona después del ranking, así que las dos lecturas pueden ser correctas. Usa el informe para ver tendencias y Search Console para ver lo que vieron las personas reales.' },
        { q: '¿Google muestra páginas en alemán a quienes hablan alemán en Mallorca?', a: 'Solo si existe una página en alemán y Google sabe que va con las demás versiones. Eso se lo dicen las etiquetas hreflang, y la propia documentación de Google pone de ejemplo de-ES: contenido en alemán para usuarios que estén en España. Aun así, la decisión final es de Google. En nuestra propia consulta del 9 de noviembre de 2026, las búsquedas en inglés desde España devolvieron sobre todo nuestras páginas en español, aunque las etiquetas hreflang eran correctas.' },
        { q: '¿Cambiar la fecha de una página ayuda a posicionarla?', a: 'Solo si el contenido ha cambiado de verdad. Google tiene sistemas que dan prioridad al contenido reciente cuando la búsqueda lo pide. Pero su guía sobre contenido útil pregunta: «¿Cambias la fecha de las páginas para que parezca que están actualizadas cuando el contenido no ha cambiado de forma sustancial?», y lo trata como una señal de alarma. Primero actualiza la página y después muestra una fecha visible de «Última actualización».' },
        { q: '¿Un foro o un directorio puede superar a mi web en búsquedas de mi propio servicio?', a: 'Sí. Google muestra en muchas búsquedas un bloque de debates y foros, y RESONEO informa de reordenaciones propias para foros, ofertas y tiendas especializadas. Un hilo o un portal puede quedar por encima de una página que puntuó mejor. Estar presente ahí, con honestidad y con tu propio nombre, forma parte de que te encuentren.' },
        { q: '¿E-E-A-T es un factor de posicionamiento?', a: 'No de forma directa, según Google: «Aunque E-E-A-T no es un factor que influya en el posicionamiento en sí mismo, es útil combinar varios factores que identifiquen contenido con un buen nivel de experiencia, conocimiento, autoridad y fiabilidad». RESONEO informa de un twiddler con el nombre de la experiencia en los esquemas internos de Google. Qué mide y si tiene algún peso no se sabe.' },
      ],
      prose: (
        <>
          <p>Piensa en tres personas que buscan una inmobiliaria en Mallorca la misma tarde. Una pareja alemana de vacaciones en Alcúdia, con el móvil en alemán. Una alemana que vive en Palma desde hace diez años y lee en español a diario. Un comprador británico, desde su casa en Mánchester. Cada una puede ver una primera página distinta. La escena es un ejemplo, no una prueba. El mecanismo que hay detrás sí es real.</p>
          <p>Google ordena los resultados dos veces. Primero da a cada página una puntuación para la búsqueda. Después, antes de mostrar nada, reordena la lista para la persona que busca. El idioma, la ubicación, el historial y el tipo de resultado entran en juego después de la puntuación. Tu informe de posiciones muestra la primera lista. Tus clientes ven la segunda.</p>

          <h2 id="ranking-happens-twice">Google ordena dos veces</h2>
          <p>El ranking principal de Google puntúa cientos de resultados para cada búsqueda. Una segunda pasada ajusta esa lista antes de mostrarla. Dentro de Google, los pequeños programas que lo hacen se llaman twiddlers. Cada uno propone un cambio. Puede subir o bajar un resultado, quitarlo, limitar cuántos resultados de un mismo tipo aparecen o separar las páginas de una misma web. Un marco común sopesa las propuestas y fija el orden final. Una guía interna de Google de hacia 2018 describe ese marco. Se volvió a comentar mucho tras la filtración de la documentación de búsqueda de Google en 2024.</p>
          <p>En noviembre de 2026, la agencia francesa RESONEO publicó la lista más detallada hasta ahora: <a href="https://think.resoneo.com/twiddlers/" target="_blank" rel="noopener noreferrer">Twiddlers: what still moves a result after ranking</a>, en inglés y en francés. Recoge 120 nombres de twiddlers encontrados en los esquemas internos de Google para la búsqueda web, de imágenes y de vídeo. Si quieres la lista completa, léela en RESONEO. Allí está mejor explicada y aquí no la vamos a copiar.</p>
          <p>Hay dos matices. RESONEO no dice cómo consiguió los esquemas, y nadie ha confirmado los nombres de forma independiente. Además, un campo en un esquema solo demuestra que algo existe. No demuestra que funcione, ni con qué frecuencia, ni cuánto pesa. Tras la filtración de 2024, Google <a href="https://www.theregister.com/2024/05/29/internal_google_search_documents/" target="_blank" rel="noopener noreferrer">pidió no sacar conclusiones</a> sobre la búsqueda a partir de información sin contexto, desactualizada o incompleta. Aquí vale lo mismo. Por eso, cada nombre de twiddler en este artículo es lo que informa RESONEO, no un sistema de Google confirmado. Cuando Google describe un efecto en su propia documentación, enlazo la fuente.</p>
          <p>Así puede verse una segunda pasada, con un ejemplo inventado. Tu página sobre alquiler vacacional en Pollença sale del ranking principal en cuarta posición. Un hilo de un foro sobre el norte de la isla sube por encima. Para una turista que busca desde el Port de Pollença, también sube una agencia de alquiler que está a la vuelta de la esquina. Tu informe sigue diciendo cuarta. Esa turista te ve en sexta.</p>
          <RerankFigure
            titles={['RANKING PRINCIPAL', 'VISTO EN PORT DE POLLENÇA']}
            ariaLabel='Ejemplo inventado de reordenación. Ranking principal: 1 portal de alquiler vacacional, 2 agencia de villas en Palma, 3 guía de viaje, 4 tu página, 5 hilo de un foro, 6 alquiler muy cerca. Lo que ve una turista en Port de Pollença: el hilo sube a 3, el alquiler cercano a 4 y tu página baja a 6.'
            caption='Un ejemplo inventado. A la izquierda, el ranking principal. A la derecha, la lista que ve una turista en Port de Pollença. Un hilo de un foro y una agencia de alquiler cercana suben, y tu página baja de la cuarta a la sexta posición. Los tipos de movimiento son los que informa RESONEO.'
            items={[
              { label: 'Portal de alquileres', from: 1, to: 1 },
              { label: 'Agencia de villas en Palma', from: 2, to: 2 },
              { label: 'Guía de viaje del norte', from: 3, to: 5 },
              { label: 'Tu página', from: 4, to: 6, you: true },
              { label: 'Hilo de un foro', from: 5, to: 3, tag: 'FORO' },
              { label: 'Agencia de alquiler', from: 6, to: 4, tag: 'CERCA' },
            ]}
          />

          <h2 id="language">El idioma: la parte que afecta a Mallorca</h2>
          <p>RESONEO informa de un twiddler llamado ULP, siglas de User Language Profile. Guarda los idiomas que lee cada usuario, con una probabilidad para cada uno. El efecto descrito es que alguien que lee dos idiomas puede recibir páginas en cualquiera de los dos. En Mallorca eso pesa más que en casi ningún sitio. A una alemana de Palma que lee español puede salirle tu página en español. Un turista que solo lee alemán necesita que exista una página en alemán. Si no la hay, no hay nada que enseñarle.</p>
          <p>Lo que Google sí documenta es hreflang. Estas etiquetas le dicen a Google qué página es la versión en alemán, en inglés o en español del mismo contenido. <a href="https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es" target="_blank" rel="noopener noreferrer">La guía de Google sobre versiones localizadas</a> pone de ejemplo justo este mercado: de-ES, «contenido en alemán para usuarios que estén en España». Google solo puede elegir entre las versiones que existen. Si tu web solo está en español, no hay nada que cambiar.</p>
          <HreflangShot lang="es" alt='Documentación de Google Search Central con ejemplos de hreflang: de para contenido en alemán independientemente de la región, en-GB para contenido en inglés dirigido a usuarios del Reino Unido y, resaltado, de-ES para contenido en alemán para usuarios que estén en España' caption={<>Los propios ejemplos de hreflang de Google incluyen el caso de Mallorca. Captura de <a href="https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es" target="_blank" rel="noopener noreferrer">Google Search Central</a>, 12 de noviembre de 2026. El resaltado es nuestro.</>} />
          <p>La misma documentación hace dos advertencias. No redirijas a las visitas al idioma que crees que hablan. <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=es" target="_blank" rel="noopener noreferrer">Google lo explica así</a>: «Inferir la ubicación a través de las direcciones IP es difícil y, por lo general, poco preciso». Además, las redirecciones automáticas pueden impedir que Google vea tus otras versiones. Pon un selector de idioma visible en cada página. La traducción automática es otro tema. Una página en alemán que suena a traducción le dice a un cliente alemán que no se escribió para él.</p>
          <p>Nuestro propio seguimiento de posiciones muestra lo flojo que puede ser el vínculo entre las etiquetas y el resultado. El 9 de noviembre de 2026, nuestra consulta semanal se hizo desde España con la interfaz de Google en inglés. Encontró pmax.online ocho veces para palabras clave en inglés. Seis de esos resultados eran nuestras páginas en español, uno la portada en alemán y solo uno la página en inglés. Nuestras etiquetas hreflang estaban puestas y eran correctas. Las consultas en alemán y en español de esa misma ronda devolvieron todas páginas en el idioma correcto. Hacemos este seguimiento con CrunchJunkie, una herramienta que también desarrollamos nosotros.</p>
          <LanguageCheckFigure
            rows={[{ label: 'Interfaz en inglés', ...LANGUAGE_CHECK_9_NOV[0] }, { label: 'Interfaz en alemán', ...LANGUAGE_CHECK_9_NOV[1] }, { label: 'Interfaz en español', ...LANGUAGE_CHECK_9_NOV[2] }]}
            legend={['PÁGINA EN EL IDIOMA DE LA INTERFAZ', 'PÁGINA EN OTRO IDIOMA']}
            ariaLabel='Consulta de posiciones del 9 de noviembre de 2026 desde España. Interfaz en inglés: 8 resultados, 6 páginas en español, 1 portada en alemán y 1 página en inglés. Interfaz en alemán: 2 resultados, ambos páginas en alemán. Interfaz en español: 5 resultados, todos páginas en español.'
            caption='Nuestra consulta semanal de posiciones de pmax.online del 9 de noviembre de 2026: Google, búsqueda desde España, sin sesión, ordenador y móvil, 34 palabras clave. Cada cuadrado es una posición en la que apareció la web, marcado con el idioma de la página que mostró Google.'
          />
          <p>Una sola medición en una sola web demuestra poco, y una consulta sin sesión no tiene perfil de idioma. Pero enseña lo que un informe de posiciones esconde. La posición puede parecer buena mientras la página está en el idioma equivocado.</p>
          <h3 id="update-25-november">Actualización, 25 de noviembre de 2026: una palabra clave, tres idiomas</h3>
          <p>Después de publicar el artículo, el 16 y el 23 de noviembre consultamos ocho palabras clave en los tres idiomas de interfaz: siete sobre Mallorca y «performance max agency» como control. Mismo país, misma herramienta, sin sesión, ordenador y móvil. Donde mejor se ve el efecto es en la palabra de control. A 23 de noviembre:</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>Interfaz</th><th>Ordenador</th><th>Móvil</th></tr></thead>
              <tbody><tr><td>Inglés</td><td>puesto 46, página de servicios en español</td><td>puesto 30, portada</td></tr><tr><td>Alemán</td><td>fuera de los primeros 78</td><td>puesto 2, portada (una semana antes, puesto 30)</td></tr><tr><td>Español</td><td>fuera de los primeros 86</td><td>fuera de los primeros 83</td></tr></tbody>
            </table>
          </div>
          <p>Una palabra clave, un país, una misma mañana y tres respuestas distintas. Lo único que cambiaba era el idioma en que estaba configurado Google. Las siete palabras sobre Mallorca dieron muy pocos resultados para comparar bien los idiomas, así que no están en la tabla.</p>
          <p>Dos salvedades. La <a href="https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc" target="_blank" rel="noopener noreferrer">actualización principal de Google de noviembre de 2026</a> se desplegó del 10 al 24 de noviembre, así que las dos consultas caen dentro, y puede explicar parte del movimiento. Además, cada consulta es una sola muestra. Google puede responder de forma distinta a la misma búsqueda con minutos de diferencia. Las cifras ilustran el mecanismo. No lo miden.</p>

          <h2 id="location">La ubicación y tu Perfil de Empresa</h2>
          <p>RESONEO informa de un twiddler llamado Nearby. Mide lo cerca que está cada resultado de la persona que busca, y un negocio cercano puede ganar puestos. Google reconoce el principio sin rodeos. <a href="https://support.google.com/business/answer/7091?hl=es" target="_blank" rel="noopener noreferrer">Su página de ayuda sobre el posicionamiento local</a> dice: «Los resultados locales se basan principalmente en la relevancia, la distancia y la popularidad». Si alguien no comparte su ubicación, Google usa lo que sabe de ella.</p>
          <p>En una isla, la distancia cambia el resultado enseguida. Un visitante en Palma y una vecina de Pollença están a casi una hora en coche. No ven los mismos resultados locales para «electricista» o «alquiler de barcos». Tu web sola no lo resuelve. Tu Perfil de Empresa en Google le dice a Google dónde estás y qué zonas atiendes. Mantén al día las categorías, el horario y la zona de servicio. Responde a cada reseña en el idioma en que se escribió. Un cliente alemán que lee tus respuestas en alemán sabe que también le vas a entender por teléfono.</p>

          <h2 id="forums-deals-specialists">Foros, ofertas y especialistas</h2>
          <p>RESONEO informa de twiddlers propios para foros, ofertas y tiendas especializadas. Según RESONEO, un debate, una página de ofertas o un especialista pueden adelantar a una página que puntuó mejor. Google añadió en 2022 un <a href="https://blog.google/products-and-platforms/products/search/google-search-discussions-forums-news/" target="_blank" rel="noopener noreferrer">bloque de debates y foros</a> a sus resultados, así que parte de esto ya se ve en muchas búsquedas.</p>
          <p>Para un negocio en Mallorca, eso significa que la lista que ven tus clientes incluye sitios que no controlas. Hilos de Reddit, foros de Tripadvisor y los grandes portales de tu sector compiten por el mismo espacio. No puedes superarlos a todos, pero sí puedes estar presente con honestidad. Responde como quien eres, con tu nombre, sin convertir cada respuesta en un anuncio. Mantén completas y al día tus fichas en los portales. Estar ahí forma parte de que te encuentren.</p>

          <h2 id="freshness">Contenido reciente sin trucos</h2>
          <p>Google tiene <a href="https://developers.google.com/search/docs/appearance/ranking-systems-guide?hl=es" target="_blank" rel="noopener noreferrer">sistemas que priorizan el contenido reciente</a> en las búsquedas donde la gente lo espera. RESONEO informa de un twiddler de actualidad que lee las fechas de una página y la fecha que Google estima para su contenido. Una actualización real, con fecha visible, puede adelantar a una página más antigua.</p>
          <p>Cambiar la fecha sin cambiar la página es otra cosa. <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=es" target="_blank" rel="noopener noreferrer">La guía de Google sobre contenido útil</a> pregunta: «¿Cambias la fecha de las páginas para que parezca que están actualizadas cuando el contenido no ha cambiado de forma sustancial?». Google lo trata como una señal de alarma. Actualiza una página cuando algo haya cambiado: precios, horarios, la temporada o las normas del alquiler vacacional. Después muestra la fecha con claridad, con la etiqueta «Última actualización», como <a href="https://developers.google.com/search/docs/appearance/publication-dates?hl=es" target="_blank" rel="noopener noreferrer">recomienda Google</a>.</p>

          <h2 id="rank-reports">Cómo leer ahora tu informe de posiciones</h2>
          <p>Una herramienta de seguimiento busca desde un lugar, en un idioma, sin sesión y sin historial. Eso es justo lo que la hace útil. Te da una medición neutral que puedes comparar semana a semana. No es lo que ve ningún cliente en concreto.</p>
          <p>Por eso conviene leerla como una tendencia. Sigue cada mercado por idioma: palabras clave en alemán con la interfaz en alemán, en inglés con inglés y en español con español. Mira semanas, no días sueltos. Que una página suba o baje un par de puestos un martes significa muy poco. Comprueba qué página aparece, no solo en qué posición. Nuestras páginas en español saliendo en búsquedas en inglés parecerían normales en una columna de posiciones.</p>
          <p>Search Console es la otra mitad. Filtra por país y por consulta y verás qué página recibió de verdad las impresiones y los clics. Cuando las dos fuentes no coinciden, Search Console está más cerca de tus clientes.</p>
          <p>Hay una parte de la segunda pasada que ninguna herramienta puede ver. El historial personal y los ajustes «For you» actúan sobre los resultados de cada usuario con sesión iniciada. Lo mismo pasa con las <a href="https://blog.google/products-and-platforms/products/search/preferred-sources/" target="_blank" rel="noopener noreferrer">fuentes preferidas</a>, con las que cada usuario elige los medios que quiere ver más en las noticias destacadas. Desde fuera nadie lo ve. RESONEO informa también de que el plan de búsquedas del <a href="https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/" target="_blank" rel="noopener noreferrer">fan-out del Modo IA</a> llega a esta segunda pasada. Es algo que informa, no que demuestre.</p>
          <p>Si quieres ayuda para seguir tus posiciones por idioma o para revisar el hreflang de tu web, eso forma parte de nuestro <a href="/es/agencia-seo-mallorca/">trabajo de SEO en Mallorca</a>. Sobre publicidad en la isla, tienes nuestro artículo sobre <a href="/es/blog/google-ads-mallorca/">Google Ads en Mallorca</a>.</p>

          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=google-ranking-not-what-customers-see">cuéntanos un poco tu situación</a> y te respondemos en un día laborable. La primera conversación son 30 minutos, invita la casa.</p>
        </>
      ),
    },
    'google-ads-learning-phase-black-friday-2026': {
      seoTitle: 'Fase de aprendizaje Google Ads y Black Friday 2026 | pmax',
      toc: ['Lo que dijo Google exactamente', 'Qué reinicia el aprendizaje y qué no', 'Qué hacer antes del Black Friday', '4 de diciembre: las nuevas campañas PMax usan las imágenes de tu web', 'Las próximas seis semanas, en orden', 'Preguntas frecuentes', 'Fuentes'],
      faqs: [
        { q: '¿Cambiar el ROAS objetivo o el CPA objetivo reinicia la fase de aprendizaje en Google Ads?', a: 'No. Según la página de ayuda de Google sobre el periodo de aprendizaje, los cambios en los presupuestos, los objetivos, las creatividades o la segmentación nunca eliminan el historial de datos ni activan el estado "Aprendiendo". Tal Akabas, product manager de Google Ads, lo confirmó para las campañas ya en marcha en el podcast Ads Decoded el 15 de octubre de 2026. El nuevo objetivo se aplica desde la siguiente subasta; el rendimiento tarda entre uno y dos ciclos de conversión en estabilizarse.' },
        { q: '¿Qué activa la fase de aprendizaje en Google Ads?', a: 'Google señala tres causas: una estrategia de puja nueva o reactivada, campañas o palabras clave que se añaden a una estrategia de puja o se quitan de ella, y un cambio importante en los objetivos o acciones de conversión. Una campaña completamente nueva también muestra el estado, porque todavía no tiene historial propio.' },
        { q: '¿Cuánto dura la fase de aprendizaje en Google Ads?', a: 'El estado "Aprendiendo" nunca dura más de 7 días, según Google. El rendimiento tarda más: Smart Bidding suele converger con un objetivo nuevo en un plazo de entre 1 y 2 ciclos de conversión. Google recomienda evaluar un cambio durante 2 ciclos de conversión o un periodo de 2 semanas, lo que sea más largo.' },
        { q: '¿La extracción de imágenes está activada por defecto en Performance Max?', a: 'Desde el 4 de diciembre de 2026, sí, en las campañas nuevas. La extracción de imágenes viene activada por defecto en toda campaña de Performance Max creada a partir de esa fecha, en la interfaz de Google Ads, en Google Ads Editor y en la API, aunque los recursos de imagen dinámica estén desactivados a nivel de cuenta. Las campañas existentes conservan su configuración.' },
        { q: '¿Cómo evito que Performance Max use imágenes de mi web?', a: 'Decide campaña por campaña. Con la API de Google Ads, pon GENERATE_IMAGE_EXTRACTION en OPTED_OUT dentro de asset_automation_settings al crear la campaña. En la interfaz, revisa la opción de imágenes de la página de destino en cada nueva campaña de Performance Max antes de publicarla, porque desde el 4 de diciembre el ajuste de recursos de imagen dinámica de la cuenta ya no decide por las campañas nuevas.' },
      ],
      prose: (
        <>
          <p>Si cambias el objetivo o el presupuesto de una campaña de Google Ads que ya está en marcha, no vuelve a una fase de aprendizaje. Lo dijo Tal Akabas, de Google, en el podcast Ads Decoded el 15 de octubre de 2026, y la página de ayuda de Google sobre el periodo de aprendizaje ya lo dice por escrito. Hay dos tipos de cambios que sí la activan: todo lo nuevo y todo lo que cambia aquello para lo que optimiza la campaña.</p>
          <p>Un segundo cambio llega cuatro días después del Cyber Monday. Desde el 4 de diciembre de 2026, toda campaña nueva de Performance Max toma por defecto imágenes de tus páginas de destino, incluso en cuentas que tienen desactivadas las imágenes dinámicas. Juntando las dos cosas, el plan para las próximas seis semanas es corto: ajusta lo que ya funciona y revisa qué activa por su cuenta todo lo nuevo.</p>
          <DateTimeline
            ariaLabel="Línea de tiempo: 15 de octubre, Google confirma que los cambios de objetivo y presupuesto no reinician el aprendizaje; 27 de noviembre, Black Friday; 30 de noviembre, Cyber Monday; 4 de diciembre, extracción de imágenes activada por defecto en las nuevas campañas de Performance Max"
            caption="Cuatro fechas para el final de 2026. Todo lo anterior al 4 de diciembre va de ajustar campañas que ya funcionan; todo lo posterior afecta a las campañas que crees."
            items={[
              { date: '15 OCT', label: 'Google: objetivos y\npresupuestos no reinician\nel aprendizaje' },
              { date: '27 NOV', label: 'Black Friday', accent: true },
              { date: '30 NOV', label: 'Cyber Monday', accent: true },
              { date: '4 DIC', label: 'Nuevas campañas PMax:\nextracción de imágenes\nactivada por defecto' },
            ]}
          />

          <h2 id="what-google-said">Lo que dijo Google exactamente</h2>
          <p>La pregunta salió en <a href="https://www.youtube.com/watch?v=HaoMqRGlmp8" target="_blank" rel="noopener noreferrer">el episodio de Ads Decoded del 15 de octubre</a>, el podcast de Google para anunciantes, presentado por la Ads Product Liaison Ginny Marvin. Akabas, product manager de Google Ads, habló de «mucha desinformación» sobre el periodo de aprendizaje y respondió sin rodeos (traducido del inglés):</p>
          <blockquote>«Cuando cambias el objetivo de una campaña existente y estable, cuando cambias tu objetivo o tu presupuesto, en realidad no hay un periodo de aprendizaje. El sistema de Google Ads escala las pujas en proporción directa a los cambios de objetivo.»</blockquote>
          <p>Su razón: Google ya tiene simulaciones de puja y presupuesto de la campaña, que él llamó «landscapes», construidas a partir de su historial de subastas. Un objetivo nuevo es un punto nuevo en una curva que el sistema ya conoce. En una campaña completamente nueva, en cambio, «puede producirse algo de periodo de aprendizaje», porque no hay historial propio desde el que escalar.</p>
          <p>Por escrito, Google es más preciso que en el podcast. <a href="https://support.google.com/google-ads/answer/13020501?hl=es" target="_blank" rel="noopener noreferrer">La página de ayuda de Google sobre el periodo de aprendizaje</a> recoge tres causas del estado "Aprendiendo": una estrategia nueva, un cambio en la composición y un cambio de objetivo. Y añade: «Los cambios en los presupuestos, los objetivos, las creatividades o la configuración de la segmentación (como los ajustes de ubicación, audiencia o idioma) nunca eliminan el historial de datos ni activan el estado "Aprendiendo".»</p>
          <p>Otras dos frases de la misma página importan más que la etiqueta. El estado "Aprendiendo" nunca dura más de 7 días. El rendimiento tarda más: según Google, Smart Bidding «suele converger con tu nuevo objetivo en un plazo de entre 1 y 2 ciclos de conversión», y un cambio debe evaluarse durante 2 ciclos de conversión o un periodo de 2 semanas, lo que sea más largo. La etiqueta te dice que la configuración ha cambiado. El ciclo de conversión te dice cuándo puedes leer el resultado.</p>

          <h2 id="what-restarts-learning">Qué reinicia el aprendizaje y qué no</h2>
          <p>Esta es la página de ayuda de Google en forma de tabla, con lo que añadió Akabas sobre las campañas nuevas.</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr><th>Cambio</th><th>Estado "Aprendiendo"</th><th>Qué significa</th></tr>
              </thead>
              <tbody>
                <tr><td>CPA o ROAS objetivo</td><td>No</td><td>Se aplica desde la siguiente subasta. El rendimiento se acerca al nuevo objetivo en uno o dos ciclos de conversión.</td></tr>
                <tr><td>Presupuesto</td><td>No</td><td>Se aplica de inmediato.</td></tr>
                <tr><td>Anuncios e imágenes</td><td>No</td><td>El historial se mantiene.</td></tr>
                <tr><td>Ubicación, audiencia, idioma</td><td>No</td><td>El historial se mantiene.</td></tr>
                <tr><td>Estrategia de puja nueva</td><td>Sí, hasta 7 días</td><td>También al reactivar una estrategia o aplicar una nueva estrategia de cartera.</td></tr>
                <tr><td>Composición</td><td>Sí, hasta 7 días</td><td>Campañas, grupos de anuncios o palabras clave que se añaden a una estrategia de puja o se quitan de ella.</td></tr>
                <tr><td>Objetivos de conversión</td><td>Sí, si el cambio es importante</td><td>La campaña pasa a optimizar para otra cosa.</td></tr>
                <tr><td>Campaña nueva</td><td>Sí</td><td>Sin historial propio, aunque Smart Bidding usa datos de conversión del resto de la cuenta.</td></tr>
              </tbody>
            </table>
          </div>
          <p>Hay un límite que nadie en Google ha cuantificado: Akabas no dijo a partir de qué tamaño un cambio de objetivo deja de ser un simple escalado proporcional. Pasar un ROAS objetivo de 400 % a 350 % es un ajuste. Un salto de 400 % a 150 % yo lo trataría más bien como una estrategia nueva, diga lo que diga la columna de estado, y le daría el mismo cuidado.</p>

          <h2 id="before-black-friday">Qué hacer antes del Black Friday</h2>
          <p>Este año el Black Friday cae el 27 de noviembre y el Cyber Monday el 30. Desde finales de octubre quedan cuatro semanas. Con un ciclo de conversión de una semana, da para un cambio por campaña que todavía puedas evaluar antes de la venta, no para tres.</p>
          <ol>
            <li>Corrige ahora los objetivos que estén mal. Desde <a href="/es/blog/performance-max-bidding-change-august-2026/">el cambio de pujas del 17 de agosto</a>, las campañas limitadas por presupuesto se ajustan mucho al objetivo que fijas, y Google advierte: «Google no ajustará automáticamente los objetivos de puja ni los presupuestos». Si un objetivo ya no refleja lo que quieres pagar en el pico, cámbialo esta semana y no en la semana de la venta.</li>
            <li>Cambia cada objetivo una sola vez por ciclo de conversión. La propia Google recomienda evitar varios cambios de objetivo en un mismo ciclo, salvo que sea realmente necesario para tu negocio. Si mueves un objetivo el lunes y otra vez el miércoles, ya no sabrás qué cambio hizo qué.</li>
            <li>Usa el presupuesto para los días punta y los objetivos para las semanas de alrededor. Una subida de presupuesto se aplica al momento y no reinicia nada, así que es la palanca adecuada para el 27 al 30 de noviembre. Un objetivo es una decisión sobre eficiencia y necesita un ciclo de conversión para notarse.</li>
            <li>Ajusta una campaña que funciona en lugar de crear otra para la venta. Una campaña nueva empieza sin historial propio. El consejo de Akabas para las campañas nuevas de temporada fue lanzarlas «un par de días» antes de la promoción. Si tu ciclo de conversión es más largo, yo le daría a una campaña nueva al menos un ciclo completo.</li>
            <li>Lee el ciclo de conversión, no la etiqueta. El estado "Aprendiendo" indica que la configuración ha cambiado. No indica que el rendimiento haya empeorado, y que no aparezca no significa que un cambio haya funcionado. Evalúa cada cambio tras 2 ciclos de conversión o 2 semanas, lo que sea más largo.</li>
          </ol>
          <p>Si quieres un objetivo más flexible solo para los días de venta, Google tiene una herramienta para eso. Según Google, el <a href="https://business.google.com/in/accelerate/announcements/bidding-and-budgeting-updates-to-scale-your-growth/" target="_blank" rel="noopener noreferrer">modo promoción</a> permite fijar cambios temporales en la tolerancia del ROAS y añadir presupuesto diario extra en los periodos punta, en campañas de búsqueda y de Performance Max. Salió en beta en junio, y Akabas dijo en octubre que se estaba ampliando, con la reserva «creo que esta semana». Comprueba si está en tu cuenta antes de contar con él.</p>

          <h2 id="image-extraction">4 de diciembre: las nuevas campañas PMax usan las imágenes de tu web</h2>
          <p>El segundo cambio lo anunció <a href="https://ads-developers.googleblog.com/2026/10/upcoming-changes-to-image-extraction-in.html" target="_blank" rel="noopener noreferrer">el equipo de la API de Google Ads el 21 de octubre</a>, pero se aplica en todas partes. Desde el 4 de diciembre de 2026, la extracción de imágenes viene activada por defecto en toda campaña nueva de Performance Max, tanto si la creas en la interfaz de Google Ads como en Google Ads Editor o con la API. Google analiza entonces tus páginas de destino en busca de imágenes de alta resolución y las usa como recursos de anuncio en la búsqueda, YouTube, Display, Discover, Gmail y Maps.</p>
          <p>Dos detalles hacen que esto sea más que un cambio de configuración por defecto. El nuevo ajuste a nivel de campaña se aplica, según Google, aunque los recursos de imagen dinámica estén desactivados a nivel de cuenta; hasta ahora, una campaña sin ajuste propio heredaba la decisión de la cuenta. Y las campañas existentes conservan su configuración, así que solo afecta a las campañas creadas desde el 4 de diciembre.</p>
          <p>Ahí está la clave. La mayoría de campañas de Black Friday estarán en marcha antes del 4 de diciembre. Las que se crean después son las de Navidad, la fecha límite de pedidos y las rebajas de enero, que suelen montarse deprisa y a partir de una plantilla, en cuentas que desactivaron las imágenes dinámicas a nivel de cuenta hace tiempo. Ese ajuste antiguo ya no las protege.</p>

          <h3>Qué revisar en tus páginas de destino</h3>
          <p>El anuncio de la API pide confirmar que tienes todos los derechos o permisos sobre las imágenes de tus páginas de destino y que permites a Google usarlas con fines publicitarios. <a href="https://support.google.com/google-ads/answer/10109688?hl=es" target="_blank" rel="noopener noreferrer">La página de ayuda de Google sobre los recursos de imagen dinámica</a> dice lo mismo: al activarlos, confirmas «que eres el propietario de todos los derechos legales de las imágenes». Una imagen autorizada para tu web no está automáticamente autorizada para anuncios. Repasa las páginas a las que van a llevar tus nuevas campañas y busca:</p>
          <ul>
            <li>Fotos de stock con licencia para la web, pero no para publicidad.</li>
            <li>Fotos de empleados, modelos o clientes cuyo consentimiento cubre la web, pero no los anuncios.</li>
            <li>Logos de socios, certificados y sellos de prensa, que pueden acabar en un anuncio sin su contexto.</li>
            <li>Imágenes con precios, fechas u ofertas, que caducan al día siguiente de la venta.</li>
            <li>Creatividades de campañas antiguas que siguen en la página, pero ya no son verdad.</li>
          </ul>
          <p>Para los recursos de imagen dinámica en la búsqueda, Google indica que las imágenes extraídas pasan controles de calidad automáticos y manuales. Esos controles miran la calidad y la relevancia. No saben lo que dicen tus licencias.</p>

          <h3>Cómo controlarlo</h3>
          <p>En la interfaz, el ajuste a nivel de cuenta está en Campañas, Recursos, el icono de 3 puntos, Recursos automatizados a nivel de cuenta, de nuevo el icono de 3 puntos, Configuración avanzada, "Recursos de imagen dinámica". Desde el 4 de diciembre, ese interruptor ya no decide por las campañas nuevas de Performance Max, así que revisa la opción de imágenes de la página de destino en cada campaña nueva antes de publicarla.</p>
          <p>Si creas campañas con la API o con un script, añade el ajuste a la petición de creación antes del 4 de diciembre. Este es el ejemplo de Google:</p>
          <pre><code>{`{
  "name": "My Performance Max Campaign",
  "advertisingChannelType": "PERFORMANCE_MAX",
  "status": "PAUSED",
  "assetAutomationSettings": [
    {
      "assetAutomationType": "GENERATE_IMAGE_EXTRACTION",
      "assetAutomationStatus": "OPTED_OUT"
    }
  ]
}`}</code></pre>
          <p>Para ver cómo están configuradas tus campañas actuales, Google propone esta consulta:</p>
          <pre><code>{`SELECT
  campaign.id,
  campaign.name,
  campaign.asset_automation_settings
FROM campaign
WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX'`}</code></pre>
          <p>Una campaña sin entrada para <code>GENERATE_IMAGE_EXTRACTION</code> sigue el ajuste a nivel de cuenta. Una trampa al modificar campañas existentes: <code>asset_automation_settings</code> es un campo repetido, y según Google los ajustes nuevos sustituyen toda la lista en lugar de combinarse con ella. Incluye todos los demás ajustes de automatización que quieras conservar, como la automatización de recursos de texto, o los desactivarás sin querer.</p>

          <h2 id="next-six-weeks">Las próximas seis semanas, en orden</h2>
          <ul>
            <li>Esta semana: revisa los objetivos de las campañas en marcha y cambia los que estén mal. Un cambio por campaña y ciclo de conversión.</li>
            <li>Antes de la venta: lanza cualquier campaña nueva de rebajas al menos un par de días antes, como sugiere Google, o un ciclo de conversión antes si el tuyo es más largo.</li>
            <li>Del 27 al 30 de noviembre: usa el presupuesto para los días punta. No deshagas un cambio por una etiqueta de estado.</li>
            <li>Antes del 4 de diciembre: añade el ajuste de extracción de imágenes a todas tus plantillas de campaña, scripts e integraciones con la API.</li>
            <li>Desde el 4 de diciembre: revisa la extracción de imágenes en cada campaña nueva de Performance Max antes de lanzarla, y también las páginas de destino que hay detrás.</li>
          </ul>
          <p>Si quieres que alguien revise tus objetivos antes de la venta, para eso está nuestro <a href="/es/services/google-ads/">servicio de Google Ads</a>. También explicamos <a href="/es/blog/performance-max-2026/">los ajustes de Performance Max que cambiamos primero</a>, que siguen siendo válidos.</p>

          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=google-ads-learning-phase">cuéntanos un poco tu situación</a> y te respondemos en un día laborable. La primera conversación son 30 minutos, invita la casa.</p>
        </>
      ),
    },
    'ai-visibility-tool-free-trial': {
      toc: ['Decide qué estás probando', 'Antes del primer día', 'Lo que 7 días pueden y no pueden decirte', 'Seis comprobaciones para cada herramienta', 'Las pruebas gratuitas, de un vistazo', 'La prueba de CrunchJunkie, sin adornos', 'Cuando termina la prueba', 'Preguntas frecuentes'],
      faqs: esFreeTrialFaqs,
      prose: (
        <>
          <p>Si preguntas a Claude o a Gemini qué herramientas de seguimiento de visibilidad en IA tienen prueba gratuita, ninguno responde de memoria. Los dos buscan antes en la web. Seguimos esa pregunta en CrunchJunkie, que registra las búsquedas que hace un motor antes de responder. En los 30 días hasta el 22 de octubre de 2026, Claude y Gemini la respondieron 12 veces, y 11 de esas respuestas buscaron «AI visibility tracking tools free trial». Las demás búsquedas eran variantes: unas añadían un año, la palabra «pricing» o el nombre de un proveedor, y otras usaban términos como «GEO», «LLM visibility» o «Generative Engine Optimization». La pregunta estaba en inglés, y las búsquedas también.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/ai-fanout-searches-free-trial.webp" alt="Búsquedas que hicieron Claude y Gemini antes de responder a «Which AI visibility tracking tools have a free trial?»: «AI visibility tracking tools free trial» (12×), «GEO tracking tools AI search free trial» (2×), y una vez cada una «Semrush AI visibility free trial», «best AI search visibility tools free trial 2026 Profound Peec AI Otterly» y otras ocho parecidas (CrunchJunkie, 30 días hasta el 22 de octubre de 2026)" width={1998} height={488} style={{ width: '100%', height: 'auto', borderRadius: 4, border: '1px solid #e8e8e8' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>Las búsquedas que hicieron Claude y Gemini antes de responder a «Which AI visibility tracking tools have a free trial?», recogidas palabra por palabra por CrunchJunkie en los 30 días hasta el 22 de octubre de 2026. El recuento de 12× incluye también una respuesta a nuestra versión en alemán de la pregunta.</figcaption>
          </figure>
          <p>Las respuestas que construyeron con esas búsquedas no coinciden. Una dio a Otterly.AI 7 días de prueba y otra, 14. Peec AI recibió 7 días en una respuesta y 14 días con tarjeta en otra. Las seis respuestas de Claude recomendaban comprobar las condiciones en la web de cada proveedor.</p>
          <p>Es un buen consejo, y cuesta más seguirlo de lo que parece. El 22 de octubre, el centro de ayuda de Otterly decía 7 días sin tarjeta. Su página de inicio decía las dos cosas: el botón ponía «Start Your Free 14-Day Trial» y una FAQ más abajo hablaba de 7 días. Las dos respuestas tenían fuente. La página de precios de Peec AI tiene un botón «Start free trial» y no dice nada ni de la duración ni de la tarjeta. Los 7 días y el «no credit card» aparecen en una de sus páginas comparativas. Una respuesta buscó «Semrush AI visibility free trial». Según la propia base de conocimiento de Semrush, el AI Visibility Toolkit no tiene prueba gratuita.</p>
          <p>Así que revisa las condiciones en la página del propio proveedor y planifica la prueba antes de que empiece a correr el reloj. De esa planificación trata el resto del artículo.</p>
          <p>Una aclaración antes de seguir: los datos de arriba salen de CrunchJunkie. Philipp Enders, que dirige pmax, es cofundador de la herramienta, y yo también trabajo en ella. Su prueba está en la tabla de más abajo, con sus límites y con las mismas reglas que las demás.</p>

          <h2 id="what-youre-testing">Decide qué estás probando</h2>
          <p>Una prueba corta mide muy poco de tu marca. Las respuestas de IA cambian de una ejecución a otra: haz la misma pregunta dos veces y puedes obtener otra lista de marcas. Una semana de datos sobre un puñado de prompts te da unas pocas respuestas por prompt. Con eso no sabes si tu visibilidad es buena, y mucho menos si está mejorando.</p>
          <p>Lo que sí puede decirte una prueba es si la herramienta merece la pena. Ves qué guarda y qué te muestra, y puedes calcular cuánto costaría con el número de prompts que de verdad vas a seguir. Prueba la herramienta, no tu posición.</p>
          <p>Antes del primer día, apunta tres o cuatro cosas que la herramienta tiene que hacer. Las mías suelen ser estas:</p>
          <ul>
            <li>Guarda el texto completo de la respuesta, no solo un sí o un no por marca.</li>
            <li>Muestra las fuentes citadas por separado de las menciones de marca.</li>
            <li>Indica en cuántas respuestas se basa cada porcentaje.</li>
            <li>Puedo calcular el coste mensual con mi número real de prompts, en los motores que necesito.</li>
          </ul>
          <p>Si una herramienta falla en uno de estos puntos el segundo día, tienes la respuesta cinco días antes.</p>

          <h2 id="before-day-one">Antes del primer día</h2>
          <p>Si la prueba pide tarjeta, ponte un recordatorio en el calendario dos días antes de que termine. La mayoría de proveedores no dice qué pasa el último día. De los de la tabla de más abajo que sí lo dicen, Scrunch, Searchable y Nightwatch te pasan a un plan de pago si no cancelas, ZipTie y MaxAEO simplemente se detienen, y CrunchJunkie no cobra nada si cancelas antes del día 14. Con el recordatorio decides tú, y no te enteras por el extracto del banco.</p>
          <p>Después, elige los prompts. Quédate con 10 a 20 preguntas que de verdad pondrías en un informe: las que escribe un comprador cuando compara opciones en tu categoría. Separa en otro grupo los prompts de marca, del tipo «¿[tu marca] es buena?». Muestran cómo te describen los motores, que no es lo mismo que si te recomiendan, y mezclados con el resto hacen que tus números parezcan mejores de lo que son.</p>
          <p>Profound es la excepción: su prueba te da un conjunto de prompts elegido para tu sector, y no puedes cambiarlo.</p>
          <p>Añade de tres a cinco competidores, mejor si son los que ya te quitan clientes. Una cifra de visibilidad solo de tu marca no tiene con qué compararse.</p>
          <p>Hazlo todo en la primera hora. En una prueba de 7 días, una lista de prompts que terminas el tercer día te ha costado casi la mitad de la prueba.</p>

          <h2 id="what-a-week-shows">Lo que 7 días pueden y no pueden decirte</h2>
          <p>Haz las cuentas antes de empezar. Imagina que sigues 10 prompts en 4 motores y que la herramienta escanea una vez por semana. Una prueba de 7 días te da entonces uno o dos escaneos. Dos escaneos son 80 respuestas en total, y solo 2 por prompt y motor.</p>
          <p>Dos respuestas por prompt bastan para ver qué motores mencionan siquiera las marcas de tu categoría y qué fuentes citan. También te permiten comprobar si la herramienta lo registra todo bien. Para leer una tendencia no bastan. Si tu marca sale en una de dos respuestas de Gemini, las dos siguientes pueden mostrarla dos veces o ninguna, y ninguno de los dos resultados significaría que algo ha cambiado.</p>
          <p>Los escaneos diarios cambian las cosas. La prueba de Profound lanza 50 prompts cada día durante 7 días en tres motores, lo que da 7 respuestas por prompt y motor. La prueba de CrunchJunkie también escanea a diario: 10 prompts con hasta 2 ejecuciones cada uno durante 14 días suman hasta 280 respuestas, solo en Perplexity. Es suficiente para ver cuánto se mueven las respuestas de un día a otro, algo que conviene saber antes de fiarte de cualquier cifra semanal.</p>
          <p>Aun así son dos semanas como mucho, y eso dice poco de hacia dónde va tu visibilidad en un trimestre. Usa la prueba para las preguntas que puede responder y deja la tendencia para los primeros meses de pago.</p>

          <h2 id="checks">Seis comprobaciones para cada herramienta</h2>
          <p>Haz las mismas seis comprobaciones en cada herramienta que pruebes, y en el mismo orden, para comparar lo mismo con lo mismo.</p>
          <ol>
            <li>¿Puedes abrir el texto real de la respuesta? Una herramienta que solo muestra «mencionada: sí» no te deja comprobar qué dijo el motor ni en qué parte de la respuesta apareció tu marca.</li>
            <li>¿Muestra las fuentes citadas por separado de las menciones de marca? Que te citen y que te nombren son <a href="/es/blog/ki-sichtbarkeit-ai-visibility/">problemas distintos</a>. Un motor puede citar tu artículo del blog y recomendar a un competidor en la misma respuesta.</li>
            <li>¿Muestra las búsquedas que hizo el motor? Son las consultas en las que tus páginas tienen que posicionar si quieres entrar en la respuesta, como la lista del principio de este artículo. Cómo funciona eso en ChatGPT lo explicamos en <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">nuestra guía para que ChatGPT te recomiende</a>.</li>
            <li>¿Aparece el número de respuestas junto a cada porcentaje? Un 40&thinsp;% de visibilidad sobre 5 respuestas y un 40&thinsp;% sobre 500 son hallazgos muy distintos.</li>
            <li>¿Qué motores funcionan durante la prueba, y son los del plan que comprarías? Una prueba con tres motores no te dice nada del cuarto, el que usan tus clientes. La mayoría de proveedores no lo aclara: de las 19 pruebas de la tabla de más abajo, solo seis nombran los motores que incluyen, y una de esas seis es la nuestra. Compruébalo el primer día, no el séptimo.</li>
            <li>¿Puedes exportar los datos o llevarlos a un informe? Si se quedan en el panel, alguien acabará copiando cifras a mano en diapositivas cada mes.</li>
          </ol>

          <h2 id="trial-terms">Las pruebas gratuitas, de un vistazo</h2>
          <p>Estas son las herramientas que nombraron las respuestas de IA para esta pregunta, más otros trackers que anuncian una prueba, con lo que decían las páginas de cada proveedor el 22 de octubre de 2026. CrunchJunkie va primero porque es nuestra. Cuando una página no dice algo, la tabla lo indica en lugar de tomar prestada una cifra de una web de reseñas.</p>
          <TrialTermsTable
            head={['Herramienta', 'Prueba', 'Tarjeta', 'Motores en la prueba']}
            names={{ 'SE Ranking': 'SE Ranking (plataforma)' }}
            rows={[
              ['14 días', 'Sí, sin cobro antes del día 14', 'Perplexity sin coste; los demás con tus propias claves de API'],
              ['14 días', 'No', 'No consta en la página'],
              ['14 días', 'No', 'No consta en la página'],
              ['14 días', 'Sí, se cobra el día siguiente al fin de la prueba', 'ChatGPT, Google AI Overviews, Perplexity'],
              ['14 días (planes semanales)', 'Sí, método de pago', 'No consta en la página'],
              ['10 días', 'No consta en la página', 'No consta en la página'],
              ['7 días', 'No', 'No consta en la página'],
              ['7 días', 'No', 'Los ocho que cubre'],
              ['7 días', 'No', 'ChatGPT, Google AI Overviews, Microsoft Copilot'],
              ['7 días (plan Core)', 'Sí según su FAQ; su página de precios dice lo contrario', 'ChatGPT, Perplexity, Google AI Overviews, Copilot'],
              ['7 días (plan Trial)', 'No consta en la página', 'ChatGPT, Gemini, Google AI Overviews'],
              ['7 días (Pro)', 'No consta en la página', 'No consta en la página'],
              ['7 días', 'Sí, sin cobro durante la prueba', 'No los nombra; el plan elegido completo'],
              ['7 días', 'No', 'No consta en la página'],
              ['7 días', 'No consta en la página', 'No consta en la página'],
              ['7 días (Essential, Professional)', 'No consta en la página', 'No consta en la página'],
              ['7 días', 'No consta para la prueba', 'No consta en la página'],
              ['7 días (página de inicio)', 'No consta en la página', 'No consta en la página'],
              ['7 días, solo en una página comparativa', 'No, solo en esa misma página', 'No consta en la página'],
              ['Ninguna', '—', '—'],
            ]}
          />
          <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px', color: '#949494' }}>Cada nombre enlaza a la página del proveedor de la que sale la fila, consultada el 22 de octubre de 2026. El botón de la página de inicio de Otterly dice 14 días, mientras que su centro de ayuda y una FAQ de esa misma página dicen 7; la tabla sigue al centro de ayuda. Según la FAQ de Scrunch, hace falta tarjeta y la prueba pasa a un plan de pago si no cancelas; su página de precios dice que no hace falta tarjeta. La página de precios de Peec AI no da condiciones de prueba. Según las condiciones de Searchable, la tarjeta se cobra automáticamente el día siguiente al fin de la prueba, y según la FAQ de Nightwatch te facturan si no cancelas en 14 días. La página de precios de DeepSmith dice que la duración y los límites de la prueba se indican al registrarse. Semrush ofrece pruebas de 7 días en la mayoría de sus toolkits, pero su base de conocimiento dice que el AI Visibility Toolkit no tiene.</p>
          <p>Las condiciones cambian a menudo, así que revisa la página del proveedor el día que te registres. Para los límites y los precios después de la prueba, <a href="https://tikitaka.digital/es/herramientas-ai-visibility-prueba-gratis/" target="_blank" rel="noopener noreferrer">revisamos las condiciones de prueba de todos los proveedores en una comparativa aparte</a>.</p>
          <h3>Lo que mostraban las páginas de los proveedores</h3>
          <p>Capturas del 22 de octubre de 2026, hechas desde España y recortadas a las condiciones de prueba. Los precios salen en euros porque es lo que estas webs muestran a quien las visita desde Europa.</p>
          <TrialScreenshots
            altPrefix="Captura de"
            captions={{
              nightwatch: 'página de precios, con «14-day free trial · No credit card required» bajo cada plan.',
              'se-ranking': 'página de precios, con «Start free 14-day trial» y «No credit card required».',
              searchable: 'página de precios, con «Try it free, 14 days» en Pro y Scale, e incluidos ChatGPT, Google AI Overviews y Perplexity.',
              'llm-pulse': 'página de inicio, con «14-day free trial» y «Cancel anytime».',
              'se-visible': 'página de precios: «explore SE Visible with a 10-day free trial».',
              otterly: 'página de precios, con planes pero sin condiciones de prueba. Los 7 días sin tarjeta figuran en su centro de ayuda.',
              maxaeo: 'página de inicio: «7-day free trial · no credit card».',
              ziptie: 'página de precios: 7 días gratis con 25 prompts diarios en ChatGPT, Google AI Overviews y Microsoft Copilot, sin tarjeta.',
              scrunch: 'página de precios: «Start 7-day free trial» en el plan Core, que cubre ChatGPT, Perplexity, Google AIO y Copilot.',
              profound: 'página de precios: un plan Trial gratuito con 50 prompts diarios durante 7 días en ChatGPT, Gemini y Google AI Overviews.',
              rankscale: 'página de precios: «Try Pro free for 7 days».',
              kime: 'página de precios, con «Try for free» en Explorer y Core. Los 7 días y la tarjeta se explican en su FAQ.',
              writesonic: 'página de inicio: «Start 7-Day Free Trial».',
              knowatoa: 'página de precios, con «Start free trial» pero sin duración. Los 7 días aparecen en su página de alta de la prueba.',
              promptwatch: 'página de precios: «Start 7-day free trial» en Essential y Professional; Business solo con demo.',
              llmrefs: 'sección de precios: «Start 7-day Free Trial» y «Cancel anytime».',
              deepsmith: 'página de inicio: «Start 7-day free trial».',
              peec: 'página de inicio, con un botón «Start Free Trial» y sin duración ni condiciones de tarjeta.',
            }}
          />

          <h2 id="crunchjunkie-trial">La prueba de CrunchJunkie, sin adornos</h2>
          <p>La prueba de CrunchJunkie dura 14 días. Necesitas una tarjeta para empezar, pero no se cobra nada antes del día 14, y si cancelas antes no pagas nada.</p>
          <p>Incluye todos los informes y funciones. Los escaneos de visibilidad corren en Perplexity con las claves de API de CrunchJunkie, así que no te cuestan nada. Para probar otros motores durante esos días, conectas tus propias claves de API. La prueba está limitada a 1 marca y 10 prompts, con hasta 2 ejecuciones por prompt, y los escaneos se lanzan a diario sin que tengas que hacer nada.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/crunchjunkie-pricing-trial-card.webp" alt="Tarjeta de precios de CrunchJunkie: 37 € al mes por 1 marca y 20 prompts revisados cada semana en cuatro motores, de los que 12 € son el software y 25 € los escaneos; la prueba de 14 días funciona en Perplexity sin coste" width={1042} height={1014} style={{ width: '100%', maxWidth: 521, height: 'auto', borderRadius: 4, border: '1px solid #e8e8e8' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>La tarjeta de precios de CrunchJunkie: 37&nbsp;&euro; al mes sin IVA por una marca y 20 prompts revisados cada semana en cuatro motores, de los que 12&nbsp;&euro; son el software y 25&nbsp;&euro; los escaneos.</figcaption>
          </figure>
          <p>Después de la prueba, todos los planes incluyen los diez motores: ChatGPT, Gemini, Claude, Perplexity, Grok, DeepSeek, Microsoft Copilot, Google AI Overviews, Google AI Mode y Meta AI. No hay tarifa por motor ni límite de prompts. Los escaneos se hacen con Managed AI, donde CrunchJunkie los ejecuta y los factura, o con tus propias claves al precio de cada proveedor. Los planes y los precios actuales están en la <a href="https://crunchjunkie.io/pricing" target="_blank" rel="noopener noreferrer">página de precios de CrunchJunkie</a>.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/crunchjunkie-plans-features-overview.webp" alt="Planes de CrunchJunkie: Solo 12 €, Starter 49 €, Pro 124 € y Agency 186 € al mes con facturación anual, y las funciones que incluye cada plan: los diez motores de IA sin tarifa por motor, sin límite de prompts, informes y conexiones ilimitados, y tus propias claves de API o Managed AI" width={1400} height={803} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 4, border: '1px solid #2d2d2d' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>Los planes de CrunchJunkie el 22 de octubre de 2026, con facturación anual y sin IVA. Los planes cambian en marcas y plazas de equipo; los cuatro incluyen los diez motores y no tienen límite de prompts.</figcaption>
          </figure>
          <p>La limitación hay que decirla claramente. Necesitas tarjeta para empezar, y los escaneos gratuitos cubren un solo motor. Probar ChatGPT, Claude o Gemini durante esos 14 días implica configurar tus propias claves de API. Con 10 prompts, es una buena prueba de la herramienta y una visión parcial de tu mercado.</p>

          <h2 id="when-the-trial-ends">Cuando termina la prueba</h2>
          <p>Recupera los criterios que apuntaste antes del primer día y marca cada uno como superado o no superado, antes de mirar el precio.</p>
          <p>Después compara precios, y hazlo bien. El precio que aparece en grande rara vez es el que pagas. Calcula el coste mensual con tu número real de prompts, en los motores que necesitas y con la frecuencia de escaneo que necesitas. Unas herramientas cobran por prompt, otras cobran aparte cada motor y otras cobran por dominio, así que el mismo trabajo puede salir muy distinto. Nuestra <a href="/es/blog/ai-visibility-tracking-tools-2026/">guía de herramientas de seguimiento de visibilidad en IA</a> muestra cómo suma cada modelo de precios.</p>
          <p>Si dos herramientas superan la prueba, quédate con la que te deja prever el coste con los prompts del año que viene, no solo con los de este mes.</p>

          <p>¿Quieres saber cómo aparece tu marca en la búsqueda con IA? <a href="/es/contact/?topic=geo-audit">Cuéntanos tu situación</a> &mdash; te respondemos en menos de un día hábil. La primera conversación: 30 minutos, sin coste.</p>
        </>
      ),
    },
    'how-to-test-ai-max': {
      toc: ['Tres formas en que una prueba de AI Max te engaña', 'Primero: ¿hay algo que descubrir?', 'Cinco reglas para una prueba limpia', 'Qué medir — y la métrica que nadie mira', 'Cómo leer el resultado', 'Cuándo tiene sentido ampliarlo', 'Preguntas frecuentes'],
      faqs: [
        { q: '¿Cuánto tiempo debe durar una prueba de AI Max?', a: 'Seis semanas como mínimo: unas dos semanas de arranque que excluyes de la evaluación y, después, al menos cuatro semanas de medición. Las pruebas más cortas miden sobre todo cuánto tardó la estrategia de puja en estabilizarse, no lo que hizo AI Max.' },
        { q: '¿AI Max tiene fase de aprendizaje y cuánto dura?', a: 'No en el sentido del estado "Aprendiendo": la página de ayuda de Google solo menciona como causas las estrategias de puja nuevas, los cambios en la composición y los cambios importantes de objetivo de conversión. Aun así, el cambio necesita tiempo. AI Max lleva la campaña a búsquedas para las que no tiene historial de conversiones, la propia guía de Google sobre experimentos de AI Max prevé un periodo de aprendizaje y un tiempo de arranque, y Smart Bidding tarda entre uno y dos ciclos de conversión en estabilizarse tras cualquier cambio. Cuenta con unas dos semanas antes de leer las cifras, tanto al activarlo como al desactivarlo.' },
        { q: '¿Puedo hacer un A/B de AI Max duplicando la campaña?', a: 'No. Dos campañas que pujan por las mismas búsquedas compiten entre sí en las mismas subastas, así que medirías la colisión y no AI Max. Usa el experimento de AI Max integrado, que divide el tráfico dentro de una misma campaña, o una comparación limpia antes/después con el resto de palancas congeladas.' },
        { q: '¿Qué diferencia hay entre AI Max y la concordancia amplia?', a: 'La concordancia amplia sigue partiendo de una palabra clave que has reservado y busca consultas alrededor. AI Max añade concordancia sin palabras clave: puede mostrarse en búsquedas que no coinciden con ninguna de tus palabras clave, deduciéndolas de tus anuncios, keywords y páginas de destino. La concordancia amplia amplía una palabra clave; AI Max amplía la campaña.' },
        { q: '¿Debería probar AI Max en una campaña de marca?', a: 'Normalmente no. Una campaña de marca apenas tiene volumen de búsqueda por descubrir, así que hay poco que ganar, mientras que el tráfico adicional puede alejar la estrategia de puja de la única consulta que sostiene la campaña. Empieza donde sí hay algo que encontrar: campañas genéricas con intención abierta.' },
      ],
      prose: (
        <>
          <p>Google informa de que los anunciantes que activan <a href="https://support.google.com/google-ads/answer/15910366?hl=es" target="_blank" rel="noopener noreferrer">AI Max para campañas de Search</a> suelen ver un 14 % más de conversiones o de valor de conversión con un CPA similar. Es una media de cuentas que decidieron activarlo. No es una previsión para tu cuenta, y la única forma de saber qué hace en la tuya es probarlo.</p>
          <p>El problema es que la mayoría de pruebas de AI Max responden a una pregunta distinta de la planteada. Miden el periodo de arranque, un cambio de presupuesto o una campaña compitiendo contra sí misma. Esto es un método, no un veredicto: cómo montar una prueba cuyo resultado signifique algo, y cómo leerla cuando llegue.</p>

          <h2 id="how-tests-lie">Tres formas en que una prueba de AI Max te engaña</h2>
          <p>Tres fallos explican casi todas las pruebas de AI Max sin conclusión que hemos visto:</p>
          <ol>
            <li><strong>El periodo de arranque queda dentro de la ventana de medición.</strong> Activar la concordancia de términos de búsqueda lleva la campaña a búsquedas para las que no tiene historial de conversiones. La página de ayuda de Google no lo incluye entre las causas del estado "Aprendiendo" (esas son las estrategias de puja nuevas, los cambios en la composición y los cambios importantes de objetivo), pero <a href="https://support.google.com/google-ads/answer/16450159?hl=es" target="_blank" rel="noopener noreferrer">la propia guía de Google sobre experimentos de AI Max</a> prevé igualmente un periodo de aprendizaje y un tiempo de arranque. Si tu periodo «después» empieza el día que lo activaste, la primera semana o dos describen sobre todo a un sistema recolocándose. Las campañas suelen verse peor durante ese tiempo: de ahí tantas historias de terror sobre AI Max que en realidad son capturas del periodo de arranque. Qué reinicia de verdad el aprendizaje lo explicamos en <a href="/es/blog/google-ads-fase-aprendizaje-black-friday-2026/">nuestro artículo sobre la fase de aprendizaje</a>.</li>
            <li><strong>Cambió algo más al mismo tiempo.</strong> Más presupuesto, un nuevo CPA objetivo, un pico estacional, una nueva página de destino. Cualquiera de ellos hace imposible la atribución, y la tentación de ajustar es mayor justo cuando la prueba baja.</li>
            <li><strong>El A/B son dos campañas peleándose.</strong> Duplicar una campaña suena riguroso y es la peor de las tres opciones: ambas entran en las mismas subastas por las mismas búsquedas, así que lo que mides es la colisión. Los propios <a href="https://support.google.com/google-ads/answer/16450159?hl=es" target="_blank" rel="noopener noreferrer">experimentos de AI Max</a> de Google lo evitan dividiendo el tráfico dentro de una sola campaña.</li>
          </ol>

          <h2 id="anything-to-find">Primero: ¿hay algo que descubrir?</h2>
          <p>Esta es la pregunta previa a planificar cualquier prueba, y casi siempre se salta.</p>
          <p>AI Max se gana su sitio mostrándose en búsquedas que nunca reservaste. El tamaño de la oportunidad depende, por tanto, de una sola cosa: cuánta demanda relevante existe fuera de tu lista de palabras clave. No es cuestión de opinión — tu propia cuenta lo responde en unos veinte minutos.</p>
          <ul>
            <li><strong>¿Qué parte de tus conversiones viene de términos de marca?</strong> Si es la mayoría, la campaña ya está recogiendo demanda de quien te conoce. Queda poco por descubrir y mucho por alterar.</li>
            <li><strong>¿Cómo de cerrado es tu mix de concordancias?</strong> Una campaña de concordancia exacta en una categoría bien mapeada tiene un espacio desconocido menor que una amplia en un mercado exploratorio.</li>
            <li><strong>Mira 90 días de términos de búsqueda.</strong> ¿Cuántas consultas realmente nuevas y con conversión aparecieron sin que las tuvieras reservadas? Si la respuesta es «un puñado por trimestre», ese es tu techo realista de descubrimiento.</li>
            <li><strong>¿Puede tu web responder a las intenciones adyacentes?</strong> Este punto decide más de lo que la gente espera. La expansión alcanza consultas de servicio, búsquedas de distribuidor y ubicación, preguntas de soporte y categorías de producto vecinas — y las manda todas a la página de destino que ya usas. Si esa página responde a una sola intención, el tráfico nuevo no puede convertir, por buena que sea la puja.</li>
          </ul>
          <p>De ahí salen dos patrones. En campañas con <strong>volumen de búsqueda cerrado</strong> — campañas de marca, conjuntos de concordancia exacta bien mapeados — el potencial de descubrimiento es pequeño y el riesgo es real. En <strong>campañas genéricas con intención abierta</strong> sí hay algo que encontrar, y ahí la prueba merece la pena.</p>
          <p>Si la respuesta honesta es «aquí no hay nada que descubrir», te has ahorrado seis semanas. También eso es un resultado válido de este paso.</p>

          <h2 id="five-rules">Cinco reglas para una prueba limpia</h2>
          <p>Si hay algo que encontrar, cinco reglas sostienen todo el método:</p>
          <ol>
            <li><strong>Excluye el periodo de arranque.</strong> Planifica dos semanas de arranque que no formen parte de la evaluación. Anota las fechas antes de empezar, para que la ventana no se desplace en silencio cuando las primeras cifras pinten mal.</li>
            <li><strong>Congela las palancas.</strong> Presupuesto, CPA o ROAS objetivo, estrategia de puja, estructura de palabras clave y páginas de destino se quedan intactos durante toda la prueba. Si hay que cambiar algo, la prueba termina y empieza otra.</li>
            <li><strong>Mide al menos cuatro semanas</strong> después del arranque. En una campaña con pocas conversiones semanales, más: un resultado construido sobre quince conversiones es lanzar una moneda con pasos intermedios.</li>
            <li><strong>Prueba una sola cosa.</strong> Deja desactivadas la personalización automática de texto y la expansión de la URL final en la primera prueba. Con las tres activas mides un paquete, y ante un resultado negativo no sabrás qué parte lo causó.</li>
            <li><strong>Escribe los criterios de éxito antes.</strong> Métrica principal, umbral que cuenta como éxito y qué harás en cada escenario. Los criterios escritos después del resultado no son criterios, son un relato.</li>
          </ol>
          <figure style={{ margin: '36px 0' }}>
        <div style={{ overflowX: 'auto' }}>
          <svg viewBox="0 0 640 170" style={{ width: '100%', maxWidth: 640, display: 'block' }} role="img" aria-label="Ventana de prueba: seis semanas previas, activación, dos semanas de arranque excluidas, cuatro o más semanas medidas">
            <rect x="0" y="54" width="196" height="40" rx="3" fill="none" stroke="#2d2d2d" strokeWidth="1.5" />
            <rect x="204" y="54" width="128" height="40" rx="3" fill="#1b1b1b" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="340" y="54" width="300" height="40" rx="3" fill="#3cffd0" fillOpacity="0.16" stroke="#3cffd0" strokeWidth="1.5" />
            <line x1="200" y1="36" x2="200" y2="112" stroke="#3cffd0" strokeWidth="2" />
            <circle cx="200" cy="36" r="4" fill="#3cffd0" />
            <text x="200" y="26" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.5" fill="#3cffd0">AI MAX ON</text>
            <text x="98" y="79" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Base — 6 semanas</text>
            <text x="268" y="73" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#949494">Arranque — 2 semanas</text>
            <text x="268" y="89" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1" fill="#6b6b6b">EXCLUIDO</text>
            <text x="490" y="73" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Prueba — 4+ semanas</text>
            <text x="490" y="89" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1" fill="#3cffd0">MEDIDO</text>
            <line x1="0" y1="126" x2="640" y2="126" stroke="#2d2d2d" strokeWidth="1" />
            <text x="320" y="146" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.2" fill="#949494">PRESUPUESTO, CPA OBJETIVO, KEYWORDS Y LANDINGS CONGELADOS TODO EL TIEMPO</text>
          </svg>
        </div>
        <figcaption style={{ fontSize: 13, color: '#949494', marginTop: 12, lineHeight: 1.6 }}>Una ventana de prueba que responde a la pregunta: seis semanas de base, después unas dos semanas de arranque que nunca entran en la evaluación y, por último, al menos cuatro semanas de medición — con el resto de palancas congeladas de principio a fin.</figcaption>
      </figure>
          <p>Sobre el mecanismo de prueba: el experimento de AI Max de Google divide el tráfico dentro de una campaña, con un grupo de control sin AI Max y uno de prueba con él — más limpio que cualquier montaje con campañas duplicadas. No está disponible en todos los casos: quedan fuera las campañas con estrategias de puja de cartera, presupuestos compartidos, personalización de texto activada u otro experimento en marcha. Entonces la alternativa honesta es la comparación antes/después con las palancas congeladas. Es evidencia más débil, y conviene decirlo en el informe.</p>

          <h2 id="what-to-measure">Qué medir — y la métrica que nadie mira</h2>
          <p>Las métricas a nivel de campaña son donde este tipo de cambio se esconde. Conversiones, coste por conversión y CTR del conjunto son medias, y una media absorbe una redistribución sin mostrarla.</p>
          <p>El mecanismo cabe en una frase: cuando una estrategia de Smart Bidding recibe tráfico adicional que convierte a otra tasa, reequilibra las pujas para seguir cumpliendo su objetivo — y eso puede significar pujar menos por la única consulta que sostenía la campaña.</p>
          <p>Por eso, junto a las métricas de campaña, informa por separado de tu <strong>consulta individual más valiosa</strong>:</p>
          <ul>
            <li>Clics y CTR</li>
            <li>Porcentaje de impresiones en la parte superior absoluta</li>
            <li>Porcentaje de impresiones perdido por ranking</li>
            <li>Conversiones y coste por conversión</li>
          </ul>
          <figure style={{ margin: '36px 0' }}>
        <div style={{ overflowX: 'auto' }}>
          <svg viewBox="0 0 560 190" style={{ width: '100%', maxWidth: 560, display: 'block' }} role="img" aria-label="A nivel de campaña las conversiones cayeron un 9 por ciento, mientras que la consulta más valiosa cayó un 29 por ciento">
            <text x="0" y="16" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.5" fill="#6b6b6b">CAMBIO EN CONVERSIONES, DESPUÉS VS ANTES</text>
            <text x="0" y="48" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Nivel de campaña (lo que mostraba el informe)</text>
            <rect x="0" y="58" width="135" height="26" rx="2" fill="#6b6b8b" />
            <text x="147" y="76" fontFamily="var(--font-sans), sans-serif" fontSize="14" fontWeight="700" fill="#6b6b8b">−9%</text>
            <text x="0" y="118" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">La consulta individual más valiosa</text>
            <rect x="0" y="128" width="435" height="26" rx="2" fill="#3cffd0" />
            <text x="447" y="146" fontFamily="var(--font-sans), sans-serif" fontSize="14" fontWeight="700" fill="#3cffd0">−29%</text>
            <line x1="0" y1="172" x2="560" y2="172" stroke="#2d2d2d" strokeWidth="1" />
            <text x="0" y="188" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1.2" fill="#6b6b6b">PRUEBA EN CAMPAÑA DE MARCA, PRIMAVERA 2026 · MISMO PRESUPUESTO Y CPA OBJETIVO</text>
          </svg>
        </div>
        <figcaption style={{ fontSize: 13, color: '#949494', marginTop: 12, lineHeight: 1.6 }}>La misma prueba, dos niveles de informe. A nivel de campaña la pérdida parece un mal mes. La consulta que sostenía la campaña perdió el triple — y esa sola línea explica toda la caída.</figcaption>
      </figure>
          <p>Lo aprendimos por las malas. En una prueba sobre una campaña de marca la pasada primavera, las cifras a nivel de campaña se movieron en un dígito mientras la única consulta que importaba perdía el 29 % de sus conversiones: toda la pérdida de la campaña estaba en una línea que nadie informaba. <a href="https://tikitaka.digital/es/ai-max-campana-de-marca/" target="_blank" rel="noopener noreferrer">Publicamos la prueba completa con las cifras</a> en nuestra web hermana.</p>
          <p>Un límite de medición que conviene prever: buena parte del tráfico de AI Max — en nuestra prueba, alrededor del 60 % — aparece en el informe de términos de búsqueda solo como «otros términos de búsqueda». Tu análisis por consulta es, por tanto, una muestra y no un censo. Trátalo como orientación y no construyas una tesis sobre la mitad visible.</p>

          <h2 id="reading-the-result">Cómo leer el resultado</h2>
          <p>Tres preguntas, en este orden:</p>
          <ul>
            <li><strong>¿La diferencia supera tu ruido habitual?</strong> Mira la variación semanal de las seis semanas previas. Si las conversiones oscilan un 15 % de una semana a otra, una diferencia del 7 % no es un hallazgo.</li>
            <li><strong>¿Sobrevivió tu consulta más valiosa?</strong> Una campaña que gana un 5 % global mientras su mejor consulta pierde un 20 % no ha mejorado. Ha redistribuido, y la redistribución suele continuar.</li>
            <li><strong>¿Se revierte?</strong> La confirmación más barata que existe: desactiva AI Max, espera de nuevo el periodo de arranque y mide tres semanas sin tocar nada. Si las métricas vuelven, tienes un mecanismo y no una coincidencia.</li>
          </ul>
          <p>Sea cual sea el veredicto, hay algo que merece conservarse: las consultas que AI Max descubrió y que convirtieron. Resérvalas como palabras clave propias. Incluso una prueba fallida suele amortizarse aquí, y las keywords siguen siendo tuyas después de desactivarlo.</p>
          <p>Sé honesto también con la fuerza de la evidencia. Una comparación antes/después con las palancas congeladas es buena evidencia práctica, no una prueba: la campaña siguió funcionando en un mundo donde competidores, demanda y los propios sistemas de Google se movieron. Escribe «explicación más plausible» cuando sea eso lo que tienes. Quien lea tu informe ya conoce la diferencia.</p>

          <h2 id="when-to-roll-out">Cuándo tiene sentido ampliarlo</h2>
          <p>Cuatro condiciones que deberían cumplirse antes de extender AI Max más allá de la campaña de prueba:</p>
          <ul>
            <li>La campaña de prueba tenía demanda real sin descubrir, y el informe de términos de búsqueda lo demuestra: consultas nuevas con conversión, no solo más volumen en las de siempre.</li>
            <li>Tus consultas más valiosas mantuvieron su posición durante la prueba.</li>
            <li>Tu lista de negativas cubre las intenciones que no puedes atender: servicio, soporte, empleo, búsquedas de distribuidor y ubicación, categorías de producto adyacentes.</li>
            <li>Existen páginas de destino para las intenciones que la expansión alcanza de verdad. Si no, constrúyelas primero: sale más barato que pagar tráfico que aterriza en la página equivocada.</li>
          </ul>
          <p>Amplía campaña por campaña, no toda la cuenta en una tarde. Cada campaña tiene su propia mezcla de demanda de marca y genérica, y el mecanismo que hace útil a AI Max en una es el que lo hace caro en otra.</p>
          <p>Para seguir leyendo: <a href="/es/blog/performance-max-bidding-change-august-2026/">el cambio de pujas de Performance Max</a> funciona con el mismo principio — un objetivo aplicado sobre una mezcla de tráfico que ha cambiado. Y <a href="/es/blog/crm-conversion-imports/">las importaciones de conversiones desde el CRM</a> son lo que evita que una estrategia de puja optimice hacia leads que nunca cierran. Si quieres que alguien que hace estas pruebas cada semana revise el montaje, de eso va nuestro <a href="/es/services/google-ads/">trabajo en Google Ads</a>.</p>

        </>
      ),
    },
    'performance-max-bidding-change-august-2026': {
      seoTitle: 'Performance Max: el cambio de pujas del 17 de agosto | pmax',
      toc: ['El cambio: Bidding Target Optimization', 'Tu ventana de seis semanas', 'Las dos betas', 'Lo que hacemos antes del 17 de agosto', 'Preguntas frecuentes'],
      faqs: [
        { q: '¿Cuándo entra en vigor el cambio de pujas de Performance Max?', a: 'El 17 de agosto de 2026. La Bid Target Adjustment Tool llega el 6 de julio, con una ventana de unas seis semanas para fijar tus objetivos antes de que el cambio se aplique automáticamente.' },
        { q: '¿Qué es Bidding Target Optimization?', a: 'Un cambio de pujas en el backend de Google. Las campañas limitadas por presupuesto que superaban su CPA objetivo o su ROAS objetivo se reconducen hacia el objetivo fijado.' },
        { q: '¿A qué campañas afecta?', a: 'A campañas limitadas por presupuesto de Búsqueda, Shopping, Performance Max, Demand Gen, Viajes y Display. Apps, alcance de vídeo y vídeo view quedan fuera; Hotel y Display ya funcionan así.' },
        { q: '¿Es opt-out o tengo que hacer algo?', a: 'No hay opt-out: se aplica automáticamente el 17 de agosto y Google no cambiará tus objetivos ni presupuestos por ti. No hacer nada suele significar un coste por conversión más alto.' },
        { q: '¿Subirá mi coste por conversión?', a: 'En las campañas que superaban el objetivo, muy probablemente, salvo que bajes el objetivo antes del 17 de agosto. La herramienta del 6 de julio te deja mantener, igualar o personalizar el objetivo.' },
      ],
      prose: (
        <>
          <p>El 15 de junio Google anunció tres cambios en pujas y presupuestos en una sola publicación. Dos son betas opcionales. El tercero no es opcional, se aplica automáticamente el <strong>17 de agosto</strong> y, para muchas cuentas, significa un coste por conversión más alto. Si usas Performance Max, este es el que tienes que leer.</p>
          <p>En resumen: las campañas que venían <em>superando</em> su CPA objetivo o su ROAS objetivo van a reconducirse hacia el objetivo que fijaste. Tienes una ventana de seis semanas para actuar a tu manera antes &mdash; y una herramienta que llega el <strong>6 de julio</strong> para ayudarte. Abajo: qué cambia, a quién afecta y la lista que estamos aplicando en las cuentas que gestionamos antes de la fecha límite.</p>

          <h2>El cambio que importa: Bidding Target Optimization</h2>
          <p>Ahora mismo, una campaña limitada por presupuesto puede entregar muy por debajo de su objetivo sin problema. El ejemplo que usa Google es una campaña con un CPA objetivo de 10&nbsp;$ que viene consiguiendo conversiones a unos 5&nbsp;$ &mdash; la mitad del objetivo. A partir del 17 de agosto, esa campaña intentará entregar más cerca de los 10&nbsp;$ que se fijaron, en lugar de seguir a 5&nbsp;$. (Esas cifras son la ilustración de Google, no un resultado medido &mdash; tus números reales saldrán de la herramienta.)</p>
          <p>Misma lógica con el valor: una campaña con un ROAS objetivo del 300&nbsp;% que venía rindiendo cerca del 400&nbsp;% se reconducirá hacia el 300&nbsp;%.</p>
          <p>Tres cosas que conviene tener claras, porque es donde las cuentas se llevan el susto:</p>
          <ul>
            <li><strong>Solo afecta a campañas limitadas por presupuesto</strong> &mdash; las que frena su presupuesto diario o total, no su objetivo. Si una campaña está limitada por el propio objetivo, no es el foco.</li>
            <li><strong>Es automático. No es opt-out.</strong> Google ha dicho que no cambiará tus objetivos ni presupuestos por ti. Si no haces nada, el cambio se aplica igual: tus campañas que superan el objetivo se acercarán a objetivos desactualizados y, para la mayoría de cuentas, eso es un coste por conversión más alto. Aquí no actuar es una decisión, no un valor por defecto.</li>
            <li><strong>Cubre casi todos los tipos de campaña</strong> &mdash; Performance Max, Búsqueda, Shopping, Demand Gen, Viajes y Display. Las campañas de Apps, de alcance de vídeo y de vídeo view quedan fuera. Hotel y Display ya funcionan así.</li>
          </ul>
          <p>Esto es lo de siempre, los fundamentos aburridos: el cambio premia a las cuentas con objetivos que reflejan la realidad y castiga a las que funcionan con números que nadie ha revisado en meses. Nuestra <a href="/es/blog/performance-max-2026/">guía de Performance Max 2026</a> explica la estructura que hace más fácil mantener los objetivos al día.</p>

          <h2>Tu ventana de seis semanas &mdash; y la herramienta del 6 de julio</h2>
          <p>Entre el <strong>6 de julio</strong> y el <strong>17 de agosto</strong> está el único tramo en el que decides tú, no el algoritmo.</p>
          <p>El 6 de julio Google lanza una herramienta de ajuste de objetivos (<strong>Bid Target Adjustment Tool</strong>), que aparece mediante avisos en la cuenta para quienes hayan tenido campañas limitadas por presupuesto basadas en objetivos en los últimos 12 meses. Muestra tu rendimiento histórico y da tres opciones por campaña:</p>
          <ol>
            <li><strong>Mantener tu objetivo actual</strong> &mdash; y aceptar el ajuste hacia él el 17 de agosto.</li>
            <li><strong>Igualar el objetivo al rendimiento reciente</strong> &mdash; formalizar el coste por conversión más bajo que ya venías consiguiendo.</li>
            <li><strong>Fijar un objetivo personalizado</strong> propio.</li>
          </ol>
          <p>La decisión de fondo es lo que llamamos la <em>brecha de intención</em>: <strong>¿tus objetivos conservadores eran deliberados o simplemente estaban desactualizados?</strong></p>
          <ul>
            <li>Si pusiste un CPA objetivo alto (o un ROAS objetivo bajo) <em>a propósito</em> para que una campaña siguiera escalando con fuerza, esa palanca está a punto de debilitarse. Baja el objetivo antes del 17 de agosto para mantener el volumen.</li>
            <li>Si los objetivos simplemente se quedaron atrás según mejoraba el rendimiento, puedes aceptar el cambio y vigilar &mdash; la cuenta se autocorrige hacia números que probablemente habrías fijado igualmente.</li>
          </ul>
          <p>Ninguna respuesta es incorrecta. No tener una respuesta por campaña, sí.</p>

          <h2>Las dos betas que conviene conocer</h2>
          <p><strong>Smart Bidding Exploration ya está activo para Performance Max.</strong> Disponible globalmente para campañas de Performance Max <em>sin</em> feed de productos. Para Shopping y Performance Max <em>con</em> feed, está en beta. La función permite al algoritmo pujar por búsquedas sin historial de conversiones probado, dentro de un rango de tolerancia de ROAS, para descubrir demanda nueva de verdad. Google reporta mejoras internas cercanas al 20&nbsp;%; trátalo como un dato del proveedor hasta que lo demuestres contra una base limpia en tu cuenta.</p>
          <p><strong>Promotion Mode</strong> es una nueva beta solo para <strong>Búsqueda y Performance Max</strong> (no Shopping ni Display de momento). Programa una relajación temporal de tu tolerancia de ROAS más presupuesto diario extra durante una ventana concreta &mdash; una promoción flash, un pico estacional, un lanzamiento. No es lo mismo que los ajustes de estacionalidad; no los mezcles.</p>
          <p>Un apunte de mantenimiento: Google también renombró en junio dos estrategias sin cambiar su comportamiento. &laquo;Maximizar conversiones con un CPA objetivo&raquo; pasa a llamarse simplemente <strong>CPA objetivo</strong>; &laquo;Maximizar el valor de conversión con un ROAS objetivo&raquo; pasa a <strong>ROAS objetivo</strong>. Solo cosmético &mdash; nada que hacer.</p>

          <h2>Lo que hacemos antes del 17 de agosto</h2>
          <p>Esta es la secuencia que estamos aplicando en las cuentas que gestionamos. Funciona igual de bien si llevas la tuya.</p>
          <ol>
            <li><strong>Antes del 6 de julio &mdash; fija una base.</strong> Saca 90 días de CPA/ROAS de cada campaña limitada por presupuesto y marca las que superan el objetivo de forma constante. Esas son las que toca el cambio de agosto.</li>
            <li><strong>Separa intención de inercia.</strong> Para cada campaña marcada, escribe una línea: ¿palanca de escalado deliberada u objetivo desactualizado? Esa decisión manda sobre todo lo demás.</li>
            <li><strong>Desde el 6 de julio &mdash; abre la Bid Target Adjustment Tool.</strong> Contrasta la visión de Google con la tuya. No aceptes la opción por defecto &mdash; elige mantener / igualar / personalizar a conciencia.</li>
            <li><strong>Baja objetivos donde importe el volumen.</strong> En las campañas de palanca deliberada, reajusta el objetivo antes del 17 de agosto para que el algoritmo siga empujando volumen.</li>
            <li><strong>Prueba Smart Bidding Exploration</strong> en una o dos campañas de Performance Max y mide las conversiones incrementales &mdash; no lo despliegues en toda la cuenta solo por una mejora reportada.</li>
            <li><strong>Prepara con antelación tus ventanas de Promotion Mode</strong> para los picos conocidos (rebajas de verano, Q4) y no las configures con prisas.</li>
            <li><strong>Apunta el 17 de agosto en la agenda.</strong> Vigila CPA/ROAS y gasto durante una o dos semanas después y corrige lo que se mueva en mala dirección.</li>
          </ol>

          <div className="prose-callout">
            <div className="prose-callout-kicker">En resumen</div>
            <p>Esto no es una función que actives. Es un cambio de comportamiento que llega solo el 17 de agosto y que, sin ruido, favorece a quien ha mantenido sus objetivos honestos. Entra con un plan por campaña y conservas eficiencia y volumen. Entra con objetivos que nadie ha mirado desde la primavera y probablemente verás subir tu coste por conversión hacia números que fijaste hace meses.</p>
          </div>

          <p>Si prefieres no auditar cada campaña a mano antes de la fecha límite, eso es justo lo que hacemos. Gestionamos <a href="/es/services/google-ads/">Google Ads y Performance Max</a> con una tarifa mensual fija &mdash; nunca un porcentaje de tu inversión &mdash; para no tener nunca el incentivo de recomendar más publicidad de la que la cuenta necesita. La primera llamada son 30 minutos, invita la casa: <a href="/es/contact/">cuéntanos qué quieres hacer crecer &rarr;</a></p>
          <p>Relacionado: <a href="/es/blog/performance-max-2026/">Performance Max en 2026 &mdash; los ajustes que cambiamos primero</a> &middot; <a href="/es/blog/cookieless-tracking/">Cookieless tracking: qué cambió y qué hacer</a> &middot; <a href="/es/blog/como-probar-ai-max/">cómo probar AI Max sin engañarte a ti mismo</a></p>
        </>
      ),
    },
    'perplexity-visibility': {
      seoTitle: 'Cómo mejorar tu visibilidad en Perplexity | pmax',
      title: 'Cómo mejorar tu visibilidad en Perplexity (y por qué no es ChatGPT)',
      deck: 'Una guía clara sobre la visibilidad en Perplexity en 2026 — qué es, por qué se comporta distinto a ChatGPT y cinco acciones para este mes.',
      toc: ['¿Qué es la visibilidad en Perplexity?', 'Por qué Perplexity es un problema aparte', 'Cinco acciones para este mes', 'Cómo puede ayudarte pmax', 'Preguntas frecuentes'],
      faqs: [
        { q: '¿Cómo consigo que Perplexity cite mi negocio?', a: 'Asegúrate de que PerplexityBot puede rastrear tu web, publica contenido orientado a la respuesta y fácil de citar, y gánate menciones en las fuentes en las que Perplexity confía: Wikipedia, sitios de reseñas consolidados, publicaciones serias y hilos de Reddit relevantes. Después mide cada mes y sé constante.' },
        { q: '¿Por qué no aparece mi empresa en Perplexity aunque posiciona en Google?', a: 'Porque son sistemas distintos. Perplexity prioriza páginas que puede leer en vivo y citar con claridad, y se apoya en un círculo reducido de dominios de confianza para validar. Una página puede posicionar en Google y aun así ser difícil de rastrear, difícil de citar o carecer de las señales de terceros que Perplexity busca.' },
        { q: '¿La visibilidad en Perplexity es lo mismo que en ChatGPT?', a: 'No. Los dominios que cita cada motor coinciden sorprendentemente poco, así que cada uno necesita su propia línea de partida y, a menudo, sus propias tácticas. Aparecer en uno no se traslada al otro.' },
        { q: '¿Cuánto tarda en notarse la visibilidad en Perplexity?', a: 'Los arreglos técnicos y de estructura pueden notarse en semanas, porque Perplexity vuelve a rastrear y a responder de forma continua. Construir la confianza de terceros que hace fiables las citas suele llevar entre dos y tres meses de trabajo constante.' },
      ],
      prose: (
        <>
          <p>Hace poco un cliente nos dijo algo que se nos quedó grabado: «Por fin aparecemos en ChatGPT, pero mi socio usa Perplexity todo el día y ahí no estamos por ninguna parte». Esa brecha es real y sorprende a mucha gente. Que un motor de respuestas con IA te recomiende no garantiza casi nada en el siguiente.</p>
          <p>Esta es una guía breve y práctica &mdash; sin jerga, sin alarmismo. Al terminar sabrás qué es la visibilidad en Perplexity, por qué es un problema distinto al de ChatGPT y las cinco cosas que cualquier negocio puede empezar este mes para que te citen.</p>

          <h2>¿Qué es la visibilidad en Perplexity?</h2>
          <p>Cuando alguien le pregunta a Perplexity «¿cuál es la mejor agencia de marketing digital en Mallorca?» o «compara tres instaladores de placas solares en España», redacta una respuesta y la acompaña de citas numeradas: las páginas web concretas de las que ha tomado la información. La visibilidad en Perplexity consiste en lograr que tu negocio sea una de esas fuentes citadas y, a ser posible, uno de los nombres dentro de la propia respuesta.</p>
          <p>Forma parte de la misma familia que la optimización para motores generativos (GEO), pero la mecánica es propia de Perplexity. Las bases del SEO clásico siguen aplicando: son el suelo, no el techo.</p>

          <h2>Por qué Perplexity es un problema aparte</h2>
          <p>La tentación es tratar la «visibilidad en IA» como una sola tarea. No lo es. Perplexity se diferencia de ChatGPT en tres aspectos que cambian lo que haces en la práctica:</p>
          <ol>
            <li><strong>Funciona por recuperación.</strong> Perplexity hace una búsqueda web en vivo para casi cada pregunta y construye la respuesta con lo que encuentra en ese momento, con citas visibles. Se apoya menos en lo que un modelo «recuerda» y más en lo que es rastreable, actual y citable hoy. Las páginas frescas y bien estructuradas pesan aquí más que casi en cualquier otro sitio.</li>
            <li><strong>El solapamiento con ChatGPT es pequeño.</strong> En nuestras propias mediciones de partida, y en análisis independientes que comparan decenas de miles de prompts, el conjunto de dominios que cita Perplexity apenas coincide con el que cita ChatGPT, muchas veces solo uno de cada diez. Puedes dominar uno y ser invisible en el otro. Por eso «estamos en ChatGPT» no te dice nada sobre Perplexity.</li>
            <li><strong>Las citas tienen valor directo.</strong> Como Perplexity muestra sus fuentes de forma destacada y la gente hace clic en ellas, una cita no es una métrica de vanidad: es una recomendación con tráfico medible detrás.</li>
          </ol>

          <h2>Cinco acciones para este mes</h2>
          <h3>1. Mide tu punto de partida en Perplexity</h3>
          <p>Dedica una hora a lanzar 20 preguntas de compra reales en Perplexity en sí, no en ChatGPT ni en Gemini. Usa las preguntas que haría un cliente de verdad: «mejor X en Y para un presupuesto Z», «compara A y B». Anota qué competidores aparecen y qué páginas se citan. Esa lista es tu línea de salida, y será distinta de tu línea de partida en ChatGPT.</p>

          <h3>2. Deja que PerplexityBot te rastree</h3>
          <p>Como Perplexity funciona por recuperación, una página que no puede leer es una página que no puede citar. Comprueba que tu <code>robots.txt</code> no bloquea <code>PerplexityBot</code> ni <code>Perplexity-User</code>, que tus páginas clave responden con un 200 limpio y que tu contenido importante no queda oculto tras scripts que un rastreador no ejecuta. Es poco glamuroso y es el motivo más habitual por el que una buena página nunca llega a aparecer.</p>

          <h3>3. Escribe la respuesta primero, en bloques</h3>
          <p>Perplexity toma el contenido por trozos, así que estructura para eso. Pon la respuesta directa en las primeras una o dos frases bajo cada título, antes del contexto. Usa párrafos cortos, listas claras y una tabla comparativa donde encaje. Una página que abre con «las tres mejores opciones son…» se cita mucho más fácil que otra que calienta motores durante cuatro párrafos.</p>

          <h3>4. Consigue que te citen donde Perplexity ya confía</h3>
          <p>Perplexity da mucho peso a un círculo relativamente pequeño de fuentes: Wikipedia y Wikidata para los datos de entidad, plataformas de reseñas consolidadas (G2, Capterra, Trustpilot), publicaciones sectoriales serias y, en especial, Reddit, uno de sus dominios más citados. Ganarte menciones honestas en ese círculo hace más por tu visibilidad en Perplexity que otra página en tu propia web. El PR basado en afirmaciones verificables es lo que gana esas menciones.</p>

          <h3>5. Mide cada mes</h3>
          <p>Repite los mismos 20 prompts todos los meses. Controla qué respuestas ya te nombran y cuáles todavía no. <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a> automatiza esto entre motores, o hazlo a mano en una hoja de cálculo. Lo que no mides, no lo puedes mejorar.</p>

          <div className="prose-callout">
            <div className="prose-callout-kicker">La versión honesta</div>
            <p>La visibilidad en Perplexity se gana, no se hackea. Como el motor funciona por recuperación, a veces ves movimiento más rápido que en otras plataformas una vez arreglado el rastreo y la estructura, pero una presencia duradera sigue exigiendo un par de meses de trabajo constante en contenido, estructura y confianza de terceros. Quien te prometa citas instantáneas te está vendiendo algo.</p>
          </div>

          <h2>Cómo puede ayudarte pmax</h2>
          <p>Gestionamos programas de visibilidad en IA para empresas de toda Europa, y tratamos Perplexity, ChatGPT y los AI Overviews de Google como superficies distintas con marcadores distintos, porque lo son. Eso significa una auditoría por motor, las bases técnicas, contenido y PR, y una medición mensual que de verdad puedas leer. Si quieres una radiografía gratuita de una página sobre tu visibilidad en Perplexity, <a href="/es/contact/?topic=perplexity-audit">cuéntanos brevemente tu situación</a> y te la enviamos en una semana.</p>

          <h2>Lecturas relacionadas</h2>
          <ul>
            <li><a href="/es/services/ai-visibility/">Nuestro servicio de visibilidad en IA</a> — qué incluye un programa completo</li>
            <li><a href="/es/blog/how-to-get-mentioned-by-chatgpt/">Cómo conseguir que ChatGPT recomiende tu negocio</a> — la guía hermana para el otro gran motor</li>
            <li><a href="/es/blog/gpt-shopping/">Qué significa «ChatGPT Shopping» para el e-commerce en 2026</a></li>
          </ul>
        </>
      ),
    },
    'how-to-get-mentioned-by-chatgpt': {
      toc: ['Qué es la visibilidad en IA', 'Por qué importa ahora', '5 acciones para este mes', 'Cómo puede ayudar pmax', 'Lecturas recomendadas'],
      prose: (<>
        <p>Cada semana un cliente nos hace la misma pregunta: «Estamos viendo menos clics de Google. ¿Es por ChatGPT?» La respuesta honesta es: probablemente sí, en parte. Y va a seguir pasando. En lugar de luchar contra ello, el movimiento inteligente es asegurarse de que tu negocio es el que ChatGPT, Perplexity y Gemini realmente recomiendan.</p>
        <p>Esta es una guía corta y práctica. Sin jerga, sin alarmismo. Al final sabrás qué es la visibilidad en IA, por qué importa y las cinco acciones que cualquier negocio — incluido el tuyo — puede empezar este mes.</p>
        <h2>¿Qué es exactamente la visibilidad en IA?</h2>
        <p>Cuando alguien le pregunta a ChatGPT «cuál es la mejor agencia de marketing digital en Mallorca» o le pregunta a Perplexity «compara tres instaladores solares en España», la IA genera una respuesta que menciona negocios específicos por nombre. A veces enlaza a ellos. A veces resume su oferta. A veces simplemente los recomienda.</p>
        <p>La visibilidad en IA (también llamada Generative Engine Optimisation o GEO) es la práctica de asegurarse de que tu negocio aparece en esa respuesta. Es una capa nueva sobre el SEO clásico — los fundamentos técnicos son los mismos — pero añade trabajo sobre datos estructurados, calidad de contenido y las señales de confianza que los modelos de IA realmente valoran.</p>
        <h2>Por qué importa ahora</h2>
        <ol>
          <li><strong>La gente usa IA para investigar antes de comprar.</strong> La investigación apunta a que la mayoría de los procesos de compra pasan hoy por al menos una superficie de respuesta de IA.</li>
          <li><strong>Las herramientas de IA son cada vez más transparentes con sus fuentes.</strong> ChatGPT, Perplexity y Gemini ya muestran sus fuentes. Las citas tienen valor directo y medible: generan clics y forman opiniones.</li>
          <li><strong>El propio Google se está convirtiendo en una superficie de IA.</strong> Las AI Overviews aparecen ahora sobre los resultados tradicionales para la mayoría de consultas informativas.</li>
        </ol>
        <h2>Cinco acciones para empezar este mes</h2>
        <h3>1. Audita dónde estás hoy</h3>
        <p>Dedica una hora a lanzar 20 preguntas sobre tu categoría a ChatGPT, Perplexity y Gemini. Usa preguntas que haría un comprador real: «mejor X en Y para presupuesto Z», «compara A y B». Anota qué competidores se mencionan, en qué orden, con qué sentimiento. Esa es tu línea base.</p>
        <h3>2. Haz tu página «Sobre nosotros» aburrida y factual</h3>
        <p>Los modelos de IA citan negocios cuya identidad pueden verificar. Tu página Sobre nosotros debe indicar claramente: qué haces, dónde estás, quién fundó la empresa, cuándo, quién la dirige ahora y quiénes son tus clientes típicos. Español claro, hechos verificables, sin relleno de marketing.</p>
        <h3>3. Añade los datos estructurados correctos</h3>
        <p>El marcado Schema.org es cómo le dices a los rastreadores de IA qué es cada página. Como mínimo: schema de <code>Organization</code> en todo el sitio, schema de <code>Service</code> o <code>Product</code> en esas páginas y schema de <code>FAQPage</code> en tu FAQ. Si tu negocio depende de la ubicación, añade <code>LocalBusiness</code> con dirección completa y coordenadas geográficas.</p>
        <h3>4. Consigue que te citen en lugares en los que la IA confía</h3>
        <p>Los grandes modelos de lenguaje confían en fuentes en las que confían sus datos de entrenamiento: Wikipedia, publicaciones del sector, sitios de reseñas establecidos en tu categoría (G2, Capterra, Trustpilot, Tripadvisor según tu industria), y menciones en medios de alta autoridad. Las relaciones públicas basadas en afirmaciones verificables y comentarios de expertos tienden a ganar esas menciones.</p>
        <h3>5. Mide mensualmente</h3>
        <p>Vuelve a ejecutar esas mismas 20 consultas cada mes. <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a> puede automatizarlo — o puedes hacerlo manualmente. De cualquier forma: si no lo mides, no puedes mejorarlo.</p>
        <div className="prose-callout">
          <div className="prose-callout-kicker">La versión honesta</div>
          <p>La visibilidad en IA no es un truco. Se gana. La mayoría de los negocios ven sus primeras citas fiables en 8–12 semanas de trabajo disciplinado.</p>
        </div>
        <h2>Cómo puede ayudar pmax</h2>
        <p>Ejecutamos programas de visibilidad en IA para empresas en toda Europa. Si quieres una auditoría gratuita de una página sobre dónde está tu negocio hoy en ChatGPT, Perplexity y Gemini, <a href="/es/contact/?topic=ai-audit">cuéntanos un poco sobre tu situación</a> y te la enviamos en una semana.</p>
        <h2>Lecturas recomendadas</h2>
        <ul>
          <li><a href="/es/services/ai-visibility/">Nuestra página de servicio de visibilidad en IA</a> — qué hay dentro de un programa</li>
          <li><a href="/es/blog/perplexity-visibility/">Cómo mejorar tu visibilidad en Perplexity</a> — Perplexity es retrieval-first y necesita tácticas propias</li>
          <li><a href="/es/blog/gpt-shopping/">Qué significa «ChatGPT shopping» para el e-commerce en 2026</a></li>
          <li><a href="/es/blog/tracking-setup-guide/">Una guía sin jerga para configurar el tracking correctamente</a></li>
        </ul>
      </>),
    },
    'performance-max-2026': {
      seoTitle: 'Performance Max en 2026: qué ha cambiado | pmax',
      toc: ['Las exclusiones de marca son imprescindibles', 'Reglas de valor por campaña', 'Estructura de grupos de assets', 'Search themes', 'Objetivos tROAS basados en beneficio', 'Grupos de listado para control del catálogo', 'Señales de audiencia de primera parte'],
      prose: (<>
        <p>Performance Max empezó como una caja negra. En 2026 es una caja negra un poco más transparente con muchos más controles. Esto es lo que realmente cambiamos primero.</p>
        <h2>Las exclusiones de marca son ya imprescindibles</h2>
        <p>El cambio más importante desde el lanzamiento: ya puedes excluir términos de búsqueda de marca de PMax. Úsalo. Configura una lista de exclusión de marca el primer día de cada campaña PMax y dirige el tráfico de marca a una campaña de Search bien gestionada con control manual. Vemos clientes que ahorran el 15–25 % de su presupuesto de PMax solo con esto en el primer mes.</p>
        <h2>Reglas de valor por campaña</h2>
        <p>Las reglas de valor te permiten decirle a PMax que un cliente en Alemania vale 1,3 veces lo que vale uno en Italia — o que un cliente recurrente vale 0,6 veces lo que vale uno nuevo. Combinado con segmentos de datos de primera parte, es la palanca más infrautilizada de la plataforma.</p>
        <h2>Estructura de grupos de assets</h2>
        <p>No pongas todo tu catálogo en un solo grupo de assets. Divide por nivel de margen o categoría de producto — cada grupo recibe su propio creativo, su propia señal de audiencia, su propio objetivo tROAS. Solo esto suele mover el ROAS combinado un 20–30 %.</p>
        <h2>Search themes</h2>
        <p>Úsalos, pero con moderación. PMax tiende a confiar demasiado en los search themes y a desperdiciar presupuesto en consultas adyacentes. Establece themes solo para consultas claramente infraatendidas que puedas demostrar que no están siendo cubiertas por tus campañas de Search existentes.</p>
        <h2>Objetivos tROAS basados en beneficio</h2>
        <p>Establecer el tROAS basándose en los ingresos es un error categorial. Calcúlalo sobre el margen bruto, introduce los valores de beneficio bruto como valor de conversión y observa cómo el algoritmo finalmente persigue a los clientes que realmente quieres.</p>
        <h2>Grupos de listado para control del catálogo</h2>
        <p>Los grupos de listado en PMax te permiten controlar qué productos se priorizan. Los usamos para impulsar productos de alto margen, bajo stock y estacionales en momentos específicos — una palanca pequeña, gran impacto en el beneficio cuando se usa bien.</p>
        <h2>Señales de audiencia de primera parte</h2>
        <p>Sube tu lista de customer match, tu cohorte de alto LTV, tu segmento de compradores recientes. PMax no los usa como targeting — pero sí como una señal potente para el algoritmo. El incremento es real.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/services/google-ads/">servicio de Google Ads &amp; Performance Max</a> &mdash; y cómo encaja PMax en el <a href="/es/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">mix de canales Google vs. Meta vs. TikTok</a>. También: <a href="/es/blog/performance-max-bidding-change-august-2026/">cambio de pujas del 17 de agosto</a> &mdash; qué hacer antes de la fecha límite.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=performance-max-2026">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'tracking-setup-guide': {
      title: 'Guía de tracking de marketing sin jerga',
      toc: ['Por qué los dashboards mienten', 'Tagging server-side', 'Consent Mode v2', 'Enhanced conversions', 'Importación de conversiones offline', 'Reconciliación'],
      prose: (<>
        <p>Si no puedes confiar en tus datos de marketing, no puedes tomar decisiones con ellos. Esta es una guía en castellano para construir un tracking que no mienta.</p>
        <h2>Por qué los dashboards mienten</h2>
        <p>El tracking de marketing tiene tres grandes enemigos en 2026: las restricciones de privacidad de iOS, el consentimiento de cookies y la brecha entre cuándo se hace clic en un anuncio y cuándo llegan realmente los ingresos. La configuración estándar de tracking que tiene la mayoría de sitios web fue diseñada para 2018. Ya no funciona.</p>
        <h2>Tagging server-side</h2>
        <p>Deja de enviar datos directamente desde el navegador del usuario a Google, Meta y el resto. Configura un contenedor server-side de Google Tag Manager — normalmente en un subdominio como <code>track.tudominio.com</code> — y enruta todo a través de él. Mejora el rendimiento, mejora la privacidad, mejora la calidad de los datos.</p>
        <h2>Consent Mode v2</h2>
        <p>Si operas en la UE y no has implementado Consent Mode v2, tus datos de Google Ads son materialmente peores de lo que deberían ser. Consent Mode permite a Google rellenar conversiones modeladas para los usuarios que no dan su consentimiento — recuperando el 30–50 % de los datos que estás perdiendo.</p>
        <h2>Enhanced conversions</h2>
        <p>Pasa direcciones de email con hash (con consentimiento) a las <a href="/es/services/analytics/">APIs de conversión</a> de Google y Meta. Este único cambio suele mejorar el volumen de conversiones medidas en un 15–25 % en categorías con muchos usuarios de iOS.</p>
        <h2>Importación de conversiones offline</h2>
        <p>Si tienes un ciclo de ventas de más de una semana, necesitas importar conversiones offline. Conecta tu CRM a las APIs de eventos offline de Google Ads y Meta y devuelve los ingresos realmente cerrados. Las plataformas empezarán a optimizar para las personas correctas.</p>
        <h2>Reconciliación</h2>
        <p>Una vez al mes, compara los ingresos reportados por la plataforma publicitaria con tu contabilidad real. Apunta a una discrepancia inferior al 15 %. Cualquier cosa por encima significa que algo en la cadena está roto.</p>
        <p>Lecturas relacionadas: <a href="/es/blog/cookieless-tracking/">tracking sin cookies en 2026</a> — y <a href="/es/blog/crm-conversion-imports/">cómo usar datos del CRM para mejores conversiones offline</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=tracking-setup-guide">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'meta-creative-volume': {
      title: 'Producir volumen creativo para Meta — el sistema',
      toc: ['El problema del volumen', 'Templatizar la marca no el asset', 'Hooks hooks hooks', 'UGC a escala', 'El briefing de creatividad de performance', 'Descartar semanalmente escalar mensualmente'],
      prose: (<>
        <p>La propia investigación de Meta dice que el creativo es el mayor motor del rendimiento en paid social. La mayoría de los pipelines creativos de las marcas se construyeron para un mundo en el que no era así. Aquí está cómo construir uno que encaje con 2026.</p>
        <h2>El problema del volumen</h2>
        <p>La biblioteca creativa de Meta ahora necesita 10–20 assets frescos a la semana para mantener el rendimiento estable. La mayoría de marcas publican 2–3. La brecha se muestra como frecuencia creciente, CTR cayendo y un CPM que deriva hacia arriba cada trimestre.</p>
        <h2>Templatizar la marca, no el asset</h2>
        <p>Construye un sistema de marca muy templado — tipografías, colores, primitivas de movimiento, layouts — y luego deja que los creadores trabajen rápido dentro de él. La marca la hace cumplir la plantilla; los creadores aportan las ideas. Así publicas 15 assets a la semana sin 15 revisiones de marca.</p>
        <h2>Hooks, hooks, hooks</h2>
        <p>Los primeros tres segundos de cada vídeo son los únicos que importan. Testeamos hooks más que cualquier otra cosa — mismo cuerpo, seis aperturas diferentes. El hook ganador se reutiliza en el creativo de la semana siguiente.</p>
        <h2>UGC a escala</h2>
        <p>Mantén un pequeño <a href="/es/services/creative/">programa de creadores</a> continuo — 5–10 creadores en retainer, con briefings semanales. Más barato que el creativo de agencia, más rápido que el creativo interno, y el algoritmo de Meta tiende a preferirlo.</p>
        <h2>El briefing de creatividad de performance</h2>
        <p>Los briefs van de tu equipo de medios a tu equipo creativo, no al revés. El brief contiene: para qué ad set es, qué debe testear el hook, cuál es el punto de prueba, qué debe impulsar el CTA. El input de marca llega después.</p>
        <h2>Descartar semanalmente, escalar mensualmente</h2>
        <p>Cada viernes, elimina todo lo que esté por debajo del umbral de rendimiento. Una vez al mes, identifica los tres mejores patrones creativos y briefea el creativo del mes siguiente en torno a ellos. Los aprendizajes se acumulan.</p>
        <p>Lecturas relacionadas: <a href="/es/blog/creative-testing-framework/">tests creativos que realmente se acumulan</a> — y nuestro <a href="/es/services/paid-social/">servicio de paid social</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=meta-creative-volume">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'google-ads-mallorca': {
      title: 'Google Ads Mallorca — guía de targeting local',
      toc: ['La configuración geográfica predeterminada está mal', 'La configuración de idioma afecta en ambos sentidos', 'Tracking de conversiones local', 'Pujas para la estacionalidad turística', 'Local pack y Maps'],
      prose: (<>
        <p>Poner anuncios desde Mallorca es diferente. Tus clientes buscan en cinco idiomas, tus competidores están en Madrid, y la geolocalización predeterminada de Google está mal para ti. Esto es lo que hay que corregir.</p>
        <h2>La configuración geográfica predeterminada está mal</h2>
        <p>Google Ads viene con «Presencia o interés» como configuración de ubicación predeterminada. Para negocios locales en Mallorca, esto significa mostrar anuncios a cualquier persona en España que haya mostrado alguna vez «interés» en Mallorca — millones de personas que nunca serán clientes. Cambia a «Solo presencia» el primer día.</p>
        <h2>La configuración de idioma afecta en ambos sentidos</h2>
        <p>Los clientes de Mallorca buscan en español, catalán, alemán e inglés — a veces los cuatro en una misma sesión de búsqueda. No elijas un solo idioma. Construye campañas separadas por idioma, con palabras clave, anuncios y landing pages traducidos. Las copias autotraducidas te cuestan un 30–40 % del rendimiento.</p>
        <h2>Tracking de conversiones local</h2>
        <p>Para negocios con ubicación física (restaurantes, agencias, clínicas), el tracking de llamadas y el tracking de visitas en persona importan más que los formularios completados. Configúralos. La conversión «Store visits» de Google es gratuita e infrautilizada.</p>
        <h2>Pujas para la estacionalidad turística</h2>
        <p>El 50 % de las búsquedas comerciales en Mallorca ocurren entre abril y septiembre. No ejecutes pujas planas todo el año. Construye estrategias de puja por franja horaria y estación que coincidan con la curva real de demanda.</p>
        <h2>Local pack y Maps</h2>
        <p>Si eres un negocio de servicios, tu Perfil de Empresa de Google genera más ingresos que tus anuncios. Optimízalo correctamente: fotos actualizadas mensualmente, reseñas solicitadas cada trimestre, servicios correctamente categorizados. El trabajo se acumula.</p>
        <p>Nuestro <a href="/es/services/google-ads/">servicio de Google Ads &amp; Performance Max</a> — adaptado a la demanda multilingüe y estacional de Mallorca. ¿Buscas agencia y no sabes qué evaluar? Lee nuestra guía para <a href="/es/blog/google-ads-agency-mallorca/">elegir una agencia de Google Ads en Mallorca</a>. ¿Campañas en España en general? Ver nuestra <a href="/es/agencia-google-ads-espana/">agencia de Google Ads en España</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=google-ads-mallorca">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'shopify-seo-2026': {
      title: 'Shopify SEO 2026 — los ocho cambios que valen la pena',
      toc: ['Metadatos de páginas de colección', 'Navegación facetada', 'Schema de producto', 'Texto alternativo de imágenes', 'Velocidad del sitio', 'Contenido de blog que realmente posiciona', 'Enlazado interno desde páginas de colección', 'Hreflang para tiendas multiidioma'],
      prose: (<>
        <p>Shopify es una plataforma de comercio excelente con valores SEO predeterminados mediocres. Ocho correcciones específicas que, en nuestra experiencia, mueven el tráfico orgánico más que el resto combinadas.</p>
        <h2>Metadatos de páginas de colección</h2>
        <p>Los meta titles predeterminados de las páginas de colección de Shopify suelen ser solo el nombre de la colección. Malo. Reescribe cada meta title de colección siguiendo el patrón <code>{'{Nombre de colección} | {USP} | {Marca}'}</code> — y escribe una meta description real, no una etiqueta de descripción truncada.</p>
        <h2>Navegación facetada</h2>
        <p>Si tus colecciones tienen filtros (talla, color, precio), la configuración predeterminada de Shopify genera URLs duplicadas infinitas que diluyen el presupuesto de rastreo. Usa etiquetas canonical de forma agresiva e indexa como noindex las URLs de filtro que no añaden valor SEO.</p>
        <h2>Schema de producto</h2>
        <p>La mayoría de temas de Shopify incluyen schema de producto, pero suele estar incompleto. Añade los campos aggregateRating, número de reseñas, marca, GTIN, condición y disponibilidad a cada producto. Las interfaces de compras de IA en particular los ponderan mucho.</p>
        <h2>Texto alternativo de imágenes</h2>
        <p>Lo más omitido en Shopify. Cada imagen de producto debería tener texto alternativo descriptivo que incluya el nombre del producto y un atributo relevante. Usa el editor masivo de Shopify — una hora de trabajo, impacto SEO duradero.</p>
        <h2>Velocidad del sitio</h2>
        <p>Los temas de Shopify se han vuelto pesados. Ejecuta Lighthouse, identifica las 3–5 apps más pesadas y elimínalas. Usa las secciones nativas de Shopify en lugar de las basadas en apps siempre que sea posible. Objetivo: LCP por debajo de 2,5 segundos en móvil.</p>
        <h2>Contenido de blog que realmente posiciona</h2>
        <p>No uses el blog de Shopify para notas de prensa. Construye contenido que defina la categoría — guías de compra, comparativas, tutoriales de expertos — que enlace a colecciones de productos relevantes. Aquí es donde el SEO de Shopify se acumula.</p>
        <h2>Enlazado interno desde páginas de colección</h2>
        <p>Añade texto editorial genuino al inicio de cada página de colección (300–500 palabras) y enlaza desde él a colecciones relacionadas. La mayoría de temas de Shopify lo ocultan — encuentra la sección, actívala, escribe contenido real.</p>
        <h2>Hreflang para tiendas multiidioma</h2>
        <p>Si vendes en varios idiomas, configura hreflang correctamente. Shopify Markets lo gestiona si se configura correctamente, pero los valores predeterminados suelen estar mal. Audita cada mercado para verificar las etiquetas hreflang correctas.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/agencia-seo-mallorca/">servicio de SEO</a>, nuestro <a href="/es/industries/ecommerce/">playbook de marketing para e-commerce</a> — y <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">cómo los datos estructurados también generan citas en ChatGPT</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=shopify-seo-2026">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'hotel-direct-bookings': {
      title: 'Hotel Mallorca: +52 % reservas directas en 11 semanas',
      toc: ['El punto de partida', 'El diagnóstico de cuatro semanas', 'La reconstrucción del flujo de reservas', 'El cambio en paid media', 'Los números'],
      prose: (<>
        <p>La mayoría de hoteles independientes pierden entre el 17 y el 22 % de sus ingresos en comisiones de OTA. Esta es la historia real de un hotel de Mallorca que recuperó la mayor parte de eso en menos de tres meses.</p>
        <h2>El punto de partida</h2>
        <p>Mar y Roca es un hotel boutique de 34 habitaciones en Port d&rsquo;Andratx. En 2024, el 78 % de sus reservas llegaban a través de Booking.com y Expedia — con una comisión media del 18 %. Las reservas directas se estancaron en torno al 22 %, a pesar de que la web parecía lo suficientemente moderna.</p>
        <h2>El diagnóstico de cuatro semanas</h2>
        <p>La web parecía moderna pero convertía mal: un flujo de reservas de cinco pasos, sin paridad de tarifas, lenta en móvil y una galería hero que no reflejaba cómo se sentía realmente el hotel. Los anuncios de Meta y Google eran genéricos y no mencionaban ventajas de precio frente a las OTAs.</p>
        <h2>La reconstrucción del flujo de reservas</h2>
        <p>Cinco pasos se convirtieron en tres. Mobile-first. Un mensaje claro de «Mejor tarifa garantizada — reserva directo y ahorra X€», vinculado a scraping de tarifas OTA en tiempo real para que el ahorro siempre fuera real. La tasa de conversión desde la entrada al motor de reservas hasta la reserva confirmada pasó del 2,1 % al 8,4 %.</p>
        <h2>El cambio en paid media</h2>
        <p><a href="/es/services/paid-social/">Meta</a> y <a href="/es/services/google-ads/">Google Hotel Ads</a>. El creativo de Meta se centró en las habitaciones y vistas por las que el hotel era realmente conocido, no en imágenes genéricas de viajes. Google Hotel Ads se pujó agresivamente solo en rangos de fechas donde el hotel tenía disponibilidad — ahorrando presupuesto el resto del año.</p>
        <h2>Los números</h2>
        <p>A las 11 semanas, las reservas directas habían crecido un 52 % y las reservas totales un 11 %. Con ~350.000 € en ingresos directos mensuales frente a la tendencia anterior, la comisión OTA anual ahorrada fue de unos 184.000 €.</p>
        <p>Utilizamos <a href="/es/services/conversion-design/">diseño de conversión (CRO)</a>, <a href="/es/services/google-ads/">Google Ads</a> y <a href="/es/services/paid-social/">Meta Ads</a>. Más en nuestro <a href="/es/industries/hospitality/">playbook de marketing para hostelería</a> y en nuestros <a href="/es/cases/">resultados de clientes</a>. ¿Basado en Mallorca y buscas una agencia full-service? Ver nuestra <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=hotel-direct-bookings">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'b2b-linkedin-playbook': {
      toc: ['Diseño de audiencia', 'Tres objetivos de campaña tres audiencias', 'Los Thought Leader Ads están infrautilizados', 'Document Ads para la etapa de consideración', 'Conversation Ads para alta intención', 'Conversiones offline alimentadas por CRM', 'Lead scoring antes de que la plataforma vea el lead'],
      prose: (<>
        <p>LinkedIn es la plataforma publicitaria más cara en términos de CPM — y el lugar más barato para encontrar a un comprador B2B cuando se gestiona correctamente. Este es el playbook que desplegamos el primer día de cada retainer B2B SaaS.</p>
        <h2>Diseño de audiencia — primeros principios</h2>
        <p>«Responsables senior en [sector]» no es una audiencia. Es una descripción de trabajo. Construye audiencias a partir de datos reales de LTV de clientes: quién cierra, quién se queda, quién hace upsell. Luego construye audiencias de LinkedIn que encajen con esos patrones — función laboral + antigüedad + tamaño de empresa + stack tecnológico + geografía.</p>
        <h2>Tres objetivos de campaña, tres audiencias</h2>
        <p>Una campaña de awareness, una de consideración, una de conversión. Cada una recibe un tamaño de audiencia diferente, un formato creativo diferente, una estrategia de puja diferente. No las colapses en una — el algoritmo de LinkedIn necesita esa separación.</p>
        <h2>Los Thought Leader Ads están infrautilizados</h2>
        <p>Si tienes un fundador o líder senior que publica en LinkedIn, los Thought Leader Ads (donde promocionas su publicación orgánica como anuncio de pago) superan a los anuncios de cuenta de marca en 2–3x en engagement. Úsalos.</p>
        <h2>Document Ads para la etapa de consideración</h2>
        <p>Un informe o guía sectorial genuina, entregada como Document Ad, es el mejor asset de mid-funnel que ha lanzado LinkedIn. Se briefea una vez, se ejecuta durante seis meses, se observa cómo los leads se acumulan.</p>
        <h2>Conversation Ads para alta intención</h2>
        <p>Para eventos, demos y ABM, los Conversation Ads (en LinkedIn Messaging) cuestan rutinariamente un 40–60 % menos por reunión cualificada que los formularios. Funcionan mejor cuando están escritos como una persona real que se pone en contacto — no como un email de marketing.</p>
        <h2>Conversiones offline alimentadas por CRM</h2>
        <p>El mayor desbloqueador. Conecta la API de conversiones offline de LinkedIn a tu CRM. Devuelve eventos de MQL, SQL, oportunidad creada y closed-won con sus valores. El algoritmo de LinkedIn empieza a optimizar para ingresos reales.</p>
        <h2>Lead scoring antes de que la plataforma vea el lead</h2>
        <p>Usa una herramienta como Clearbit / 6sense / tu propio enriquecimiento para puntuar los leads antes de que se disparen como conversiones en LinkedIn. Solo dispara conversiones de «lead cualificado» para leads que valga la pena perseguir. El algoritmo de la plataforma se vuelve dramáticamente más preciso.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/services/paid-social/">servicio de paid social</a> (LinkedIn, Meta, TikTok), nuestro <a href="/es/industries/hr/">playbook de marketing para RRHH y recruiting</a> — y <a href="/es/blog/crm-conversion-imports/">conversiones offline del CRM para un algoritmo más inteligente</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=b2b-linkedin-playbook">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'cookieless-tracking': {
      title: 'Tracking sin cookies en 2026 — guía de adaptación',
      toc: ['Qué cambió realmente', 'Tagging server-side', 'Consent Mode v2', 'APIs de conversión', 'Estrategia de datos de primera parte', 'Conversiones modeladas'],
      prose: (<>
        <p>Las cookies de terceros están funcionalmente muertas. Apple las eliminó en iOS hace cinco años, Chrome está terminando el trabajo ahora. Así es como se rastrean las conversiones en 2026 sin infringir la ley ni perder todos los datos.</p>
        <h2>Qué cambió realmente</h2>
        <p>La ITP de Apple, el Privacy Sandbox de Chrome y la presión de cumplimiento del RGPD/ePrivacy han reducido colectivamente la vida útil de una cookie de seguimiento de ~2 años a ~7 días en la mayoría de navegadores. La implicación: cualquier conversión que ocurra más de una semana después del clic es invisible para el tracking estándar.</p>
        <h2>Tagging server-side</h2>
        <p>Mueve tu gestor de etiquetas fuera del navegador del usuario y a tu propio servidor. Esto restaura la vida útil de las cookies a lo que permita tu dominio (normalmente 30–90+ días), mejora la velocidad del sitio y te da una forma respetuosa con la privacidad de pasar datos de primera parte a las plataformas publicitarias.</p>
        <h2>Consent Mode v2</h2>
        <p>El Consent Mode v2 de Google te permite decirle a Google si el usuario ha consentido las cookies de anuncios y analítica. Si no lo hizo, Google recibe «pings sin consentimiento» — señales anonimizadas que usa para modelar la conversión. Correctamente implementado, recuperas el 30–50 % de los datos que de otro modo perderías.</p>
        <h2>APIs de conversión</h2>
        <p>Meta CAPI, TikTok Events API, LinkedIn Conversions API, <a href="/es/services/analytics/">Google Enhanced Conversions</a>. Todas te permiten enviar datos de primera parte con hash desde tu servidor a la plataforma. Todas mejoran la calidad de los datos. Todas están infrautilizadas.</p>
        <h2>Estrategia de datos de primera parte</h2>
        <p>Si no tienes una estrategia de datos de primera parte, constrúyela. Capturas de email, creación de cuentas, programas de fidelización, contenido cerrado — lo que encaje con tu negocio. Los datos de primera parte son ahora los cimientos de los que depende todo lo demás.</p>
        <h2>Conversiones modeladas</h2>
        <p>Espera que el 20–40 % de tus datos de conversión en 2026 sean modelados (estimados estadísticamente) en lugar de observados directamente. Esto es normal y no es un problema si el modelo está bien alimentado. La atribución día a día precisa ya es historia — acéptalo.</p>
        <p>Lecturas relacionadas: <a href="/es/blog/tracking-setup-guide/">configurar el tracking correctamente</a> — y nuestro <a href="/es/services/analytics/">servicio de analytics y tracking</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=cookieless-tracking">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'real-estate-lead-gen': {
      toc: ['El problema del comprador motivado', 'Multistep supera al single-step', 'Preguntar primero lo fácil', 'Mostrar el progreso', 'La precalificación reduce el ruido', 'Higiene del teclado en móvil'],
      prose: (<>
        <p>El sector inmobiliario es una de las categorías de búsqueda con más intención de compra de Internet. Entonces, ¿por qué la mayoría de webs de agencias convierten por debajo del 1 %? Normalmente, el formulario.</p>
        <h2>El problema del comprador motivado</h2>
        <p>Un usuario que llega a la página «Valoración gratuita» de una agencia inmobiliaria tiene alta intención. Ya ha decidido que quizás quiere vender. El formulario es lo único que se interpone entre tú y un lead cualificado — y la mayoría de formularios están diseñados de una forma que hace perder a esas personas.</p>
        <h2>Multistep supera al single-step</h2>
        <p>Un formulario de 8 campos en una sola página convierte alrededor del 1,5 %. Los mismos 8 campos repartidos en 3 pasos lógicos convierten al 6–10 %. Cada paso es un pequeño compromiso; una vez que el usuario ha respondido la primera pregunta, es más probable que termine.</p>
        <h2>Preguntar primero lo fácil</h2>
        <p>«¿Cuál es el tipo de propiedad?» antes que «¿Cuál es tu dirección de email?». El usuario rellena su información personal al final, después de haber invertido ya esfuerzo. Dale la vuelta a esto y verás desplomarse las tasas de conversión.</p>
        <h2>Mostrar el progreso</h2>
        <p>Una barra de progreso en la parte superior del formulario («Paso 2 de 4») mejora notablemente la completitud. La gente está más dispuesta a terminar lo que ha empezado.</p>
        <h2>La precalificación reduce el ruido</h2>
        <p>Usa el formulario para precalificar: rango de presupuesto, plazo de venta, tipo de propiedad actual. La caída del 30 % en leads vale la pena — el 70 % que termina es dramáticamente más útil para tus agentes.</p>
        <h2>Higiene del teclado en móvil</h2>
        <p>Los campos de email deben activar teclados de email. Los campos de teléfono deben activar teclados numéricos. No hagas que un usuario en móvil cambie de teclado tres veces para rellenar tu formulario.</p>
        <p>Esto es central en nuestro <a href="/es/services/conversion-design/">servicio de diseño de conversión (CRO)</a>. Más en nuestro <a href="/es/industries/real-estate/">playbook de marketing inmobiliario</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=real-estate-lead-gen">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'tiktok-organic-paid': {
      toc: ['Los patrones de contenido que ganan impresiones', 'Spark Ads no posts impulsados', 'Liderado por creadores no por la marca', 'El bucle de acumulación'],
      prose: (<>
        <p>TikTok ya no es un canal de «¿deberíamos estar ahí?» para la mayoría de marcas. Es de «¿cómo estamos ahí de forma eficiente?». Esto es lo que funciona en 2026.</p>
        <h2>Los patrones de contenido que ganan impresiones</h2>
        <p>Tres patrones dominan el orgánico en 2026: <strong>el proceso entre bastidores</strong> (gente viendo cómo se hacen las cosas), <strong>el fundador ante la cámara</strong> (genuino, sin guión, baja producción) y <strong>el producto en contexto</strong> (mostrando cómo el producto encaja en una vida real, no en una perfecta). Casi todo lo demás rinde por debajo de lo esperado.</p>
        <h2>Spark Ads, no posts impulsados</h2>
        <p>Usa Spark Ads para promocionar contenido orgánico que ya haya generado engagement. No impulses posts — los Spark Ads llevan toda la prueba social del engagement orgánico original, lo que los hace funcionar dramáticamente mejor.</p>
        <h2>Liderado por creadores, no por la marca</h2>
        <p>La mayoría del creativo de cuentas de marca en TikTok muere. Consigue que los creadores hagan contenido para ti, obtén derechos de uso y ejecuta esos creativos como Spark Ads. El incremento sobre el creativo de cuenta de marca suele ser de 3–5x.</p>
        <h2>El bucle de acumulación</h2>
        <p>Identifica tus 3 vídeos orgánicos principales cada mes. Ponles Spark Ads. Usa los aprendizajes para briefear el contenido de creadores del mes siguiente. Repite. Las marcas que descifran TikTok acumulan este bucle mes a mes.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/services/paid-social/">servicio de paid social</a> y <a href="/es/services/creative/">producción creativa</a>, nuestro <a href="/es/industries/ecommerce/">playbook de marketing para e-commerce</a> — y <a href="/es/blog/meta-creative-volume/">cómo construir un pipeline creativo para Meta</a> (los principios son idénticos en TikTok).</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=tiktok-organic-paid">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'crm-conversion-imports': {
      title: 'Optimiza por ingresos, no por formularios',
      toc: ['La trampa del formulario completado', 'Conversiones offline explicadas', 'Implementación', 'Qué cambia', 'Errores comunes'],
      prose: (<>
        <p>Los equipos de marketing B2B optimizan para lo que pueden medir. Lo que pueden medir suele ser formularios completados. Por eso tantas cuentas de anuncios B2B producen cientos de MQLs y ningún ingreso.</p>
        <h2>La trampa del formulario completado</h2>
        <p>Si optimizas una plataforma publicitaria para conversiones de «formulario completado», encontrará los formularios completados más baratos posibles. Eso suele significar: los usuarios de menor intención, las empresas más pequeñas, los títulos de trabajo incorrectos. La plataforma está haciendo su trabajo correctamente — tú le estás dando el trabajo equivocado.</p>
        <h2>Conversiones offline explicadas</h2>
        <p>Todas las grandes plataformas publicitarias permiten ahora importar eventos offline: MQLs, SQLs, oportunidad creada, closed-won. Cada evento puede tener un valor asociado. La plataforma deja de optimizar para formularios y empieza a optimizar para eventos que realmente se correlacionan con los ingresos.</p>
        <h2>Implementación</h2>
        <p>Tres piezas: un ID de clic capturado en el envío del formulario (gclid para Google, fbclid para Meta, li_fat_id para LinkedIn), un campo de CRM que lo almacena, y una exportación diaria del CRM a la plataforma publicitaria con el ID de clic, el nombre del evento y el valor.</p>
        <h2>Qué cambia</h2>
        <p>A las 2–3 semanas de implementar correctamente las conversiones offline, la mayoría de cuentas B2B ven: un 30–50 % menos de volumen de MQL, pero 2–3x más SQLs y valores de pipeline dramáticamente más altos. El mismo gasto publicitario, un resultado de negocio dramáticamente mejor.</p>
        <h2>Errores comunes</h2>
        <p>Asegúrate de que los valores que estás devolviendo son económicamente significativos. Un evento de «closed-won» debería llevar el valor real del contrato, no un marcador fijo de 100 €. La plataforma optimiza contra los valores que le das.</p>
        <p>Lecturas relacionadas: <a href="/es/blog/tracking-setup-guide/">la guía completa de configuración de tracking</a> y nuestro <a href="/es/services/analytics/">servicio de analytics y tracking</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=crm-conversion-imports">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'solar-marketing-spain': {
      title: 'Marketing solar en España — qué funciona de verdad',
      toc: ['El problema de Meta', 'Precalificar en la landing page', 'Incentivos específicos por región', 'Atribución de ciclo largo', 'Google Ads suele ser el canal de mayor intención'],
      prose: (<>
        <p>España es uno de los mejores mercados solares de Europa — y uno de los más competitivos. Aquí está por qué la mayoría de instaladores solares luchan en paid media, y qué hacen los que prosperan.</p>
        <h2>El problema de Meta</h2>
        <p>Los leads solares de Meta llegan baratos. También llegan sin cualificar. El funnel solar estándar en Meta — «Consigue presupuesto solar gratis» → formulario → llamada del equipo de ventas — desperdicia el 70–80 % del tiempo del equipo de ventas con personas que nunca iban a comprar.</p>
        <h2>Precalificar en la landing page</h2>
        <p>Añade un cuestionario de 3 preguntas antes del formulario: tipo de tejado, factura mensual de electricidad, situación de propiedad. El usuario que lo completa tiene 4–5 veces más probabilidades de comprar. El usuario que no lo completa ahorra al equipo de ventas una llamada.</p>
        <h2>Incentivos específicos por región</h2>
        <p>Los incentivos solares españoles varían por región — Andalucía, Cataluña, Madrid tienen todos esquemas diferentes. Las landing pages nacionales genéricas desperdician presupuesto. Construye landing pages regionales que lideren con el incentivo específico que aplica.</p>
        <h2>Atribución de ciclo largo</h2>
        <p>La instalación solar española media tarda 4–6 meses desde el primer clic en el anuncio hasta el contrato firmado. Si estás optimizando para atribución de primer toque, estás optimizando para los clientes incorrectos. Conecta conversiones offline alimentadas por CRM y deja que el algoritmo aprenda de las instalaciones reales.</p>
        <h2>Google Ads suele ser el canal de mayor intención</h2>
        <p>Para solar, <a href="/es/services/google-ads/">Google Ads</a> capta mayor intención que <a href="/es/services/paid-social/">Meta</a>. La ponderación de presupuesto que ejecuta la mayoría de instaladores (60 % Meta, 40 % Google) suele estar al revés. Prueba lo contrario.</p>
        <p>Más en nuestro <a href="/es/industries/renewables/">playbook de marketing para energías renovables y cleantech</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=solar-marketing-spain">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'creative-testing-framework': {
      toc: ['Aislar una variable a la vez', 'Los hooks son la variable de mayor apalancamiento', 'Construir una plantilla ganadora', 'La significancia estadística es real', 'Aprendizajes multiplataforma'],
      prose: (<>
        <p>La mayoría de «frameworks de testing creativo» son simplemente «lanzar mucho y ver qué funciona». Eso no es un framework — es jugar a la ruleta. Así es como testear creatividades para que los aprendizajes se acumulen.</p>
        <h2>Aislar una variable a la vez</h2>
        <p>Si cambias el hook, el visual y la oferta en el mismo test, no has aprendido nada sobre cuál fue lo que movió la aguja. Mantén todo constante excepto la única variable que estás testeando. Más lento, pero los aprendizajes son reales.</p>
        <h2>Los hooks son la variable de mayor apalancamiento</h2>
        <p>Los primeros tres segundos de un vídeo, o el primer titular de un estático, determinan el 80 % del rendimiento. Testea hooks más que cualquier otra cosa.</p>
        <h2>Construir una plantilla ganadora</h2>
        <p>Cuando encuentres una combinación ganadora de hook + formato, documéntala. Construye el creativo del mes siguiente en torno a variaciones de esa plantilla. La biblioteca de patrones ganadores es el activo real.</p>
        <h2>La significancia estadística es real</h2>
        <p>No elimines creatividades después de un día. Tampoco escales ganadores después de un día. Espera al menos 200 conversiones por variante antes de declarar un ganador. La mayoría de tests creativos se eliminan demasiado pronto.</p>
        <h2>Aprendizajes multiplataforma</h2>
        <p>Un hook que funciona en TikTok normalmente funciona en Meta. Un visual que funciona en Meta normalmente funciona en Instagram. Testea en la plataforma más barata, despliega en las demás.</p>
        <p>Nuestro <a href="/es/services/creative/">servicio de producción creativa</a> proporciona el ritmo semanal que hace esto posible — y <a href="/es/blog/meta-creative-volume/">cómo construir un pipeline creativo sostenible para Meta</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=creative-testing-framework">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'gpt-shopping': {
      title: 'ChatGPT shopping para e-commerce en 2026',
      toc: ['Qué es realmente ChatGPT shopping', 'La calidad del feed de productos importa más que nunca', 'Marcado Schema.org de producto', 'Las reseñas como señal de ranking', 'La reputación de marca importa'],
      prose: (<>
        <p>OpenAI lanzó compras dentro de ChatGPT a finales de 2025. Para las marcas de e-commerce, es un nuevo canal de adquisición — y uno para el que la mayoría no se ha preparado.</p>
        <h2>Qué es realmente ChatGPT shopping</h2>
        <p>Cuando un usuario le pregunta a ChatGPT algo como «busco un buen jersey de lana por menos de 200 €», ChatGPT ahora genera recomendaciones de productos con imágenes, precios y enlaces directos al comerciante. No es publicidad — es orgánico. Y está creciendo rápido.</p>
        <h2>La calidad del feed de productos importa más que nunca</h2>
        <p>ChatGPT extrae datos de productos de los feeds de Google Shopping, los feeds de Bing Shopping y el marcado Schema.org de producto en las páginas del comerciante. Las marcas con los datos de producto más limpios aparecen. Las marcas con feeds desordenados no.</p>
        <h2>Marcado Schema.org de producto</h2>
        <p>Añade schema de Producto completo a cada página de producto: nombre, marca, imagen, descripción, ofertas (precio, moneda, disponibilidad), aggregateRating, número de reseñas, GTIN. Estos son los datos que las interfaces de compras de IA usan para posicionarte.</p>
        <h2>Las reseñas como señal de ranking</h2>
        <p>Las interfaces de compras de IA parecen ponderar fuertemente las puntuaciones agregadas de reseñas y los recuentos de reseñas. Si tus productos no tienen reseñas, no posicionan en las compras de IA. Pon en marcha un programa de recogida de reseñas.</p>
        <h2>La reputación de marca importa</h2>
        <p>Los modelos de IA citan marcas en las que confían sus datos de entrenamiento. Construir reconocimiento de marca genuino — a través de relaciones públicas, contenido, prueba social — se paga en visibilidad de compras de IA, no solo en métricas de marca clásicas.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/services/ai-visibility/">servicio de visibilidad en IA</a>, nuestro <a href="/es/industries/ecommerce/">playbook de marketing para e-commerce</a> — y <a href="/es/blog/how-to-get-mentioned-by-chatgpt/">cómo conseguir que ChatGPT y Perplexity te mencionen</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=gpt-shopping">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'ga4-mistakes': {
      toc: ['Tracking cross-dominio', 'Filtros de tráfico interno', 'Eventos personalizados para lo que realmente importa', 'Definiciones de conversión', 'Agrupación de canales', 'Definiciones de audiencia', 'Retención de datos'],
      prose: (<>
        <p>Google Analytics 4 lleva años disponible y la mayoría de configuraciones siguen cometiendo los mismos errores. Estos son los siete que corregimos en cada nuevo cliente.</p>
        <h2>Tracking cross-dominio</h2>
        <p>Si tu sitio abarca varios dominios (p. ej., sitio principal + subsistema de reservas), el 70 % de las instalaciones de GA4 rompen el tracking cross-dominio. La corrección son dos ajustes en el panel de administración — pero es crítica para una atribución precisa.</p>
        <h2>Filtros de tráfico interno</h2>
        <p>Tu equipo navegando por el sitio no debería contar como conversiones. Configura filtros de tráfico interno usando ajustes de IP o DEFINE-INTERNAL-TRAFFIC. Sí, requiere configurar las IPs de tu oficina. Hazlo de todas formas.</p>
        <h2>Eventos personalizados para lo que realmente importa</h2>
        <p>Los eventos predeterminados que GA4 dispara (page_view, scroll, file_download) se pierden los eventos que realmente importan para tu negocio. Configura eventos personalizados para: inicios de formulario, completados de formulario, reproducciones de vídeo, consultas de búsqueda, añadir al carrito, pasos de checkout. Usa Google Tag Manager.</p>
        <h2>Definiciones de conversión</h2>
        <p>Marca como conversiones solo los eventos que genuinamente indican valor de negocio. «Vista de página de contacto» no es una conversión. «Formulario de contacto enviado» sí lo es. Las definiciones de conversión laxas corrompen todos los informes posteriores.</p>
        <h2>Agrupación de canales</h2>
        <p>La agrupación de canales predeterminada de GA4 agrupa mal. Configura un grupo de canales personalizado que refleje cómo realmente piensas en tus canales.</p>
        <h2>Definiciones de audiencia</h2>
        <p>Crea audiencias de remarketing en GA4 para las cohortes que importan — abandonadores de carrito, lectores de blog, iniciadores de formularios de leads. Estas se pueden compartir automáticamente con Google Ads.</p>
        <h2>Retención de datos</h2>
        <p>GA4 tiene por defecto 2 meses de retención de datos a nivel de evento. Cámbialo a 14 meses en la administración. Te lo agradecerás en un año.</p>
        <p>Lecturas relacionadas: nuestro <a href="/es/services/analytics/">servicio de analytics y tracking</a> — y <a href="/es/blog/tracking-setup-guide/">la guía completa de configuración de tracking</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=ga4-mistakes">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'yachting-marketing': {
      title: 'Marketing de charter náutico — 8 idiomas, 12 meses',
      toc: ['El calendario de cuatro fases', 'Ocho idiomas no uno', 'Remarketing de ciclo largo', 'Gestión de leads de alto valor', 'Marca vs. performance'],
      prose: (<>
        <p>El marketing de charter náutico no se parece a ninguna otra categoría en la que trabajamos. La ventana de reserva es larga, el ticket medio es enorme y el cliente es genuinamente global. Así es como funciona realmente el plan de medios.</p>
        <h2>El calendario de cuatro fases</h2>
        <p>Una temporada de charter tiene cuatro fases distintas: <strong>early-bird</strong> (sep–dic, cerrando el año siguiente), <strong>reserva pico</strong> (ene–abr, cuando la mayoría decide), <strong>disponibilidad tardía</strong> (may–jul, last-minute), <strong>hombro</strong> (ago–sep, semanas de temporada baja). Cada fase necesita creatividades, pujas y audiencias diferentes. Tratar el año como una sola campaña cuesta un 30–40 % de eficiencia.</p>
        <h2>Ocho idiomas, no uno</h2>
        <p>Los clientes de charter buscan en inglés, alemán, francés, italiano, español, ruso, neerlandés y polaco. Ejecutar una campaña en inglés y esperar lo mejor te cuesta la mayoría de la demanda europea. Construye cuentas separadas, correctamente localizadas, por idioma.</p>
        <h2>Remarketing de ciclo largo</h2>
        <p>El charter mediterráneo típico se investiga 6–12 semanas antes de reservar. La ventana de remarketing estándar de Meta de 30 días se pierde el corazón del recorrido. Construye ventanas de remarketing de 60–90 días con límites de frecuencia para mantenerte en mente sin agotar.</p>
        <h2>Gestión de leads de alto valor</h2>
        <p>Una consulta entrante de charter vale de media más de 38.000 €. La velocidad de seguimiento importa enormemente. Normalmente conectamos los sistemas de reservas (MMK, Booking Manager) directamente a Slack para que el equipo de ventas vea las consultas en segundos, no en días.</p>
        <h2>Marca vs. performance</h2>
        <p>La mayoría de empresas de charter gastan demasiado en <a href="/es/services/google-ads/">Google Search</a> y muy poco en <a href="/es/services/paid-social/">Meta</a> de construcción de marca. El charter es una compra de alta consideración — el cliente necesita conocer tu marca meses antes de buscar. El presupuesto debería reflejarlo.</p>
        <p>Más en nuestro <a href="/es/industries/boating/">playbook de marketing para náutica y yachting</a>. Para empresas de charter en Mallorca que quieran paid search, SEO y paid social bajo un solo retainer, ver nuestra <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=yachting-marketing">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'agency-pricing-honest': {
      title: 'Tarifas fijas, no porcentaje del presupuesto',
      toc: ['El problema de los incentivos', 'Cuándo importa esto', 'Las tarifas fijas resuelven el problema', 'Qué nos cuesta esto', 'Qué nos aporta esto'],
      prose: (<>
        <p>La mayoría de agencias de marketing digital cobran un porcentaje del gasto en medios. La mayoría de agencias de marketing digital tienen un incentivo para recomendar más gasto en medios. La conexión no es complicada.</p>
        <h2>El problema de los incentivos</h2>
        <p>Si una agencia cobra el 10 % de tu gasto en medios, cada 100.000 € adicionales de medios que gastas son 10.000 € más en su bolsillo. Esa tarifa se paga <em>independientemente de si los medios adicionales eran una buena idea</em>. El incentivo estructural es recomendar más medios — incluso cuando más no es la respuesta correcta.</p>
        <h2>Cuándo importa esto</h2>
        <p>A menudo, lo correcto para un cliente es <em>reducir</em> el gasto en medios. Recortar PMax desperdiciador. Pausar campañas de bajo margen. Reasignar de paid a SEO. Cada una de estas recomendaciones le cuesta dinero real a una agencia que cobra por porcentaje. Hemos visto agencias sentadas en cuentas que sabían que estaban gastando de más durante años antes de hacer la llamada.</p>
        <h2>Las tarifas fijas resuelven el problema</h2>
        <p>Cuando cobramos una tarifa mensual fija, nuestro incentivo es mantener al cliente. Nuestro incentivo para mantener al cliente es entregar resultados. La cantidad correcta de medios a gastar es lo que ofrezca el mejor resultado de negocio — y no tenemos ningún interés financiero en que eso sea un número mayor o menor.</p>
        <h2>Qué nos cuesta esto</h2>
        <p>Las tarifas fijas significan que una agencia más pequeña no puede escalar los ingresos tan rápido como una de porcentaje. Una agencia de porcentaje que hace crecer a un cliente de 100.000 € a 1 millón de € en gasto mensual hace crecer sus propios ingresos 10x. Nosotros no. Estamos bien con eso.</p>
        <h2>Qué nos aporta esto</h2>
        <p>Una tasa de retención de clientes a doce meses del 93 %, y un pipeline de inbound formado casi en su totalidad por referencias. El camino lento funciona. Ver nuestros <a href="/es/cases/">resultados de clientes</a> — o nuestra <a href="/es/agencia-de-marketing-mallorca/">agencia de marketing en Mallorca</a> si quieres entender cómo estructuramos y presupuestamos un retainer full-service.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=agency-pricing-honest">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
    'google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026': {
      title: 'Google Ads vs. Meta Ads vs. TikTok Ads para ecommerce en 2026.',
      deck: 'Sin teoría de escuela de marketing. Sin slides de fabricante. Una comparación brutalmente práctica de dónde rinde cada plataforma en 2026 — y dónde quema presupuesto sin que nadie lo note.',
      toc: ['Resumen', 'CPC y CPM', 'AOV alto vs. bajo', 'Atribución', 'Creatividad', 'Escalabilidad', 'Remarketing', 'Cuándo gana PMax', 'El mix honesto', 'FAQs'],
      prose: (<>
        <p><strong>Si vendes online en 2026, estás usando al menos una de estas tres: Google Ads, Meta Ads, TikTok Ads.</strong> La mayoría de las marcas de ecommerce usan las tres a la vez, sin un marco honesto para decidir cuál merece el próximo euro. Este artículo es ese marco &mdash; basado en aproximadamente &euro;2,1M de gasto ecommerce gestionado por pmax en Q1 2026, en 14 retainers activos entre la UE y el Reino Unido.</p>
        <p>Es opinionado. No va a halagar a todas las plataformas. Salta a la tabla comparativa si quieres la respuesta en 30 segundos.</p>

        <h2 id="tldr">Resumen &mdash; una línea por plataforma</h2>
        <ul>
          <li><strong>Google Ads</strong> es el sitio más barato para encontrar a alguien que ya quiere lo que vendes.</li>
          <li><strong>Meta Ads</strong> es el sitio más barato para crear demanda a escala &mdash; si puedes generar el volumen creativo.</li>
          <li><strong>TikTok Ads</strong> tiene el CPM más bajo de la sala &mdash; y es el lugar más fácil para perder dinero si tu velocidad de iteración creativa es lenta.</li>
        </ul>

        <h2 id="cpc-cpm">CPC y CPM en el mundo real &mdash; lo que pagamos en 2026</h2>
        <p>Los benchmarks publicados son inútiles porque la varianza es enorme. Lo siguiente es el rango mediano de nuestras cuentas activas de ecommerce en la UE durante Q1 2026 &mdash; no teórico, no oficial, simplemente lo que salió de los informes de gasto.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Métrica (mediana UE, Q1 2026)</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>CPM (&euro;)</th><td>&euro;15&ndash;&euro;55 Shopping &middot; &euro;30&ndash;&euro;120 marca</td><td>&euro;8&ndash;&euro;18 prospecting &middot; &euro;18&ndash;&euro;35 retargeting</td><td>&euro;3&ndash;&euro;8 prospecting</td></tr>
              <tr><th>CPC (&euro;)</th><td>&euro;0,40&ndash;&euro;2,20 Shopping &middot; &euro;1,20&ndash;&euro;6,50 marca</td><td>&euro;0,35&ndash;&euro;1,10</td><td>&euro;0,18&ndash;&euro;0,55</td></tr>
              <tr><th>CTR</th><td>3,5&ndash;9% Shopping</td><td>0,9&ndash;2,2%</td><td>0,6&ndash;1,5%</td></tr>
              <tr><th>Conversión mediana (desde el clic)</th><td>2,4&ndash;5,8%</td><td>0,9&ndash;2,2%</td><td>0,4&ndash;1,4%</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Lo que esto significa:</strong> un clic de Google Shopping cuesta 4&ndash;8 veces más que uno de TikTok &mdash; pero también convierte 4&ndash;10 veces mejor. El CPM es la unidad equivocada para ecommerce. CPA (o mejor, payback del CAC) es la única honesta.</p>

        <div className="cmp-takeaway">
          <span className="k">La conclusión</span>
          <p><strong>Si juzgas canales solo por CPM, vas a gastar de más en TikTok y de menos en Google.</strong> El alcance no es el objetivo. La atención pagada de gente que quiere y puede pagar el producto sí lo es.</p>
        </div>

        <h2 id="aov">AOV alto vs. AOV bajo &mdash; la palanca infravalorada</h2>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>AOV</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>&euro;20&ndash;&euro;60 (impulso)</th><td><span className="pill pill-mid">Medio</span> Margen comido por el CPC</td><td><span className="pill pill-good">Bueno</span> Punto dulce de Advantage+</td><td><span className="pill pill-good">Bueno</span> Camino viral nativo</td></tr>
              <tr><th>&euro;60&ndash;&euro;200 (considerado)</th><td><span className="pill pill-good">Bueno</span> El mejor encaje</td><td><span className="pill pill-good">Bueno</span> Fuerte con creatividad</td><td><span className="pill pill-mid">Medio</span> Necesita iteración</td></tr>
              <tr><th>&euro;200&ndash;&euro;800 (deliberado)</th><td><span className="pill pill-good">Excelente</span> Brand search domina</td><td><span className="pill pill-mid">Medio</span> Ciclos largos</td><td><span className="pill pill-bad">Débil</span> Intent equivocada</td></tr>
              <tr><th>&euro;800+ (lujo / B2B-adyacente)</th><td><span className="pill pill-good">Excelente</span> Microsoft Ads también</td><td><span className="pill pill-mid">Medio</span> Largos ciclos</td><td><span className="pill pill-bad">Débil</span> Audiencia desalineada</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="attribution">Atribución &mdash; lo que cada plataforma sobre-reclama</h2>
        <p>Las tres plataformas se atribuyen conversiones que no son suyas. Se diferencian en cuánto, y en lo fácil que es corregirlo.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Atribución</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>Ventana de clic por defecto</th><td>30 días clic, 1 día view</td><td>7 días clic, 1 día view</td><td>7 días clic, 1 día view</td></tr>
              <tr><th>Fix server-side</th><td>Enhanced Conversions + import offline</td><td>CAPI + eventos offline</td><td>Events API (aún madurando)</td></tr>
              <tr><th>Severidad de sobre-reclamación</th><td>~15&ndash;25%</td><td>~25&ndash;40%</td><td>~35&ndash;55%</td></tr>
              <tr><th>Puntuación de honestidad (subjetiva)</th><td>6/10</td><td>4/10</td><td>3/10</td></tr>
            </tbody>
          </table>
        </div>

        <p className="cmp-quote">&ldquo;En 2026 la atribución ya no es un problema de reporte. Es toda la brecha de rendimiento.&rdquo;</p>

        <h2 id="creative">Requisitos creativos &mdash; lo que cada plataforma realmente consume</h2>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Requisito creativo</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>Frecuencia de producción para mantener rendimiento</th><td>1&ndash;3 nuevos assets por trimestre</td><td>10&ndash;20 nuevos por <em>semana</em></td><td>15&ndash;30 nativos por <em>semana</em></td></tr>
              <tr><th>Tipo de creatividad ganadora</th><td>Feed de producto + texto responsivo</td><td>UGC, fundador a cámara</td><td>UGC nativo, hook-led</td></tr>
              <tr><th>Ventana de fatiga creativa</th><td>3&ndash;6 meses</td><td>2&ndash;4 semanas</td><td>5&ndash;14 días</td></tr>
            </tbody>
          </table>
        </div>

        <div className="cmp-takeaway">
          <span className="k">La conclusión</span>
          <p><strong>Si tu marca no puede producir 10 piezas frescas de Meta a la semana, no arranques Meta Ads.</strong> Lo mismo con 15 piezas nativas de TikTok. Lo decimos a los clientes con educación; pocas veces escuchan a la primera. La conversación se repite al mes tres.</p>
        </div>

        <h2 id="pmax">Cuándo gana Performance Max &mdash; y cuándo pierde</h2>
        <h3>PMax gana cuando&hellip;</h3>
        <ul>
          <li>la marca ya tiene <strong>fuerte demanda orgánica y de marca</strong>;</li>
          <li>el catálogo tiene <strong>margen consistente</strong> entre SKUs y el feed está limpio;</li>
          <li>existen <strong>datos de conversión profundos</strong> &mdash; señales first-party, eventos offline, value-based bidding;</li>
          <li>estás dispuesto a <strong>excluir brand search</strong> y gestionarla por separado.</li>
        </ul>
        <h3>PMax pierde cuando&hellip;</h3>
        <ul>
          <li>el catálogo tiene <strong>márgenes muy distintos</strong>;</li>
          <li>necesitas <strong>control quirúrgico</strong> sobre palabras clave concretas;</li>
          <li>brand search está siendo <strong>absorbido y contado dos veces</strong>;</li>
          <li>los datos de conversión son <strong>superficiales</strong> &mdash; sólo form fills.</li>
        </ul>

        <figure className="cmp-screenshot">
          <Image
            src="/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/pmax-branded-search-absorbed-attribution-2026.webp"
            alt="Informe de términos de búsqueda en Google Ads mostrando cómo Performance Max absorbe búsquedas de marca y se atribuye las conversiones — causa frecuente de ROAS inflado en cuentas de ecommerce 2026"
            title="Performance Max absorbiendo búsquedas de marca — informe de términos de búsqueda Google Ads Q1 2026"
            width={1600}
            height={900}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            loading="lazy"
          />
          <figcaption>Fig. 1 — Cuenta real: búsquedas de marca absorbidas por Performance Max y acreditadas como conversiones PMax. El ROAS reportado parece sólido sobre el papel &mdash; la mayor parte es demanda de marca capturada, no nuevos clientes adquiridos a través de paid media.</figcaption>
        </figure>

        <p className="cmp-quote">&ldquo;PMax suele superar a Meta cuando ya existe demanda de búsqueda de marca. Cuando no existe, normalmente gana Meta &mdash; siempre que el volumen creativo esté ahí.&rdquo;</p>

        <h2 id="the-honest-mix">El mix honesto &mdash; lo que solemos recomendar</h2>
        <p>Si hoy nos pregunta un nuevo cliente de ecommerce cómo repartir un presupuesto mensual de &euro;30.000, sin más contexto:</p>
        <ul>
          <li><strong>~55% Google Ads</strong> &mdash; Performance Max + Search bien estructurada, Brand separado.</li>
          <li><strong>~35% Meta Ads</strong> &mdash; Advantage+ Shopping para prospección, DPA para retargeting, 10+ creatividades nuevas por semana.</li>
          <li><strong>~10% TikTok Ads</strong> &mdash; Spark Ads sobre contenido de creator, solo con pipeline creativa funcionando.</li>
        </ul>

        <h2 id="closing">Cierre &mdash; elige lo que encaja, no lo que grita más</h2>
        <p>La mayoría de marcas no tienen un &ldquo;problema con Meta&rdquo; ni un &ldquo;problema con TikTok&rdquo;. Tienen un <strong>problema de throughput creativo</strong>, un <strong>problema de atribución</strong> o un <strong>problema de catálogo</strong> &mdash; y culpan a la plataforma. Arregla la restricción real, y el mix de canales se ordena solo en un trimestre.</p>
        <p>Si quieres un diagnóstico de una página sobre dónde fuga tu inversión entre Google, Meta y TikTok, hacemos una llamada gratuita de 30 minutos cada semana. <a href="/es/contact/?topic=channel-mix-audit">Reserva aquí</a> &mdash; sin slides, sin venta.</p>
        <p>Relacionado: nuestro <a href="/es/services/google-ads/">servicio de Google Ads &amp; Performance Max</a>, nuestro <a href="/es/services/paid-social/">servicio de paid social</a> (Meta &amp; TikTok), nuestra <a href="/es/services/analytics/">configuración de analítica y atribución</a>, nuestro <a href="/es/industries/ecommerce/">playbook de marketing para ecommerce</a> &mdash; y <a href="/es/blog/pinterest-ads-home-interiors-local-2026/">para quién funcionan realmente los Pinterest Ads</a>.</p>
        <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Actualizado 26 mayo 2026 &middot; Revisión mensual &middot; Base &euro;2,1M Q1 2026</p>
      </>),
    },
    'pinterest-ads-home-interiors-local-2026': {
      toc: ["¿Puede usarlo cualquiera?", "Para quién funciona", "Estores y decoración", "Retargeting", "Estrategia multiplataforma", "Creatividades", "Qué cuesta", "El veredicto", "Preguntas frecuentes"],
      faqs: [
        { q: '¿Puede cualquiera usar Pinterest Ads?', a: 'Casi. Necesitas una cuenta de empresa gratuita de Pinterest y un sitio verificable, y Ads Manager es self-serve — así que un propietario en solitario puede lanzar sin agencia. La única barrera real es geográfica: Pinterest Ads no están disponibles en todos los países, aunque sí en la mayor parte de Europa, incluyendo España, Alemania, Reino Unido y la UE.' },
        { q: '¿Para quién funcionan realmente los Pinterest Ads?', a: 'Compras visualmente planificadas y consideradas: decoración del hogar e interiores, estores y mobiliario, bodas, moda y belleza, alimentación y DIY, viajes. El hilo común es gente planificando una compra futura con semanas de antelación. Las categorías de impulso, commodity y orientadas al precio tienden a no rendir.' },
        { q: '¿Cómo funciona el retargeting de Pinterest?', a: 'Instala el Pinterest tag (o Conversions API) y podrás hacer retargeting de visitantes del sitio, subir una lista de clientes hasheada (mínimo ~100 coincidencias), hacer retargeting de personas que interactuaron con tus Pins orgánicos, crear audiencias actalike y ejecutar retargeting dinámico que muestre a las personas los productos exactos que vieron de un feed de catálogo.' },
        { q: '¿Puede un negocio local con un showroom usar Pinterest Ads?', a: 'Sí. Geolocaliza la entrega a la ciudad del showroom, códigos postales o un radio alrededor de la tienda, y usa creatividades específicas del lugar — idealmente con la dirección de la tienda. Para un showroom local, Pinterest funciona mejor como una capa de una estrategia de retargeting multiplataforma junto con vídeo de YouTube y display estático.' },
        { q: '¿Cuánto cuestan los Pinterest Ads en 2026?', a: 'Baratos en media: CPC típicamente €0,10–€1,50, CPM alrededor de €2–€5. El bajo coste es un arma de doble filo — es fácil gastar en alcance que nunca convierte, así que el coste por adquisición (o por visita cualificada al showroom) es el único número que importa.' },
      ],
      prose: (<>
        <p><strong>«¿Puede cualquiera usar Pinterest Ads?»</strong> es la pregunta que recibimos. La respuesta corta: sí &mdash; y por eso precisamente la mayoría que los usa no debería. La plataforma es self-serve, el media es barato y la barrera de entrada es casi nula. Nada de eso te dice si funcionará para <em>tu</em> negocio. Este artículo responde la pregunta que deberías hacerte: ¿para quién es Pinterest realmente bueno, y cómo se opera para que sea rentable?</p>

        <h2 id="can-anyone">¿Puede cualquiera usar Pinterest Ads? Técnicamente, casi.</h2>
        <p>Tres cosas separan un negocio de una campaña de Pinterest activa &mdash; y solo una es una barrera real.</p>
        <ul>
          <li><strong>Una cuenta de empresa de Pinterest gratuita.</strong> Cinco minutos. Cualquiera puede crearla.</li>
          <li><strong>Un sitio web verificado.</strong> Un pequeño paso de DNS o meta tag. No es una barrera.</li>
          <li><strong>Disponibilidad en tu país.</strong> Esta es la única barrera real. Pinterest Ads no están activos en todas las regiones &mdash; pero <em>sí</em> están disponibles en la mayor parte de Europa, incluidos España, Alemania, Austria, Reino Unido y la UE. Si abres Ads Manager y ves un mensaje de &ldquo;no disponible en tu región&rdquo;, ese es tu bloqueo. Si no, estás libre.</li>
        </ul>
        <p>Fíjate en lo que <em>no</em> aparece en esa lista: presupuestos mínimos, tamaño de empresa, agencia. Un fundador en solitario con &euro;300 al mes y un sitio verificado puede lanzar una campaña de Pinterest esta tarde.</p>

        <div className="cmp-takeaway">
          <span className="k">La conclusión</span>
          <p><strong>«¿Puedo usar Pinterest Ads?» es la pregunta equivocada.</strong> Cualquiera puede. La pregunta correcta es si las personas que compran lo que vendes usan Pinterest para planificar esa compra. Para algunas categorías la respuesta es un sí rotundo. Para otras, gastarás dinero barato en atención que nunca convierte.</p>
        </div>

        <h2 id="who-its-for">Para quién funciona realmente Pinterest</h2>
        <p>Pinterest es un motor de planificación visual. La gente acude a él para planificar un proyecto futuro &mdash; una reforma, una boda, un armario, una cena, un viaje &mdash; normalmente semanas antes de comprar. Ese único hecho de comportamiento decide quién gana en la plataforma y quién desperdicia dinero.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Categoría</th><th>Fit con Pinterest</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><th>Decoración del hogar e interiores</th><td><span className="pill pill-good">Excelente</span></td><td>La categoría nativa de Pinterest. Estores, mobiliario, iluminación, pintura &mdash; todo planificado visualmente, semanas antes.</td></tr>
              <tr><th>Bodas y eventos</th><td><span className="pill pill-good">Excelente</span></td><td>La ventana de planificación más larga de cualquier compra de consumidor. Pinterest es el moodboard por defecto.</td></tr>
              <tr><th>Moda, belleza y joyería</th><td><span className="pill pill-good">Fuerte</span></td><td>Muy visual, aspiracional, comportamiento de guardar-y-volver.</td></tr>
              <tr><th>Alimentación, recetas y DIY</th><td><span className="pill pill-good">Fuerte</span></td><td>Intención de guardar para después; genial para marcas basadas en contenido.</td></tr>
              <tr><th>Viajes y hostelería</th><td><span className="pill pill-mid">Bueno</span></td><td>Fuerte para inspiración, más débil en atribución de reservas directas.</td></tr>
              <tr><th>B2B y SaaS</th><td><span className="pill pill-mid">Nicho</span></td><td>Menor volumen, pero los usuarios B2B que están muestran intención real. Raramente canal primario.</td></tr>
              <tr><th>Impulso / commodity / orientado al precio</th><td><span className="pill pill-bad">Débil</span></td><td>Mentalidad equivocada. Los usuarios de Pinterest planifican, no compran por impulso.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Si vendes algo en las dos primeras filas, Pinterest merece un presupuesto de prueba antes que casi cualquier otro canal &ldquo;secundario&rdquo;. Si estás en la última fila, pon el dinero en Google y Meta.</p>

        <h2 id="window-coverings">Por qué una tienda local de estores está más cerca del punto óptimo que la mayoría del ecommerce</h2>
        <p>Aquí está la parte que la mayoría de guías se pierden. La categoría más fuerte de Pinterest &mdash; interiores y decoración del hogar &mdash; está dominada exactamente por el tipo de compra considerada, de alto valor y planificada visualmente que vende un negocio de estores, persianas o toldos. Alguien que planifica nuevas soluciones para ventanas pasará semanas guardando habitaciones que le gustan antes de llamar jamás a un establecimiento.</p>
        <p>Lo que convierte al showroom local en un encaje inusualmente bueno: el comprador ya está en Pinterest, ya está en modo planificación, ya está guardando la estética que tú vendes. El trabajo no es crear demanda &mdash; es estar presente, localmente, mientras planifica, y traerlo de vuelta una vez que ha visitado tu web o tu tienda.</p>

        <div className="cmp-quote">&ldquo;Para interiores y estores, Pinterest no es un canal de generación de demanda. Es un canal de captura de demanda que casualmente parece inspiración.&rdquo;</div>

        <h2 id="retargeting">Cómo funciona el retargeting de Pinterest de verdad</h2>
        <p>El retargeting es donde Pinterest se gana el sueldo en compras consideradas, porque la ventana de planificación es tan larga que un solo contacto casi nunca es suficiente. Hay cinco mecanismos, y la mayoría de marcas usa uno e ignora el resto.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Tipo de audiencia</th><th>Qué hace</th><th>Requisito de configuración</th></tr></thead>
            <tbody>
              <tr><th>Retargeting de visitantes del sitio</th><td>Vuelve a impactar a personas que visitaron tu web o páginas específicas.</td><td>Pinterest tag (o Conversions API) instalado en todo el sitio.</td></tr>
              <tr><th>Targeting por lista de clientes</th><td>Sube emails hasheados o IDs de publicidad móvil para impactar &mdash; o excluir &mdash; clientes existentes.</td><td>CSV de contactos hasheados; mínimo ~100 coincidencias para activar.</td></tr>
              <tr><th>Audiencias de engagement</th><td>Impacta a personas que guardaron, hicieron clic o vieron tus Pins orgánicos o anuncios.</td><td>Dominio verificado y actividad de Pins orgánicos.</td></tr>
              <tr><th>Audiencias Actalike</th><td>El lookalike de Pinterest &mdash; encuentra nuevos usuarios similares a tus mejores clientes.</td><td>Una audiencia de origen (clientes, visitantes del sitio o engagers).</td></tr>
              <tr><th>Retargeting dinámico</th><td>Muestra a las personas los productos exactos que vieron, extraídos en tiempo real de un feed de catálogo.</td><td>Feed de catálogo + Pinterest tag rastreando eventos Checkout, AddToCart y PageVisit. Objetivo Catalog Sales. No disponible en placement de Búsqueda.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Para un negocio con feed de productos, el retargeting dinámico es el de mayor ROI de los cinco &mdash; muestra a las personas exactamente el estor, el sofá o la lámpara que ya miraron, con precios en tiempo real. Para un showroom local sin catálogo de ecommerce, el retargeting de visitantes del sitio más las audiencias de engagement hacen el trabajo principal.</p>

        <div className="cmp-takeaway">
          <span className="k">La conclusión</span>
          <p><strong>Instala el Pinterest tag antes de gastar un euro.</strong> Sin él no tienes audiencias de visitantes del sitio, ni retargeting dinámico, ni datos de conversión, ni forma de saber si algo de esto funcionó. Las marcas que fracasan en Pinterest casi siempre se saltaron este paso y juzgaron la plataforma solo por prospección.</p>
        </div>

        <h2 id="cross-platform">La estrategia de retargeting multiplataforma &mdash; Pinterest, YouTube y display, juntos</h2>
        <p>Toma un distribuidor local de Luxaflex con un showroom. Ya hace retargeting con display estático a personas que visitaron la web. El siguiente paso &mdash; bueno &mdash; es añadir retargeting de <em>vídeo</em> en YouTube con nuevo material del showroom y branding que incluya la dirección real de la tienda. Pinterest es la tercera capa de esa misma idea.</p>
        <p>La lógica es simple: el retargeting de una plataforma es un toque. Tres plataformas coordinadas son una presencia. Una persona que visitó la web del showroom una vez verá, durante las semanas siguientes:</p>
        <ul>
          <li><strong>En YouTube</strong> &mdash; vídeo corto del showroom, los productos en una habitación real, la dirección de la tienda en pantalla.</li>
          <li><strong>En Pinterest</strong> &mdash; las mismas habitaciones como pins guardables y amigables para la planificación, geolocalizados al área de influencia del showroom.</li>
          <li><strong>En display estático</strong> &mdash; el recordatorio siempre activo que mantiene la marca presente entre los touchpoints mayores.</li>
        </ul>

        <div className="cmp-takeaway">
          <span className="k">El detalle local que importa</span>
          <p><strong>Geolocaliza todo al área de influencia del showroom.</strong> Pinterest permite restringir la entrega a ciudades, códigos postales o un radio alrededor de la tienda. No tiene sentido hacer retargeting a alguien a 400&nbsp;km con material de un showroom al que nunca va a ir.</p>
        </div>

        <h2 id="creative">Creatividades &mdash; qué premia Pinterest y qué se rechaza</h2>
        <p>Pinterest es la plataforma menos tolerante con los anuncios que &ldquo;parecen anuncios&rdquo;. Es un entorno de descubrimiento; la gente está ahí para planificar, no para que le vendan. Las creatividades que respetan eso se aprueban rápido y funcionan.</p>
        <ul>
          <li><strong>Vertical, 1000&times;1500px (2:3).</strong> La plataforma está construida para ello.</li>
          <li><strong>Texto superpuesto mínimo.</strong> Pinterest prefiere imágenes limpias. Solo frases cortas.</li>
          <li><strong>Iluminación cálida y natural; habitaciones reales.</strong> El contexto lifestyle supera el producto sobre fondo blanco en interiores.</li>
          <li><strong>Logo presente pero discreto.</strong> Con marca, pero sin agresividad.</li>
          <li><strong>Enfocado en ideas, no agresivo.</strong> &ldquo;Aquí hay una habitación que podrías tener&rdquo; supera a &ldquo;50% de descuento este fin de semana&rdquo;.</li>
          <li><strong>Una landing page que coincide con el pin.</strong> Pinterest revisa todo el recorrido. Una discrepancia entre anuncio y página es el motivo de rechazo más común.</li>
        </ul>

        <h2 id="what-it-costs">Qué cuesta &mdash; y la trampa que lo acompaña</h2>
        <p>Pinterest es barato en media &mdash; CPC típicamente alrededor de &euro;0,10&ndash;&euro;1,50, CPM alrededor de &euro;2&ndash;&euro;5. Es una fracción de Google Search y frecuentemente por debajo de Meta.</p>
        <p>El media barato es exactamente la trampa. El bajo coste hace peligrosamente fácil gastar en alcance que parece productivo y no convierte nada. <strong>Coste por adquisición &mdash; o para un showroom, coste por visita cualificada o consulta &mdash; es el único número que decide si Pinterest permanece en el mix.</strong></p>

        <h2 id="verdict">El veredicto honesto</h2>
        <p>Pinterest Ads en 2026 son genuinamente buenos para un conjunto específico e identificable de negocios: hogar e interiores, bodas, moda, alimentación, DIY &mdash; cualquier cosa comprada mediante planificación visual a lo largo de una ventana larga. Para estos, es uno de los canales más infravalorados del paid media. Para un showroom local de interiorismo o estores, no es un largo recorrido &mdash; está cerca del uso central de la plataforma, y encaja perfectamente en una estrategia de retargeting multiplataforma junto con vídeo de YouTube y display estático.</p>
        <p>Para todos los demás &mdash; ecommerce de commodity, productos de impulso, la mayoría del B2B, todo lo orientado al precio &mdash; es un canal de &ldquo;quizás más adelante&rdquo;. Primero haz bien Google y Meta.</p>

        <h2 id="closing">¿Quieres saber si Pinterest encaja en tu negocio?</h2>
        <p>Gestionamos paid media &mdash; Google, Meta, Microsoft, TikTok y Pinterest &mdash; para marcas de toda Europa, y te diremos con honestidad si Pinterest pertenece a tu mix o si el presupuesto está mejor en otro lugar. <a href="/es/contact/?topic=pinterest-ads">Reserva una llamada gratuita de 30 minutos</a>. Sin slides, sin venta.</p>
        <p>Lectura relacionada: nuestra <a href="/es/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">comparativa Google Ads vs. Meta vs. TikTok para ecommerce</a> y nuestro <a href="/es/services/paid-social/">servicio de paid social</a>.</p>
        <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Actualizado 1 junio 2026 &middot; Revisión mensual &middot; pmax &middot; Calvi&agrave;, Mallorca</p>
      </>),
    },
    'free-website-design': {
      title: 'Rediseñamos tu web gratis. Esto es lo que recibimos a cambio.',
      deck: 'Diseñamos y construimos webs sin coste inicial. A cambio, gestionamos tu publicidad de pago. El trato completo: cómo funciona, a quién va dirigido y qué implica una reconstrucción real.',
      toc: [
        'Por qué lo ofrecemos',
        'Cómo funciona el trato exactamente',
        'Quién cumple los requisitos',
        'Una reconstrucción real: Portals Properties',
        'Qué conservas tú',
        'Cómo empezar',
      ],
      faqs: [
        {
          q: '¿Qué incluye el diseño web gratuito de pmax?',
          a: 'Todo, desde la estrategia hasta el lanzamiento: diseño UX, arquitectura de la información, dirección de contenidos, desarrollo, optimización de conversión y puesta en marcha. La web se construye sobre una tecnología moderna y rápida, con las Core Web Vitals desde el primer commit. Eres el propietario del sitio sin condiciones — sin plataformas propietarias, sin licencias mensuales, sin ataduras.',
        },
        {
          q: '¿Hay una inversión mínima en publicidad para acceder al diseño web gratuito?',
          a: 'Lo hablamos caso por caso, pero el trato funciona habitualmente para empresas que invierten 1.500 €/mes o más en publicidad de pago — en cualquier plataforma: Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain u otras — o para empresas con un plan firme y presupuestado para empezar. Por debajo de ese nivel, los números no cuadran para ninguna de las dos partes.',
        },
        {
          q: '¿De quién es la web después de que pmax la construya?',
          a: 'Tuya, sin condiciones. El dominio, el código fuente, el proveedor de hosting y todos los activos son tuyos desde el día del lanzamiento. Si en algún momento terminas el acuerdo de gestión publicitaria, la web se queda contigo. No construimos en plataformas propietarias ni usamos la titularidad del sitio como mecanismo de retención.',
        },
        {
          q: '¿Cuánto tiempo tarda una reconstrucción web gratuita?',
          a: 'Normalmente entre seis y diez semanas desde el inicio de la estrategia hasta el lanzamiento. La variable principal es la disponibilidad de contenido por tu parte — cuanto antes puedas proporcionar fotografías, textos e información sobre productos o servicios, más rápido avanzamos.',
        },
        {
          q: '¿Funciona el trato si actualmente no hago publicidad?',
          a: 'A veces. Si tienes un plan firme para empezar con publicidad de pago y el presupuesto para comprometerte, merece la pena hablar. Lo que no funciona son las consultas de empresas sin inversión publicitaria actual o prevista — el trato está diseñado en torno a una relación de gestión de medios de pago, no a un encargo de diseño web independiente.',
        },
      ],
      prose: (
        <>
          <p>La mayor&iacute;a de presupuestos de dise&ntilde;o web arrancan en 3.000 &euro;. Reconstruir una web establecida &mdash;cambiar de plataforma, reorganizar la estructura, reescribir los textos&mdash; suele costar bastante m&aacute;s. Nosotros lo hacemos gratis.</p>
          <p>No es una oferta se&ntilde;uelo con trampa en la letra peque&ntilde;a. El trato es sencillo, y la explicaci&oacute;n tambi&eacute;n.</p>

          <h2 id="why-we-offer-this">Por qu&eacute; lo ofrecemos</h2>
          <p>Gestionamos publicidad de pago para empresas de toda Europa &mdash;Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain y m&aacute;s. El principal obst&aacute;culo para el rendimiento de las campa&ntilde;as casi nunca son los propios anuncios. Es la web.</p>
          <p>Una campa&ntilde;a bien estructurada que env&iacute;a tr&aacute;fico de alta intenci&oacute;n a un sitio lento, confuso o que convierte mal quema la mayor parte del presupuesto antes de poder funcionar. Hemos heredado suficientes situaciones as&iacute; como para saber exactamente cu&aacute;nto cuestan: normalmente entre el 40 % y el 70 % del volumen de conversi&oacute;n potencial, perdido antes de que se env&iacute;e un formulario o se a&ntilde;ada un producto al carrito.</p>
          <p>No podemos mejorar los resultados de un cliente sin arreglar la p&aacute;gina donde aterrizan los anuncios. Y pedirle a un nuevo cliente que gaste 5.000 &euro; en una reconstrucci&oacute;n web antes de haber visto un solo mes de resultados con una nueva agencia es una conversaci&oacute;n dif&iacute;cil &mdash;con raz&oacute;n.</p>
          <p>As&iacute; que cambiamos la estructura. Nosotros asumimos la construcci&oacute;n de la web. T&uacute; nos contratas para gestionar tu publicidad.</p>

          <h2 id="what-the-deal-looks-like">C&oacute;mo funciona el trato exactamente</h2>
          <p>Sin plataformas propietarias. Sin cl&aacute;usulas de permanencia. Sin &laquo;gratuito&raquo; que se convierte en una cuota mensual a los seis meses. La mec&aacute;nica:</p>
          <p><strong>Dise&ntilde;amos y construimos tu web.</strong> Esto incluye estrategia UX, arquitectura de la informaci&oacute;n, dise&ntilde;o de p&aacute;ginas orientado a la conversi&oacute;n, direcci&oacute;n de contenidos, desarrollo y lanzamiento. El sitio se construye sobre una tecnolog&iacute;a moderna y r&aacute;pida &mdash;Core Web Vitals desde el primer commit. Recibes el sitio terminado y eres el propietario absoluto desde el primer d&iacute;a.</p>
          <p><strong>Nos contratas para gestionar tu publicidad de pago.</strong> El compromiso m&iacute;nimo lo discutimos caso por caso. El trato tiene sentido para empresas con un presupuesto publicitario existente &mdash;habitualmente 1.500 &euro;/mes o m&aacute;s en inversi&oacute;n activa, o con un plan firme y presupuestado para empezar. Gestionamos los canales que tengan sentido para tu negocio: Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain o cualquier combinaci&oacute;n.</p>
          <p><strong>Trabajamos en las dos cosas juntos.</strong> Los anuncios y la web no son proyectos separados. Los briefings creativos influyen en las decisiones de las landing pages. Los datos de rendimiento del sitio informan la estrategia de pujas. Los textos probados en anuncios de b&uacute;squeda mejoran los titulares de las p&aacute;ginas. Ambos se retroalimentan de una manera que una agencia de dise&ntilde;o web y una de medios trabajando por separado nunca consiguen replicar.</p>

          <h2 id="who-qualifies">Qui&eacute;n cumple los requisitos</h2>
          <p>Probablemente encajas si:</p>
          <ul>
            <li>Haces publicidad de pago de forma interna o con una agencia actual y no est&aacute;s obteniendo el resultado esperado en coste por lead o ROAS &mdash;en cualquier plataforma: Google, Meta, TikTok, LinkedIn, Pinterest, Outbrain u otras</li>
            <li>Inviertes entre 1.500 &euro; y 25.000 &euro;/mes en publicidad de pago</li>
            <li>Tu web tiene m&aacute;s de tres a&ntilde;os o no se construy&oacute; pensando en la conversi&oacute;n</li>
            <li>Operas en un sector con transacciones de valor real: inmobiliaria, hosteler&iacute;a, servicios profesionales, e-commerce, energ&iacute;as renovables, n&aacute;utica</li>
          </ul>
          <p>Es menos probable que encajes si no tienes presupuesto publicitario actual ni planificado, si solo buscas una agencia de dise&ntilde;o web, o si tu negocio todav&iacute;a no genera ingresos. El trato de <a href="/es/services/conversion-design/">redise&ntilde;o web</a> gratuito est&aacute; dise&ntilde;ado en torno a una relaci&oacute;n de gesti&oacute;n de medios de pago &mdash;sin eso, no tiene sentido para ninguna de las partes.</p>
          <p>Trabajamos con empresas en Espa&ntilde;a, Alemania, el Reino Unido y la UE en general.</p>

          <h2 id="portals-properties">Una reconstrucci&oacute;n real: Portals Properties</h2>
          <p>Portals Properties es una agencia inmobiliaria boutique ubicada en Puerto Portals, Mallorca, especializada en la venta de propiedades y alquileres de larga duraci&oacute;n para compradores brit&aacute;nicos. Cuando llegaron a nosotros en el cuarto trimestre de 2025, invert&iacute;an 6.200 &pound;/mes en Google Ads y generaban unas 28 consultas cualificadas al mes &mdash;un coste por lead cualificado de 221 &pound;.</p>
          <p>Las campa&ntilde;as estaban razonablemente bien estructuradas. El problema era la web.</p>
          <p>Construida en 2019. Core Web Vitals: 42 en m&oacute;vil. El buscador de propiedades requer&iacute;a cuatro clics antes de que apareciera un formulario de contacto. La imagen principal era un stock. El formulario de consulta ten&iacute;a once campos, incluyendo tres que preguntaban lo mismo de formas distintas.</p>
          <p>Reconstruimos el sitio en ocho semanas, en paralelo a la transici&oacute;n de las cuentas publicitarias. La nueva web carga en menos de 1,5 segundos en m&oacute;vil (Core Web Vitals: 91), muestra un buscador de propiedades y un formulario de dos campos en la home, sustituye las fotos de stock por im&aacute;genes del propio equipo y un v&iacute;deo de tour de 90 segundos, y muestra precios de venta reales y testimonios de clientes en cada ficha &mdash;porque los compradores de inmuebles en Mallorca eligen a su agente tanto como eligen la propiedad.</p>
          <p>Tras 14 semanas con el sitio reconstruido y nuestra gesti&oacute;n de Google Ads funcionando juntos:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>M&eacute;trica</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Antes</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Despu&eacute;s (14 semanas)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Leads cualificados / mes', before: '28', after: '71 (+154 %)' },
                  { metric: 'Coste por lead cualificado', before: '£221', after: '£94' },
                  { metric: 'ROAS Google Ads', before: '1,9×', after: '4,6×' },
                  { metric: 'Core Web Vitals — móvil', before: '42 / 100', after: '91 / 100' },
                  { metric: 'Formularios org&aacute;nicos / mes', before: '11', after: '21' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>El presupuesto publicitario no cambi&oacute;. Lo que cambi&oacute; fue ad&oacute;nde llegaba el tr&aacute;fico &mdash;y qu&eacute; encontraba al llegar.</p>

          <h2 id="what-you-keep">Qu&eacute; conservas t&uacute;</h2>
          <p>La web es tuya. Sin condiciones. Dominio, c&oacute;digo fuente, decisiones de hosting, todos los activos &mdash;todo tuyo desde el primer d&iacute;a. Si terminas el acuerdo publicitario, la web se va contigo, intacta.</p>
          <p>Lo mismo aplica a tus cuentas publicitarias. Tu cuenta de Google Ads permanece bajo tu correo electr&oacute;nico. Tu Meta Business Manager es tuyo. Nosotros operamos dentro de ambas como gestores, no como propietarios. El historial de campa&ntilde;as, los datos de audiencia y las bibliotecas de creatividades pertenecen a tu empresa, no a la nuestra.</p>
          <p>Somos directos sobre esto porque lo contrario &mdash;agencias que se quedan con la propiedad de tus cuentas y tu web&mdash; no es ninguna rareza, y genera problemas serios para las empresas que quieren cambiar o renegociar m&aacute;s adelante. Hemos heredado suficientes de esas situaciones como para saber lo que cuestan. Lo hemos convertido en un principio fundamental hacer exactamente lo contrario.</p>

          <h2 id="how-to-start">C&oacute;mo empezar</h2>
          <p>Cu&eacute;ntanos tu inversi&oacute;n publicitaria actual, tu web y el resultado que buscas. La primera llamada es de 30 minutos y corre por nuestra cuenta.</p>
          <p>Te diremos con claridad si tu situaci&oacute;n encaja con el trato de dise&ntilde;o web gratuito y, si no, c&oacute;mo es la alternativa honesta. No aceptamos todos los proyectos &mdash;y no te diremos lo contrario.</p>
          <h2>&iquest;Listo para hablar?</h2>
          <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=free-website-design">cu&eacute;ntanos brevemente tu situaci&oacute;n</a> y te respondemos en un d&iacute;a laborable. Primera conversaci&oacute;n: 30 minutos, sin coste.</p>
        </>
      ),
    },
    'google-ads-agency-mallorca': {
      seoTitle: 'Cómo elegir una agencia de Google Ads en Mallorca | pmax',
      title: 'Cómo elegir una agencia de Google Ads en Mallorca — y las preguntas que las distinguen',
      toc: ['Por qué Mallorca es diferente', 'Lo que la mayoría de agencias ignoran', 'Cómo reconocer una buena agencia de Google Ads en Mallorca', 'Números reales de cuentas que gestionamos aquí', 'La pregunta que vale la pena hacer antes de firmar'],
      prose: (<>
        <p>Hay muchas agencias de Google Ads en Mallorca. Y en Madrid. Y en Barcelona, que también dicen trabajar en Mallorca. La mayoría venden el mismo paquete: campañas, un informe mensual en PDF y una llamada de seguimiento. Las tarifas van por porcentaje de inversión. Las campañas se configuran igual que para un negocio en la península.</p>
        <p>El problema: Mallorca no es Madrid. El mercado tiene particularidades reales que la mayoría de las agencias &mdash;especialmente las del continente&mdash; no adaptan.</p>
        <h2>Por qué Mallorca es diferente</h2>
        <p>Tres variables impulsan la diferencia:</p>
        <ol>
          <li><strong>Complejidad lingüística.</strong> Tus clientes buscan en español, alemán, inglés y a veces en mallorquín &mdash;muchas veces el mismo perfil de cliente, en varias sesiones, antes de decidir. Una campaña construida solo sobre palabras clave en español pierde entre el 40 y el 60&nbsp;% del intento de búsqueda comercial según la temporada. La mayoría de las agencias no tienen la capacidad operativa para construir campañas en los cuatro idiomas.</li>
          <li><strong>Estacionalidad pronunciada.</strong> Las 12 semanas entre junio y septiembre concentran el 50&ndash;70&nbsp;% de la facturación anual en hostelería y turismo. Una campaña con presupuesto plano todo el año destruye valor en temporada baja. Las estrategias de puja deben construirse sobre la curva real de demanda, no sobre el promedio anual.</li>
          <li><strong>Geolocalización predeterminada incorrecta.</strong> Google Ads viene por defecto con «Presencia o interés» como configuración de ubicación. Para un negocio local en Mallorca, esto significa mostrar anuncios a cualquier persona en España que haya mostrado algún interés en la isla &mdash;millones de personas, muy pocas de ellas clientes reales. Hay que cambiarlo el primer día. Muchas agencias no lo han hecho.</li>
        </ol>
        <h2>Lo que la mayoría de agencias ignoran</h2>
        <p>Más allá de lo básico, hay tres elementos que separan una configuración que funciona de una que técnicamente está activa pero rinde por debajo de su potencial.</p>
        <p><strong>Calidad del tracking de conversiones.</strong> Para negocios con ubicación física, la conversión «Store Visits» de Google es gratuita y la mayoría de agencias no la han configurado. Tracking de llamadas, importación de conversiones offline desde CRM &mdash;si la cuenta solo optimiza hacia formularios completados, la señal está mal, y la optimización también.</p>
        <p><strong>Datos de rendimiento por idioma.</strong> Si no puedes separar el coste por conversión por idioma del anuncio y por época del año, estás operando a ciegas. Los turistas alemanes no se comportan igual que los residentes españoles. Una campaña que mezcla ambos sin separarlos promedia sus diferencias y pierde en ambos frentes.</p>
        <p><strong>Curvas de presupuesto estacional.</strong> Junio&ndash;septiembre no es donde recortas. Enero&ndash;marzo es cuando bajas. La mayoría de agencias del continente aplican el mismo gasto mensual todo el año y lo llaman «optimizado». No lo es.</p>
        <h2>Cómo reconocer una buena agencia de Google Ads en Mallorca</h2>
        <p>Tres preguntas que revelan si una agencia entiende Mallorca o aplica una plantilla genérica:</p>
        <p><strong>Pídeles que desglosen el CPC efectivo por idioma y mes, no solo por campaña.</strong> Si no pueden, no están gestionando la cuenta: la están observando.</p>
        <p><strong>Pregunta cómo cobran.</strong> El porcentaje de inversión le da a la agencia un incentivo económico para recomendar más presupuesto, no mejores resultados. Las tarifas fijas alinean los intereses. No todas las agencias funcionan así &mdash;pregúntalo directamente y conviértelo en condición.</p>
        <p><strong>Pregunta qué cubre el tracking de conversiones de la cuenta.</strong> Una buena respuesta abarca: formularios completados, llamadas telefónicas, visitas a tienda y &mdash;si tienes CRM&mdash; importación de conversiones offline. Una respuesta vaga es una señal de alarma.</p>
        <h2>Números reales de cuentas que gestionamos aquí</h2>
        <p>Estos son promedios reales de cuentas de Q1&ndash;Q2 de 2026. Los compartimos porque las afirmaciones vagas sobre «mejor rendimiento» son la forma en que las malas agencias se venden.</p>
        <ul>
          <li>CPC medio en hostelería en Mallorca (alemán + inglés): 0,67&ndash;1,40&nbsp;€ según temporada y tipo de concordancia</li>
          <li>Tasa de conversión media en formularios de captación de leads inmobiliarios: 2,8&ndash;5,1&nbsp;%</li>
          <li>Reducción de gasto ineficiente al cambiar de «Presencia o interés» a «Solo presencia»: típicamente un 35&ndash;45&nbsp;% menos de volumen de impresiones, coste por conversión un 28&nbsp;% inferior de media</li>
          <li>Tiempo mínimo hasta que los datos son significativos en un mercado local de bajo volumen: 6&ndash;8 semanas</li>
        </ul>
        <h2>La pregunta que vale la pena hacer antes de firmar</h2>
        <p>Pide a la agencia que explique, concretamente, cómo estructuraría una campaña para un negocio con tu perfil de cliente. No en general. Para tu tipo de cliente, en tu geografía, en tus idiomas.</p>
        <p>Si la respuesta es vaga &mdash;«montaríamos Google Ads y lo iríamos optimizando»&mdash; ya tienes la respuesta.</p>
        <p>Lecturas relacionadas: nuestra <a href="/es/agencia-google-ads-espana/">agencia de Google Ads en España</a>, nuestra guía de <a href="/es/blog/google-ads-mallorca/">targeting local en Mallorca</a> y la <a href="/es/blog/how-to-advertise-business-mallorca/">guía completa de publicidad digital en Mallorca</a>.</p>
        <h2>¿Necesitas ayuda con esto?</h2>
        <p>Si algo de lo anterior te resulta familiar, <a href="/es/contact/?topic=google-ads-agency-mallorca">cuéntanos brevemente tu situación</a> y te respondemos en un día laborable. Primera conversación: 30 minutos, sin coste.</p>
      </>),
    },
  } as Record<string, LocalizedBlogDetail>,
}

export type EsTranslations = typeof es
