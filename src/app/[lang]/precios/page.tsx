import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'

export function generateStaticParams() {
  return [{ lang: 'es' }]
}

const URL = 'https://pmax.online/es/precios/'

export const metadata: Metadata = {
  title: 'Agencia Google Ads con tarifa fija: precios 2026 | pmax',
  description: 'Cuánto cuesta una agencia de Google Ads en España: precios publicados con fuente y nuestra cuota fija mensual, nunca un porcentaje de la inversión.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/pricing/',
      de: 'https://pmax.online/de/preise/',
      es: URL,
      'x-default': 'https://pmax.online/pricing/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Agencia de Google Ads con tarifa fija | pmax: precios en España',
    description: 'Cuota fija mensual, normalmente entre 1.500 y 5.000 €, nunca un porcentaje de la inversión. Y los precios que publican otras agencias, con fuente.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Agencia de Google Ads con tarifa fija | pmax',
    description: 'Cuota fija mensual, nunca un porcentaje de la inversión. Precios publicados en España con fuente y cómo comparar ofertas.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: '¿Cuánto cobra una agencia de Google Ads en España?',
    a: 'Según las tarifas publicadas que hemos consultado, los planes estandarizados para cuentas pequeñas empiezan entre 75 y 150 € al mes, las cuentas medianas rondan los 300–600 € y las grandes pasan de 600 € al mes. Precios consultados el 15 de diciembre de 2026; las fuentes están en esta página. La inversión en anuncios va aparte y se paga a Google.',
  },
  {
    q: '¿Es mejor una tarifa fija o un porcentaje de la inversión?',
    a: 'La tarifa fija no premia a la agencia por subir tu presupuesto. El porcentaje sí: cada aumento de inversión es también un aumento de sueldo para la agencia, funcione o no. Para cuentas con una inversión estable, la tarifa fija suele ser más transparente.',
  },
  {
    q: '¿Cuánto cuesta pmax?',
    a: 'Una cuota fija mensual, normalmente entre 1.500 y 5.000 €, según los canales y el alcance que acordemos. Nunca un porcentaje de la inversión.',
  },
  {
    q: '¿Tenéis una tarifa por día?',
    a: 'Sí: 700 € por una jornada de 8 horas, unos 87,50 € la hora. Es la tarifa con la que calculamos nuestras propuestas, para que puedas comprobar cuántas horas compra una cuota: 1.500 € al mes son unas 17 horas. La gestión continua se factura igualmente como una cuota fija mensual.',
  },
  {
    q: '¿La inversión en Google está incluida en la cuota?',
    a: 'No. La pagas tú directamente a Google, Meta o la plataforma que sea, desde tus propias cuentas. La cuota cubre solo nuestro trabajo; nosotros no tocamos ese dinero.',
  },
  {
    q: '¿Hay permanencia?',
    a: 'Sí, un plazo mínimo de tres meses. Después, el contrato sigue mes a mes.',
  },
  {
    q: '¿La cuota cubre algo más que Google Ads?',
    a: 'Cubre el alcance que acordamos por escrito. Puede ser solo Google Ads, Google Ads con paid social o nuestro programa Visibility Engineering, que puede incluir los medios de pago dentro de la misma cuota e incluye el seguimiento de la visibilidad en IA.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Inicio', url: 'https://pmax.online/es/' },
    { name: 'Precios', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function PreciosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Migas de pan">
              <Link href="/es/">Inicio</Link><span className="sep">/</span>
              <span>Precios</span>
            </nav>
            <span className="page-intro-eyebrow">Precios · Google Ads y medios de pago</span>
            <h1 className="page-intro-title page-intro-title--long">Agencia de Google Ads con tarifa fija: <br />cuánto cuesta en España.</h1>
            <p className="page-intro-deck">
              En España, los planes estandarizados de gestión de Google Ads que publican las agencias
              empiezan entre 75 y 150 € al mes para cuentas pequeñas, y las cuentas grandes pasan de
              600 € al mes. En pmax cobramos una cuota fija mensual, normalmente entre 1.500 y 5.000 €,
              y nunca un porcentaje de lo que inviertes en Google. La diferencia de precio no es un
              capricho: es la cantidad de horas que compras.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc lang="es" extra={[{ label: 'Preguntas frecuentes', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">En resumen</span>
                <p>
                  Una cuota de Google Ads es un número de horas. Un plan de 150 € y una cuota de 1.500 €
                  pueden ser precios justos los dos; solo compran cantidades de trabajo muy distintas.
                  Pregunta a cada agencia cuántas horas incluye y si la cuota sube cuando sube tu inversión.
                </p>
              </div>

              <h2>Los tres modelos de precio</h2>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Modelo</th><th>Cómo funciona</th><th>A favor</th><th>En contra</th></tr></thead>
                  <tbody>
                    <tr><th>Cuota fija</th><td>Un importe al mes, independiente de la inversión</td><td>Sabes lo que pagas. La agencia no gana más si gastas más</td><td>Si la cuota es baja, las horas también</td></tr>
                    <tr><th>Porcentaje de la inversión</th><td>Una parte de lo que pagas a Google; costeporclic lo sitúa entre el 10 y el 20 %</td><td>Escala con la cuenta</td><td>La agencia gana más cuando subes el presupuesto, funcione o no</td></tr>
                    <tr><th>Por horas o por día</th><td>Se factura el tiempo trabajado</td><td>Pagas solo lo que se usa</td><td>Cuesta presupuestarlo</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                Nosotros trabajamos con cuota fija por una razón sencilla. Si cobráramos un porcentaje,
                recomendarte más presupuesto nos subiría el sueldo. Con una cuota fija, lo que ahorres en
                clics es tuyo, y cuando te decimos que gastes menos, no hay letra pequeña detrás.
              </p>

              <h2>Precios publicados en España</h2>
              <p>
                Precios consultados el 15 de diciembre de 2026 en la web de cada fuente. Cambian, así que
                compruébalos antes de decidir. Los reproducimos tal como aparecen; solo indicamos el IVA
                cuando la fuente lo dice.
              </p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Fuente</th><th>Tipo</th><th>Precio publicado</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href="https://www.todobravo.es/tarifas/google-ads-sem/" {...ext}>TodoBravo</a></th>
                      <td>Agencia, página de tarifas</td>
                      <td>Google Ads Agencia 99 €/mes (alta 199 €), Google Ads Agencia Pro 149 €/mes (alta 299 €), Google Ads Premier Partner 250 €/mes (alta 499 €). Sin permanencia</td>
                    </tr>
                    <tr>
                      <th><a href="https://jrcweb.es/precios-google-ads/" {...ext}>JRC Web</a></th>
                      <td>Agencia, página de tarifas</td>
                      <td>Starter 150 €, Básico 290 €, Pro 490 € y Premium 950 € al mes + IVA, según la inversión recomendada (hasta 500 €, 1.500 €, 3.000 € o más). Sin permanencia</td>
                    </tr>
                    <tr>
                      <th><a href="https://www.cyberclick.es/numerical-blog/cuanto-cuesta-contratar-una-agencia-google-ads-en-espana" {...ext}>Cyberclick</a></th>
                      <td>Guía de mercado</td>
                      <td>Planes básicos a partir de 75–200 €/mes; 300–600 €/mes en campañas medias o avanzadas; más de 600 €/mes en cuentas grandes</td>
                    </tr>
                    <tr>
                      <th><a href="https://costeporclic.com/blog/cuanto-cuesta-agencia-google-ads-espana/" {...ext}>costeporclic</a></th>
                      <td>Guía de mercado (rangos orientativos, según la propia fuente)</td>
                      <td>Cuota fija pyme 200–500 €/mes; empresa mediana 500–1.200 €/mes; mixto 500–1.000 €/mes más un 5–8 % de la inversión; puesta en marcha 300–1.200 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Por qué una cuota de 150 € y una de 1.500 € no son el mismo servicio</h2>
              <p>
                Divide la cuota entre la tarifa por hora de la agencia y sabrás cuántas horas compras.
                Nuestra tarifa es de 700 € por una jornada de 8 horas, unos 87,50 € la hora. A ese precio,
                150 € son menos de dos horas al mes: tiempo para mirar la cuenta, no para trabajarla.
                1.500 € son unas 17 horas, y 5.000 €, unas 57.
              </p>
              <p>
                Pide a cada agencia su propia tarifa por hora, o las horas que incluye su cuota. Si no
                sabe decírtelo, tampoco sabe exactamente qué te está vendiendo.
              </p>
              <p>
                Lo que llena esas horas en una cuenta de Google Ads que funciona:
              </p>
              <ul>
                <li>Revisar los términos de búsqueda cada semana y excluir los que gastan sin vender.</li>
                <li>Ajustar objetivos de puja y presupuestos, una cosa cada vez, y esperar a ver el efecto.</li>
                <li>Mantener separadas las búsquedas de marca y las genéricas, para que la marca no maquille los números.</li>
                <li>Comprobar que las conversiones que cuenta Google coinciden con los pedidos reales.</li>
                <li>Explicarte qué ha pasado y qué haremos después.</li>
              </ul>
              <p>
                Un plan de 99 € puede ser suficiente para una cuenta pequeña con una campaña de búsqueda.
                No lo es para una tienda online con Shopping y Performance Max en varios mercados.
              </p>

              <h2>Qué incluye nuestra cuota</h2>
              <ul>
                <li>La gestión completa de la cuenta: pujas, presupuestos, palabras clave, exclusiones, anuncios y feed de Shopping.</li>
                <li>Informes cuando los necesites, con lo que ha cambiado y por qué.</li>
                <li>La cuenta de Google Ads es tuya y queda a tu nombre. Si dejamos de trabajar juntos, te la quedas entera.</li>
                <li>La inversión la pagas tú directamente a Google y Meta. Nosotros no tocamos ese dinero.</li>
                <li>Plazo mínimo de tres meses; después, mes a mes.</li>
              </ul>
              <p>
                La cuota cubre el alcance que acordamos por escrito antes de empezar: qué canales, qué
                mercados e idiomas y cuánto trabajo creativo y de landing pages. Puede ser solo{' '}
                <Link href="/es/services/google-ads/">Google Ads</Link>, Google Ads con{' '}
                <Link href="/es/services/paid-social/">paid social</Link> o nuestro programa{' '}
                <Link href="/es/services/visibility-engineering/">Visibility Engineering</Link>, que puede
                incluir los medios de pago dentro de la misma cuota e incluye el seguimiento de la
                visibilidad en IA. pmax es Google Partner, Meta Business Partner y Microsoft Advertising Partner. Todos los servicios
                están en la <Link href="/es/services/">página de servicios</Link>.
              </p>
              <p>
                Lo que opinan nuestros clientes de trabajar con nosotros, críticas incluidas, está en la
                página de <Link href="/es/opiniones/">opiniones</Link>.
              </p>

              <h2>Cuándo no te compensamos</h2>
              <p>
                Si tu inversión mensual en Google es menor que nuestra cuota, no te convenimos: pagarías
                más por la gestión que por los anuncios. En ese caso, un plan estandarizado de los de la
                tabla, o una auditoría inicial para que lleves la cuenta tú, te sale mejor. Te lo diremos
                en la primera llamada.
              </p>

              <h2>Qué preguntar antes de firmar con cualquier agencia</h2>
              <ol>
                <li>¿Cuántas horas al mes incluye la cuota?</li>
                <li>¿La cuenta de Google Ads queda a mi nombre?</li>
                <li>¿Hay permanencia y coste de alta?</li>
                <li>¿Qué pasa con la cuota si subo o bajo la inversión?</li>
                <li>¿Cómo medís las ventas: con los datos de Google o con los pedidos reales?</li>
              </ol>

              <div className="prose-callout">
                <div className="prose-callout-kicker">Por qué cobramos así</div>
                <p>
                  El argumento completo contra el porcentaje de la inversión está en nuestro blog:{' '}
                  <Link href="/es/blog/agency-pricing-honest/">por qué cobramos tarifa fija y no un porcentaje de la inversión</Link>.
                </p>
              </div>

              <p style={{ marginTop: 8 }}>
                Esta página también está disponible en{' '}
                <Link href="/pricing/">inglés (Pricing)</Link> y{' '}
                <Link href="/de/preise/">alemán (Preise)</Link>.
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
          eyebrow="Pide un precio cerrado"
          headline={<>Cuéntanos el alcance. <br />Te damos una cifra.</>}
          deck="Una llamada de 30 minutos sobre tu cuenta, tus mercados y tu presupuesto. Después recibes una cuota mensual por escrito, o te decimos con franqueza que un plan más barato te conviene más."
          ctaHref="/es/contact/"
          ctaLabel="Reservar llamada"
          secondaryHref="/es/services/google-ads/"
          secondaryLabel="Nuestro servicio de Google Ads →"
        />

      </main>
      <Footer locale="es" />
    </>
  )
}
