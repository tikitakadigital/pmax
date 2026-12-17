import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef, serviceSchema } from '@/lib/schema'

export function generateStaticParams() {
  return [{ lang: 'es' }]
}

const URL = 'https://pmax.online/es/agencia-google-ads-ecommerce/'
const DESC = 'Shopping y Performance Max para tiendas online en España y Europa: feed, objetivos por margen y marca aparte. Tarifa fija, nunca un % de la inversión.'

export const metadata: Metadata = {
  title: 'Agencia Google Ads ecommerce en España | pmax',
  description: DESC,
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/google-ads-agency-ecommerce-spain/',
      de: 'https://pmax.online/de/google-ads-agentur-ecommerce/',
      es: URL,
      'x-default': 'https://pmax.online/google-ads-agency-ecommerce-spain/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Agencia de Google Ads para ecommerce en España | pmax',
    description: 'Shopping y Performance Max para tiendas online que venden en España y en Europa. Tarifa mensual fija, nunca un porcentaje de la inversión.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Agencia de Google Ads para ecommerce en España | pmax',
    description: 'Shopping y Performance Max para tiendas online en España y Europa. Tarifa fija, nunca un porcentaje de la inversión.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: '¿Cuál es la mejor agencia de Google Ads para un ecommerce en España?',
    a: 'Depende de tu tamaño, de tus mercados y de cuánto trabajo quieras delegar. Hazle tres preguntas a cualquier agencia: si separa las búsquedas de marca de las demás en sus informes, si compara las conversiones que cuenta Google con los pedidos reales de tu tienda y si cobra una tarifa fija o un porcentaje de tu inversión. Nosotros hacemos lo primero y lo segundo, y cobramos una tarifa fija. Pregunta también por el estado de Partner y compruébalo en el directorio de Partners de Google, no te fíes solo de un logo.',
  },
  {
    q: '¿Performance Max o Shopping estándar para una tienda online?',
    a: 'Muchas veces las dos, cada una con su función. Shopping estándar da más control sobre qué productos y qué búsquedas se llevan el presupuesto, lo que encaja con cuentas jóvenes con pocos pedidos, feeds que aún se están arreglando o catálogos con márgenes muy distintos. Performance Max llega además a YouTube, Display, Discover y Gmail, pero necesita buenos datos de conversión y un feed limpio. Sin exclusión de marca y sin objetivo, tiende a apuntarse ventas que tu campaña de marca habría hecho igual.',
  },
  {
    q: '¿Cuánto cuesta una agencia de Google Ads para ecommerce en España?',
    a: 'Según las tarifas publicadas que consultamos el 15 de diciembre de 2026, los planes estandarizados para cuentas pequeñas empiezan entre 75 y 150 € al mes, las cuentas medianas rondan los 300–600 € y las grandes pasan de 600 € al mes. pmax cobra una cuota mensual fija, normalmente entre 1.500 y 5.000 €, según los canales y el alcance. La inversión en anuncios va aparte y se la pagas tú directamente a Google. Las fuentes y nuestra tarifa por día de 700 € están en nuestra página de precios.',
    link: { href: '/es/precios/', label: 'Precios →' },
  },
  {
    q: '¿Cobráis un porcentaje de la inversión publicitaria?',
    a: 'No. Cobramos una cuota mensual fija, acordada por escrito antes de empezar. Con un porcentaje, cada aumento de presupuesto sería también un aumento de sueldo para nosotros, funcionara o no. Con una tarifa fija no tenemos ningún motivo para recomendarte invertir más, y a veces te recomendamos invertir menos.',
  },
  {
    q: '¿De quién son las cuentas de Google Ads y Merchant Center?',
    a: 'Tuyas. Las cuentas siguen a tu nombre y nosotros trabajamos en ellas como administradores. Cada cambio queda en el historial y, si dejamos de trabajar juntos, te quedas con todo: la cuenta, los datos y la estructura.',
  },
  {
    q: '¿Con qué plataforma de tienda trabajáis?',
    a: 'La plataforma importa menos que los datos que envía. Necesitamos un evento de compra que se dispare una sola vez por pedido con el importe real, un feed con precios y stock actualizados y acceso a tus pedidos para compararlos con lo que dice Google. Si falta alguna de esas tres cosas, arreglarla es lo primero.',
  },
  {
    q: 'Vendemos en España. ¿Qué cambia si queremos vender también en Alemania?',
    a: 'Casi todo lo que hace que una tienda parezca extranjera: anuncios, títulos del feed y fichas de producto en alemán escrito para alemanes, precios con IVA incluido y gastos de envío configurados para Alemania en Merchant Center. La temporada también es otra: allí los regalos se hacen el 24 de diciembre, no en Reyes. Tratamos cada país como un mercado propio, con sus campañas y sus objetivos.',
  },
  {
    q: '¿Hay permanencia?',
    a: 'Sí, un plazo mínimo de tres meses. Después, el contrato sigue mes a mes.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Inicio', url: 'https://pmax.online/es/' },
    { name: 'Google Ads para ecommerce', url: URL },
  ]),
  orgRef,
  serviceSchema({ name: 'Google Ads para ecommerce en España', description: DESC, url: URL, serviceType: 'Google Ads Management' }),
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function AgenciaGoogleAdsEcommercePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Migas de pan">
              <Link href="/es/">Inicio</Link><span className="sep">/</span>
              <span>Google Ads para ecommerce</span>
            </nav>
            <span className="page-intro-eyebrow">Google Ads · Performance Max · Ecommerce</span>
            <h1 className="page-intro-title">Agencia de Google Ads <br />para ecommerce en España.</h1>
            <p className="page-intro-deck">
              En pmax gestionamos Google Shopping y Performance Max para tiendas online que venden
              en España y en el resto de Europa. Estamos en Calvià, Mallorca, y trabajamos en
              español, alemán e inglés. Cobramos una tarifa mensual fija, nunca un porcentaje de tu
              inversión, y la cuenta de Google Ads sigue a tu nombre.
            </p>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            <li className="stat">
              <span className="stat-num">+27 %</span>
              <span className="stat-label">de ingresos en Google Ads, interanual, con el mismo presupuesto: Gabiona, cinco mercados europeos</span>
            </li>
            <li className="stat">
              <span className="stat-num">+33 %</span>
              <span className="stat-label">de ticket medio en la misma cuenta</span>
            </li>
            <li className="stat">
              <span className="stat-num">+79 %</span>
              <span className="stat-label">de clics con el mismo dinero</span>
            </li>
            <li className="stat">
              <span className="stat-num">0 %</span>
              <span className="stat-label">de tu inversión publicitaria cobrado como honorario</span>
            </li>
          </ul>
        </section>

        <section className="section">
          <div className="container">
            <div className="prose reveal">
              <div className="cmp-takeaway">
                <span className="k">En resumen</span>
                <p>
                  La mayoría de cuentas de ecommerce que revisamos no fallan por la estructura, sino
                  por cómo se dirigen: Performance Max comprando las búsquedas de la propia marca, pujas
                  sin objetivo e informes que mezclan a quien ya conocía la tienda con clientes nuevos.
                  Separamos todo eso, fijamos objetivos a partir de tu margen y comparamos los datos de
                  Google con tus pedidos reales antes de escalar nada.
                </p>
              </div>

              <h2>Para quién es</h2>
              <p>
                Para tiendas online con producto propio o una selección cuidada, en las que Google es
                un canal de pago importante: tiendas españolas que venden en España y quieren crecer
                en otros países, sobre todo en los de habla alemana, y tiendas de otros países que
                entran en España. Si buscas una agencia de Performance Max en España que también sepa
                montar campañas en alemán para Alemania, Austria o Suiza, eso es justo lo que hacemos.
              </p>
              <p>
                pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner. Philipp Enders, que fundó la agencia
                en 2023, sigue llevando cuentas en persona. Cómo trabajamos Google Ads en general, para
                cualquier tipo de negocio, lo explicamos en nuestro{' '}
                <Link href="/es/services/google-ads/">servicio de Google Ads</Link>; esta página trata
                de tiendas online.
              </p>

              <h2>Cómo elegir una agencia de Google Ads para ecommerce en España</h2>
              <p>
                Hables con la agencia que hables, estas preguntas separan a la que sabe llevar la
                cuenta de una tienda de la que solo gestiona campañas. Házselas en la primera
                llamada, también a nosotros. Cómo respondemos a cada una está en las secciones de
                abajo.
              </p>
              <ul>
                <li>
                  <strong>¿Quién se ocupa del feed de productos?</strong> En Shopping y Performance
                  Max, el feed hace el trabajo que en búsqueda hacen las palabras clave: títulos,
                  tipos de producto, etiquetas personalizadas y productos rechazados en Merchant
                  Center. Una agencia que solo toca las campañas conduce con la mitad de los mandos.
                </li>
                <li>
                  <strong>¿Cómo se fija el objetivo?</strong> Un único objetivo de ROAS para todo el
                  catálogo trata igual un producto con poco margen que uno con mucho. La respuesta
                  debería empezar por tus márgenes, no por el objetivo que sugiere Google.
                </li>
                <li>
                  <strong>¿Qué pasa cuando cambian el stock o los precios?</strong> Las campañas
                  deberían dejar de empujar productos que no puedes enviar y recoger los nuevos sin
                  que alguien tenga que darse cuenta una semana después.
                </li>
                <li>
                  <strong>¿Se informan aparte las búsquedas de marca?</strong> Las ventas a quien
                  busca tu tienda por su nombre se habrían producido casi siempre de todos modos. Si
                  se mezclan con clientes nuevos, cada informe parece mejor de lo que está la cuenta.
                </li>
                <li>
                  <strong>¿Y otros países?</strong> Si vendes fuera de España, o piensas hacerlo,
                  pregunta quién escribe los anuncios y revisa los términos de búsqueda en cada
                  idioma, y si cada país tiene su propio presupuesto y objetivo.
                </li>
                <li>
                  <strong>¿De quién son las cuentas y cómo se calcula la tarifa?</strong> Google Ads
                  y Merchant Center deberían estar a tu nombre. Una tarifa en porcentaje de la
                  inversión premia a la agencia por gastar más; una tarifa fija, no. Pregunta
                  también por la permanencia mínima.
                </li>
                <li>
                  <strong>¿Google Partner o Premier Partner?</strong> Las dos son insignias de la
                  propia Google. Un Google Partner cumple los requisitos de Google de rendimiento,
                  inversión publicitaria y certificaciones. Premier Partner se concede cada año al
                  3 % de las empresas Partner con mejores resultados de cada país, así que dice mucho
                  del tamaño de una agencia y poco de si encaja con una tienda como la tuya. pmax es
                  Google Partner, no Premier Partner. Google explica ambas en su{' '}
                  <a href="https://support.google.com/google-ads/answer/9702452" target="_blank" rel="noopener noreferrer">página
                  del programa Partners</a>.
                </li>
              </ul>

              <h2>Tres problemas que encontramos en casi todas las cuentas de ecommerce</h2>
              <ul>
                <li>
                  <strong>Performance Max gastando en tu marca.</strong> Sin una exclusión de marca,
                  Performance Max puja también por quien ya busca tu tienda por su nombre. Esas ventas
                  se habrían hecho casi siempre igual, pero hacen que el ROAS de la campaña parezca
                  excelente y esconden la poca demanda nueva que encuentra.
                </li>
                <li>
                  <strong>Pujas sin objetivo.</strong> &laquo;Maximizar el valor de conversión&raquo;
                  sin un ROAS objetivo intenta gastar todo el presupuesto, salga lo que salga. Si subes
                  el presupuesto, sobre todo compras clics más caros.
                </li>
                <li>
                  <strong>Exclusiones que mueven las búsquedas en vez de bloquearlas.</strong> Una
                  palabra clave negativa en una campaña de Shopping muchas veces solo empuja la búsqueda
                  a otra campaña que usa el mismo feed. Las búsquedas por las que nunca quieres pagar van
                  en una lista de exclusiones a nivel de cuenta.
                </li>
              </ul>
              <p>
                Nada de esto es difícil de arreglar. Hace falta alguien que abra la cuenta cada semana
                y haga el trabajo poco vistoso. Los ajustes que cambiamos primero en una cuenta nueva
                están en nuestro artículo sobre{' '}
                <Link href="/es/blog/performance-max-2026/">Performance Max en 2026</Link>.
              </p>

              <h2>Cómo montamos Shopping y Performance Max</h2>
              <ol>
                <li>
                  <strong>Marca y sin marca, medidas por separado.</strong> Las búsquedas de marca van
                  en su propia campaña de búsqueda con un presupuesto limitado y se excluyen de
                  Performance Max. Todos los objetivos se fijan sin el tráfico de marca, porque ese
                  tráfico esconde cómo va el resto de la cuenta.
                </li>
                <li>
                  <strong>Un ROAS mínimo por campaña y el presupuesto como techo.</strong> El mínimo
                  parte de tu punto de equilibrio: 1 dividido entre tu margen bruto. Con un margen del
                  35 %, los anuncios tienen que generar 2,86 veces su coste antes de ganar dinero. El
                  presupuesto solo sube donde el mínimo se ha sostenido al menos dos ciclos de
                  conversión o dos semanas, lo que sea más largo.
                </li>
                <li>
                  <strong>Una campaña, una función.</strong> Shopping estándar, Performance Max y la
                  campaña de marca tienen cada una su papel, para que no pujen entre sí por el mismo
                  producto y la misma búsqueda.
                </li>
                <li>
                  <strong>El feed es el anuncio.</strong> Los títulos, los tipos de producto y los
                  atributos deciden en qué búsquedas puede salir un producto. Arreglamos títulos que
                  nombran el producto pero no el color, la talla o el material, y usamos etiquetas
                  personalizadas para margen, temporada y stock, de modo que las pujas sigan al
                  beneficio y no solo a la facturación.
                </li>
                <li>
                  <strong>Los datos de Google, contrastados con tu tienda.</strong> Antes de fijar un
                  objetivo comparamos las compras que cuenta Google con los pedidos de tu tienda,
                  incluida la proporción de clientes nuevos. Si todas las conversiones tienen el mismo
                  valor, o ninguno, la cuenta ha estado optimizando el número de pedidos, no los
                  ingresos.
                </li>
              </ol>
              <p>
                El tracking va primero porque todo lo demás depende de él: modo de consentimiento v2,
                conversiones mejoradas y, cuando compensa, etiquetado del lado del servidor. Nuestra{' '}
                <Link href="/es/blog/tracking-setup-guide/">guía de tracking</Link> explica cada paso,
                y los pros y contras de cada tipo de campaña de Shopping están en la{' '}
                <Link href="/es/blog/google-shopping-kampagne-leitfaden/">guía de Google Shopping</Link>.
              </p>

              <h2>Vender en España, o desde España a Europa</h2>
              <p>
                Un mercado nuevo no es un idioma más dentro de la misma campaña. Los detalles que hacen
                que una tienda parezca de fuera son también los que provocan rechazos de productos o
                hacen perder la venta en el checkout:
              </p>
              <ul>
                <li>
                  <strong>Canarias, Ceuta y Melilla.</strong> Están fuera del territorio de IVA de la
                  UE, y a Baleares el envío suele costar más que a la península. La configuración de
                  envíos de Merchant Center tiene que decir lo que tu checkout cobra de verdad, o
                  excluir esas zonas.
                </li>
                <li>
                  <strong>Precios con IVA y que coincidan.</strong> En España, como en el resto de la
                  UE, los precios de Shopping tienen que incluir el IVA, y el precio del feed tiene que
                  coincidir con el de la landing. Que no coincidan es un motivo habitual de rechazo.
                </li>
                <li>
                  <strong>Alemania en alemán.</strong> Anuncios, títulos del feed, fichas de producto y
                  checkout en alemán escrito para quien busca en Alemania, no traducido del feed
                  español. Lo escribimos nosotros.
                </li>
                <li>
                  <strong>Otro calendario.</strong> En Alemania los regalos se hacen el 24 de
                  diciembre, así que la campaña de Navidad termina antes que en España, donde Reyes
                  alarga la temporada hasta el 6 de enero. Presupuestos y objetivos se planifican por
                  país.
                </li>
                <li>
                  <strong>Objetivos propios para cada mercado.</strong> Un país nuevo empieza con menos
                  conversiones y otros precios. Cada mercado tiene sus campañas y sus objetivos, para
                  que no herede los números de España ni los hunda.
                </li>
              </ul>

              <h2>Resultados</h2>
              <p>
                <strong><Link href="/es/cases/gabionas/">Gabiona</Link></strong> es un fabricante y
                vendedor online alemán de gaviones. Llevamos su Google Ads en los cinco mercados
                europeos fuera de Alemania, con el mismo presupuesto que el año anterior. Google
                Shopping fue el principal motor de ingresos, centrado en las líneas de producto donde
                el estudio de mercado mostraba demanda real entre países, y el remarketing dinámico
                devolvía a quien volvía a la web los productos exactos que había visto. Interanual:
                ingresos de Google Ads +27 %, ticket medio +33 % y clics +79 %, con el mismo
                presupuesto.
              </p>
              <p>
                <strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" {...ext}>nielsenhouse.co.uk</a>),
                que vende relojes de palabras QLOCKTWO, es cliente actual. Construimos su tienda desde
                cero y la lanzamos en diciembre de 2026, con todo el catálogo en Merchant Center y
                tracking de GA4 y Google Ads que incluye el modo de consentimiento v2 y las conversiones
                mejoradas, y desde entonces gestionamos su Google Ads y Meta. Es demasiado pronto para dar resultados, así que no damos ninguno.
              </p>
              <p>
                El SEM no es el único camino. En{' '}
                <Link href="/es/cases/ledxpress/">LEDXpress</Link>, una tienda online europea de
                iluminación LED, un programa de SEO aumentó los ingresos mensuales un 365 % en ocho
                meses. Fue trabajo de SEO, no de Google Ads, y lo contamos junto con la parte de pago
                en nuestra página de <Link href="/es/industries/ecommerce/">marketing para ecommerce</Link>.
              </p>

              <h2>Cómo trabajamos con tiendas online</h2>
              <ul>
                <li>
                  <strong>La cuenta es tuya.</strong> Google Ads y Merchant Center siguen a tu nombre y
                  nosotros trabajamos en ellos como administradores. La cuenta y los datos son tuyos, y
                  puedes quitarnos el acceso cuando quieras.
                </li>
                <li>
                  <strong>Idiomas y mercados.</strong> Trabajamos en español, alemán e inglés, con
                  campañas para España, Alemania, Austria y otros mercados europeos.
                </li>
                <li>
                  <strong>Primero escuchamos.</strong> Leemos la cuenta y hablamos con quien conoce tus
                  márgenes y tus devoluciones antes de tocar nada. En cinco días laborables tienes un
                  diagnóstico de una página con las mayores fugas.
                </li>
                <li>
                  <strong>Informes en euros.</strong> Ingresos y margen bruto después del gasto en
                  anuncios, marca y sin marca por separado, y los mismos meses año contra año, porque el
                  ecommerce es estacional.
                </li>
              </ul>

              <h2>Cuánto cuesta</h2>
              <p>
                Una cuota mensual fija, normalmente entre 1.500 y 5.000 € al mes, según los canales y
                el tamaño de la cuenta. Nunca un porcentaje de tu inversión. La inversión se la pagas
                tú directamente a Google; nosotros no tocamos ese dinero. Nuestra tarifa por día es de
                700 € por una jornada de 8 horas, para que puedas comprobar cuántas horas compra una
                cuota: 1.500 € al mes son unas 17 horas. La permanencia mínima es de tres meses y
                después es mes a mes. Los precios publicados en el mercado y cómo comparar ofertas
                están en nuestra página de <Link href="/es/precios/">precios</Link>.
              </p>

              <h2>Cuándo no somos la agencia adecuada</h2>
              <ul>
                <li>
                  <strong>Tu inversión mensual en anuncios es menor que nuestra cuota.</strong> Pagarías
                  más por la gestión que por los anuncios. Un plan estandarizado o una auditoría puntual
                  te servirán mejor, y te lo diremos en la primera llamada.
                </li>
                <li>
                  <strong>El tracking de compras o el feed no se pueden arreglar.</strong> Más
                  presupuesto solo agranda el problema.
                </li>
                <li>
                  <strong>La oferta no compite.</strong> Los anuncios no arreglan unos gastos de envío o
                  unos precios que pierden en la comparación. En Gabiona, el envío y las promociones
                  fuera de Alemania no dependían de nosotros, así que el encargo fue sacar más con
                  Google Ads solo.
                </li>
              </ul>

              <p style={{ marginTop: 8 }}>
                Esta página también está disponible en{' '}
                <Link href="/google-ads-agency-ecommerce-spain/">inglés (Google Ads agency for e-commerce)</Link>
                {' '}y en{' '}
                <Link href="/de/google-ads-agentur-ecommerce/">alemán (Google Ads Agentur E-Commerce)</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Lo que nos preguntan las tiendas.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Revisión gratuita de 30 minutos"
          headline={<>¿Quieres una segunda opinión <br />sobre el Google Ads de tu tienda?</>}
          deck="Danos acceso de lectura a Google Ads y Merchant Center y te enviamos un diagnóstico de una página con las tres mayores fugas y su tamaño aproximado. Sin presentaciones ni discursos de venta."
          ctaHref="/es/contact/"
          ctaLabel="Pedir revisión"
          secondaryHref="/es/industries/ecommerce/"
          secondaryLabel="Marketing para ecommerce →"
        />

      </main>
      <Footer locale="es" />
    </>
  )
}
