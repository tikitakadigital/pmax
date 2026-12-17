import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'
import { testimonials, SORTLIST_PROFILE } from '@/lib/content/testimonials'

export function generateStaticParams() {
  return [{ lang: 'es' }]
}

const URL = 'https://pmax.online/es/opiniones/'
const GOOGLE_PROFILE = 'https://maps.google.com/?cid=17191292933684607201'
const CLUTCH_PROFILE = 'https://clutch.co/profile/pmax-online-sl'

// Solo reseñas visibles. Sin schema Review ni AggregateRating (decisión del
// propietario), ver src/lib/content/testimonials.ts.
export const metadata: Metadata = {
  title: 'Opiniones sobre pmax: reseñas y críticas | pmax',
  description: 'Todas las reseñas de pmax con fuente y fecha: Sortlist, Google y Clutch, a 15 de diciembre de 2026. Qué criticaron los clientes y qué hemos cambiado.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/reviews/',
      de: 'https://pmax.online/de/erfahrungen/',
      es: URL,
      'x-default': 'https://pmax.online/reviews/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Opiniones sobre pmax: reseñas con fuente, críticas incluidas',
    description: 'Reseñas en Sortlist, Google y Clutch con fuente y fecha, lo que criticaron nuestros clientes y lo que hemos cambiado desde entonces.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Opiniones sobre pmax, críticas incluidas',
    description: 'Todas las reseñas con fuente y fecha, lo que criticaron los clientes y cómo comprobar las reseñas de una agencia.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: '¿Qué opinan los clientes de pmax?',
    a: 'Cinco clientes nos valoraron en Sortlist en noviembre de 2026, todos con 5 sobre 5. Destacaron que trabajamos como un socio más, que explicamos las cosas sin tecnicismos y que dedicamos tiempo a entender su producto y su público. Los cinco coincidieron también en lo que se podía mejorar: querían informes de avance más detallados.',
  },
  {
    q: '¿Dónde encuentro reseñas independientes de pmax?',
    a: 'En Sortlist (5 reseñas, 5,0), en nuestro perfil de empresa de Google (2 reseñas, 5,0) y en Clutch (1 reseña verificada, 5,0), a 15 de diciembre de 2026. Una de las dos reseñas de Google es de un familiar de nuestro fundador.',
  },
  {
    q: '¿Por qué llegaron todas las reseñas de Sortlist en dos días?',
    a: 'Porque en noviembre de 2026 pedimos una reseña a nuestros clientes a la vez, y respondieron en dos días. Conviene saberlo al leer las fechas.',
  },
  {
    q: '¿Qué ha cambiado pmax después de las críticas?',
    a: 'Desde diciembre de 2026, cada cambio relevante en una cuenta lleva una nota escrita breve el mismo día laborable: qué cambia, por qué, qué esperamos y cuándo y cómo comprobaremos si ha funcionado. Todas las notas van a un registro de cambios compartido que el cliente puede abrir cuando quiera, y cada dos semanas enviamos una nota de estado breve, además del informe mensual.',
  },
  {
    q: '¿Puedo hablar con un cliente de pmax?',
    a: 'Sí. Si nos lo pides, te ponemos en contacto con un cliente de un sector parecido al tuyo.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Inicio', url: 'https://pmax.online/es/' },
    { name: 'Opiniones', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

const ORDER = ['Klaus G. Roelcke', 'Maximilian Madl', 'Arslan Avakov', 'Christian Dreise', 'Adrian Valea']
const sortlistReviews = ORDER.map(name => testimonials.find(t => t.name === name)!).filter(Boolean)
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const fmt = (d: string) => {
  const [y, m, day] = d.split('-')
  return `${Number(day)} ${MESES[Number(m) - 1]} ${y}`
}

export default function OpinionesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Migas de pan">
              <Link href="/es/">Inicio</Link><span className="sep">/</span>
              <span>Opiniones</span>
            </nav>
            <span className="page-intro-eyebrow">Opiniones · a 15 de diciembre de 2026</span>
            <h1 className="page-intro-title page-intro-title--long">Opiniones sobre pmax. <br />Con las críticas incluidas.</h1>
            <p className="page-intro-deck">
              Cinco clientes nos han valorado en Sortlist, todos con 5 sobre 5. En Google tenemos dos
              reseñas (5,0) y en Clutch, una reseña verificada (5,0). Aquí están todas, con su fuente y su
              fecha, junto con lo que nuestros clientes criticaron y lo que hemos cambiado por ello.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc lang="es" extra={[{ label: 'Preguntas frecuentes', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">En resumen</span>
                <p>
                  Ocho reseñas en tres plataformas, todas con 5,0. Siguen siendo pocas. Una de las dos
                  reseñas de Google es de un familiar de nuestro fundador. Los cinco clientes que nos
                  valoraron en Sortlist pidieron informes de avance más detallados; desde diciembre de 2026,
                  cada cambio relevante lleva una nota escrita el mismo día.
                </p>
              </div>

              <h2>Todas las valoraciones de un vistazo</h2>
              <p>Tal como aparecían en cada plataforma el 15 de diciembre de 2026.</p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Plataforma</th><th>Valoración</th><th>Reseñas</th><th>A tener en cuenta</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href={SORTLIST_PROFILE} {...ext}>Sortlist</a></th>
                      <td>5,0 sobre 5</td>
                      <td>5</td>
                      <td>Autores con nombre, empresa y cargo; todas publicadas el 16 y 17 de noviembre de 2026, después de que las pidiéramos</td>
                    </tr>
                    <tr>
                      <th><a href={GOOGLE_PROFILE} {...ext}>Google</a></th>
                      <td>5,0 sobre 5</td>
                      <td>2</td>
                      <td>Una reseña es de un familiar de nuestro fundador. Google indica que las reseñas no están verificadas</td>
                    </tr>
                    <tr>
                      <th><a href={CLUTCH_PROFILE} {...ext}>Clutch</a></th>
                      <td>5,0 sobre 5</td>
                      <td>1</td>
                      <td>Verificada por Clutch; el autor prefirió mantenerse en el anonimato</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Reseñas en Sortlist</h2>
              <p>
                Las reseñas son públicas en <a href={SORTLIST_PROFILE} {...ext}>nuestro perfil de
                Sortlist</a>. Sortlist pregunta a cada cliente por el objetivo del proyecto, por lo que
                funcionó bien y por lo que se podría haber hecho mejor. Las cinco llegaron el 16 y el 17 de
                noviembre de 2026, porque se las pedimos a nuestros clientes al mismo tiempo. Están escritas
                en alemán: abajo verás fragmentos breves en el original, cada uno con nuestra propia
                traducción al español. El texto completo está en Sortlist.
              </p>
              {sortlistReviews.map(r => (
                <figure key={r.name} className="case-quote review-quote">
                  <blockquote lang="de">„{r.quote.de}“</blockquote>
                  <p className="review-tr">Traducción nuestra: «{r.quote.es}»</p>
                  <figcaption>
                    <cite>{r.name}, {r.role.es}, {r.company} · {r.service.es} · {fmt(r.date)} · Sortlist</cite>
                  </figcaption>
                </figure>
              ))}

              <h2>Lo que criticaron nuestros clientes</h2>
              <p>
                Los cinco coincidieron en lo mismo: les habría gustado recibir informes de avance más
                detallados. Maximilian Madl escribió: <span lang="de">„Regelmäßigere Updates zum
                Kampagnenfortschritt und zu den nächsten geplanten Aktivitäten hätten es uns erleichtert,
                den Überblick zu behalten.“</span> (Traducción nuestra: «Unas actualizaciones más
                frecuentes sobre el avance de las campañas y las próximas actividades previstas nos habrían
                facilitado no perder la visión de conjunto».) Klaus G. Roelcke echó en falta <span lang="de">„bei
                einigen Anpassungen der Kampagnen etwas ausführlichere Erklärungen zu den jeweiligen
                Beweggründen“</span> (traducción nuestra: «en algunos ajustes de las campañas, explicaciones
                algo más detalladas de los motivos de cada uno»).
              </p>

              <h2>Lo que hemos cambiado</h2>
              <p>Desde diciembre de 2026 trabajamos así con todos los clientes:</p>
              <ol>
                <li>
                  <strong>Una nota por cada cambio relevante, el mismo día laborable.</strong> Cambios de
                  presupuesto, de pujas o de estructura, campañas nuevas, cambios en el plan de contenidos:
                  cada uno lleva una nota escrita breve que explica qué cambia, por qué, qué esperamos y
                  cuándo y cómo comprobaremos si ha funcionado.
                </li>
                <li>
                  <strong>Un registro de cambios compartido.</strong> Todas las notas van a un único
                  registro que el cliente puede abrir cuando quiera. Nadie tiene que rebuscar en el correo
                  para saber por qué se hizo algo.
                </li>
                <li>
                  <strong>Una nota de estado breve cada dos semanas.</strong> De cinco a diez líneas: qué
                  hemos hecho, qué hemos visto y qué viene ahora. Se suma al informe mensual, no lo
                  sustituye.
                </li>
              </ol>

              <h2>Reseñas en Google</h2>
              <p>
                Nuestro <a href={GOOGLE_PROFILE} {...ext}>perfil de empresa de Google</a> muestra dos
                reseñas, ambas con cinco estrellas. Una de ellas es de un familiar de nuestro fundador. No
                la citamos aquí, y te recomendamos darle el peso que corresponde.
              </p>
              <p>
                La otra es de Geoff Main, Local Guide de Google; el 15 de diciembre de 2026, Google la
                mostraba como publicada hacía unos seis meses. Escribe (en inglés) que lleva más de diez
                años trabajando con Philipp y su agencia en Google Ads, Meta Ads, SEO y, más recientemente,
                visibilidad en IA. Esos diez años incluyen el trabajo de Philipp antes de pmax: la agencia
                se fundó en 2023.
              </p>

              <h2>Reseña en Clutch</h2>
              <p>
                En <a href={CLUTCH_PROFILE} {...ext}>Clutch</a> tenemos una reseña verificada, con un 5,0.
                La publicó el 22 de mayo de 2026 el Business Head de una empresa de comercio electrónico de
                los Países Bajos, de 1 a 10 empleados, que prefirió no dar su nombre. El proyecto figura
                como «Digital Marketing for E-Commerce Company» y está en marcha desde julio de 2025.
              </p>
              <p>
                Según el resumen de Clutch, los ingresos mensuales, los clics orgánicos, la tasa de
                conversión y la posición media en buscadores aumentaron de forma significativa, y se nos
                describe como resolutivos, transparentes y puntuales. Las notas parciales son 5,0 en
                calidad, coste y disposición a recomendarnos, y 4,5 en cumplimiento de plazos, la única por
                debajo de cinco.
              </p>

              <h2>Cómo comprobar las reseñas de una agencia en Mallorca</h2>
              <p>
                Las reseñas dicen mucho si se leen con atención. Vale para las nuestras igual que para las
                de cualquier otra agencia:
              </p>
              <ol>
                <li>
                  <strong>Mira cuántas reseñas hay detrás de las estrellas.</strong> Cinco estrellas con dos
                  reseñas dicen menos que un 4,6 con cuarenta.
                </li>
                <li>
                  <strong>Fíjate en las fechas.</strong> Muchas reseñas en pocos días suelen significar que
                  la agencia pidió opinión a todos sus clientes a la vez. Es normal (las nuestras llegaron
                  en dos días justo por eso), pero no dice nada de los años anteriores.
                </li>
                <li>
                  <strong>Comprueba si se puede identificar a quien escribe.</strong> Un nombre completo, un
                  cargo y una empresa que puedas buscar valen más que unas iniciales.
                </li>
                <li>
                  <strong>Mira qué verifica la plataforma.</strong> Algunas confirman que quien escribe fue
                  cliente de verdad; otras, Google entre ellas, publican reseñas sin verificarlas.
                </li>
                <li>
                  <strong>Busca las críticas.</strong> Una agencia que solo enseña elogios o no ha recibido
                  críticas o las ha dejado fuera.
                </li>
                <li>
                  <strong>Busca si se declaran relaciones personales.</strong> Las reseñas de familiares,
                  amigos o socios deberían indicarlo.
                </li>
                <li>
                  <strong>Pide una referencia a la que puedas llamar.</strong> Veinte minutos con un cliente
                  de tu sector dicen más que cualquier puntuación.
                </li>
              </ol>
              <p>
                Nuestros casos de estudio con cifras están en la página de <Link href="/es/cases/">casos</Link>,
                y lo que cobramos, en la de <Link href="/es/precios/">precios</Link>. Si quieres hablar con
                alguno de nuestros clientes, te ponemos en contacto encantados.
              </p>

              <p style={{ marginTop: 8 }}>
                Esta página también está disponible en{' '}
                <Link href="/reviews/">inglés (Reviews)</Link> y en{' '}
                <Link href="/de/erfahrungen/">alemán (Erfahrungen)</Link>.
              </p>
            </>} />
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Preguntas frecuentes.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Habla con un cliente"
          headline={<>Pídenos una referencia. <br />Te ponemos en contacto.</>}
          deck="Cuéntanos tu sector y qué quieres saber. Te pondremos en contacto con un cliente que te contará cómo es trabajar con nosotros, también lo que cambiaría."
          ctaHref="/es/contact/"
          ctaLabel="Contactar"
          secondaryHref="/es/cases/"
          secondaryLabel="Nuestros casos →"
        />

      </main>
      <Footer locale="es" />
    </>
  )
}
