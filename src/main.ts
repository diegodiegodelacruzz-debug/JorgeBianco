import './style.css'

const img = (name: string) => `/images/${name}`

const phone = '5491160527096'
const wa = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

const categories = [
  {
    id: 'cartas',
    title: 'Cartas de menú',
    intro: 'La primera impresión también se disfruta. Presentá tu propuesta gastronómica con cartas elegantes, resistentes y confeccionadas en ecocuero.',
    products: [
      ['Línea Classic', 'classic.png', 'classic-2.png', 'classic-3.png', 'classic-4.png', 'classic-5.png', 'classic-6.png'],
      ['Línea Milano', 'milano.png', 'milano-1.png', 'milano-2.png', 'milano-3.png', 'milano-4.png', 'milano-5.png', 'milano-6.png', 'milano-7.png', 'milano-8.png', 'milano-9.png', 'milano-10.png', 'milano-11.png', 'milano-12.png', 'milano-13.png', 'milano-14.png', 'milano-15.png', 'milano-16.png', 'milano_18.png', 'milano-19.png', 'milano-20.png', 'milano-21.png', 'milano_22.png'],
      ['Línea Nápoles', 'napoles.png', 'napoles-1.png', 'napoles-2.png', 'napoles-3.png', 'napoles-4.png'],
      ['Línea Norton', 'norton.png', 'norton-1.png', 'norton-2.png'],
      ['Milano Línea Angosta', 'Milano-linea-angosta.png', 'milano-linea-angosta-2.png'],
      ['Menú Translúcido', 'menu-traslucido-01.png', 'menu-traslucido-02.png', 'menu-traslucido-03.png'],
      ['Menú Multifunción', 'menu-multifuncion.png', 'menu-multifuncion-1.png', 'menu-multifuncion-2.png', 'menu-multifuncion-3.png'],
    ]
  },
  {
    id: 'paneras',
    title: 'Paneras de ecocuero',
    intro: 'Detalles que completan la experiencia de cada mesa. Paneras pensadas para acompañar la presentación de tu restaurante.',
    products: [
      ['Línea Tolva', 'tolva.png', 'tolva-1.png'],
      ['Línea Marina', 'marina.png', 'marina-2.png'],

    ]
  },
  {
    id: 'individuales',
    title: 'Individuales reversibles',
    intro: 'Dos caras, múltiples posibilidades. Individuales de ecocuero que combinan practicidad, estilo y una presentación cuidada.',
    products: [
      ['Individuales de ecocuero', 'individual-1.png', 'individual-2.png', 'individual-3.png']
    ]
  },
  {
    id: 'bandejas',
    title: 'Bandejas',
    intro: 'Una presentación especial para desayunos y meriendas. Bandejas de madera forradas en ecocuero.',
    products: [
      ['Bandejas para desayuno y merienda', 'bandeja.png']
    ]
  },
  {
    id: 'bolsas',
    title: 'Bolsas ecológicas',
    intro: 'Soluciones para comercios y gastronomía. Distintas alternativas para transportar productos con comodidad y buena presentación.',
    products: [
      ['Súperbolsas reforzadas', 'superbolsas.png', 'superbolsas-1.png', 'superbolsas-2.png'],
      ['Línea Standard', 'standard.png', 'standard1.png'],
      ['Bolsas para cajas de ravioles', 'ravioles.png'],
      ['Bolsas porta maples de huevos', 'huevos.png'],
      ['Línea Vino · 1, 2 y 4 botellas', 'vino.png', 'vino-2.png', 'vino-3.png', 'vino-4.png']
    ]
  },
  {
    id: 'manteleria',
    title: 'Cubremesas de ecocuero',
    intro: 'Protección y estética para tus mesas. Una solución práctica que acompaña la identidad de tu establecimiento.',
    products: [
      ['Cubremesas', 'cubremesas.png']
    ]
  },
  {
    id: 'accesorios',
    title: 'Accesorios para restaurantes',
    intro: 'Los detalles también hablan de tu negocio. Complementos funcionales para una atención organizada y profesional.',
    products: [
      ['Porta cuentas', 'portacuentas.png', 'Portacuentas-1.png']
    ]
  }
]

const videos = [
  'AQOq192_6Ib8G0ynpNDzFyCEpRJeEABQqIrg-QsqSFf5MZ6DGFaVreyoJOcsqIqQBjks8dvAsxcWZvQnScvyXPMjoykYxzIi.mp4',
  'AQNSjtGcsacp3q-IfV0je7axSjnGhG95AoLZRti-zc0uk6VAGVw4BbbtIBdfbhPAJAIaMIrHKMdOx_PnGIsTdPiorMHWgA7F.mp4',
  'AQNIqgjPgc7B__75RiNiUDgJ0kZoWcBzln2z0xCROKs6t9qdTIJSkL2NMWsGQgSjbYk90QH80Dp24XAQmS6RinptdDEYy4Z2.mp4',
  'AQMzPQvsaqh_FpAoxznEAxMTGFtLKG0-22u3SwAuv9-ZJRLfuPrqurjdBMXB7ktMtz1iWgHHP_WwPM49O0hL9sFmfGSxXdlo.mp4',
  'AQOgcCZNY-JOyv0MXCrWdSOdseTcWSa08_iLUwtTTWMLACsm86x0ofGU2cZzs_OTZin0j43NbVbV2WThO4Fax477i9uGpDfe.mp4',
  'AQMGVnjb8KwxwPO2yiqKloqNfQeJdGbZasTq2TLFmqg05vgy0kxHupXFZDe0CGNPjIxwqo2vnCbNdweAMwUtdfoqVAAup9q2.mp4',
  'AQMN9IJxO2vPT_BkZ63fNZAQTd12EDGyYbjw9rEhVsweiWkESnAhSNWnIwVrd8YFhpRoaUtoAfadeMRNENeMpkasMqp86jcz.mp4',
  'AQOPtR3NGTiuZHbUuNIFQeqmnYeXKUnLSmZq7fjN_s44X8Y9H-DnLvuNiycESGhG6Y8lmUbN0fuXwgiyr-_-mFJ_v4Nq1ycN.mp4'
]

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <header class="top">
    <img class="brand-logo" src="${img('logo.jpg')}" alt="Jorge Bianco">
    <nav class="navigation">
      <a href="#inicio">Inicio</a>
      <a href="#cartas">Nuestras cartas</a>
      <a href="#paneras">Paneras</a>
      <a href="#bolsas">Bolsas</a>
      <a href="#videos">Videos</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="inicio">
      <div class="hero-shade"></div>
      <div class="hero-content">
        <span class="eyebrow">DISEÑO · CALIDAD · PRESENTACIÓN</span>
        <h1>LA EXCELENCIA<br><em>ESTÁ EN LOS DETALLES</em></h1>
        <p>Productos que realzan la identidad de tu restaurante, acompañan cada servicio y transforman la presentación de tu mesa.</p>
        <a class="gold-button" href="${wa('Hola Jorge, quisiera conocer sus productos y solicitar información.')}" target="_blank">CONSULTAR POR WHATSAPP <span>↗</span></a>
        <div class="hero-note">SOLUCIONES PARA RESTAURANTES, BARES, CAFETERÍAS Y COMERCIOS</div>
      </div>
    </section>

    <section class="intro section">
      <span class="eyebrow">JORGE BIANCO · PRODUCTOS PARA GASTRONOMÍA</span>
      <h2>LA PRESENTACIÓN DE TU NEGOCIO<br><em>COMIENZA EN CADA DETALLE</em></h2>
      <p>Creamos soluciones para acompañar la identidad de tu establecimiento gastronómico. Cartas de menú, artículos de ecocuero, bolsas ecológicas y accesorios pensados para que cada mesa y cada entrega transmitan una imagen cuidada y profesional.</p>
      <p>Conocé nuestras diferentes líneas y encontrá productos que se adapten al estilo y las necesidades de tu negocio.</p>
    </section>

    <section class="featured section" id="cartas">
      <div class="section-heading">
        <span class="eyebrow">IDENTIDAD Y PERSONALIDAD PARA TU MESA</span>
        <h2>NUESTRAS <em>CARTAS</em></h2>
        <p>Una carta de menú es mucho más que una lista de platos: es parte de la experiencia que ofrecés. Descubrí nuestras líneas de cartas forradas en ecocuero, con distintas propuestas para acompañar la personalidad de cada restaurante.</p>
      </div>
      <img class="feature-image zoomable" src="${img('nuetras-cartas.png')}" alt="Nuestras cartas de menú">
      <div class="feature-caption">DISTINTAS LÍNEAS · UNA PRESENTACIÓN QUE SE DESTACA</div>
    </section>

    <section class="catalog section">
      ${categories.map(category => `
        <div class="category" id="${category.id}">
          <div class="section-heading">
            <span class="eyebrow">CATÁLOGO JORGE BIANCO</span>
            <h2>${category.title}</h2>
            <p>${category.intro}</p>
          </div>
          <div class="product-grid">
            ${category.products.map(product => `
              <article class="product-card">
                <div class="product-title">${product[0]}</div>
                <div class="product-gallery">
                  ${product.slice(1).map(file => `
                    <img class="product-image zoomable" src="${img(file)}" alt="${product[0]}" loading="lazy">
                  `).join('')}
                </div>
                <a class="product-link" href="${wa('Hola Jorge, quisiera recibir información sobre ' + product[0] + '.')}" target="_blank">CONSULTAR POR ESTA LÍNEA ↗</a>
              </article>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </section>

    <section class="video-section section" id="videos">
      <div class="section-heading">
        <span class="eyebrow">CONOCÉ NUESTROS PRODUCTOS</span>
        <h2>EL PRODUCTO <em>EN DETALLE</em></h2>
        <p>Te invitamos a descubrir nuestros productos en video. Mirá sus características, detalles y presentación.</p>
      </div>
      <div class="video-grid">
        ${videos.map((video, i) => `
          <article class="video-card">
            <video controls playsinline preload="metadata">
              <source src="/videos/${video}" type="video/mp4">
              Tu dispositivo no puede reproducir este video.
            </video>
            <div class="video-label">JORGE BIANCO <span>PRODUCTO ${String(i + 1).padStart(2, '0')}</span></div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="cta-section">
      <span class="eyebrow">HABLEMOS DE TU PROYECTO</span>
      <h2>DALE A TU NEGOCIO<br><em>LA PRESENTACIÓN QUE MERECE</em></h2>
      <p>Consultanos por nuestras líneas de productos. Estamos para ayudarte a encontrar la alternativa ideal para tu restaurante o comercio.</p>
      <a class="gold-button" href="${wa('Hola Jorge, quisiera consultar por sus productos y solicitar un presupuesto.')}" target="_blank">SOLICITAR INFORMACIÓN POR WHATSAPP ↗</a>
    </section>

    <section class="contact section" id="contacto">
      <span class="eyebrow">ESTAMOS PARA ASESORARTE</span>
      <h2>CONTACTO <em>COMERCIAL</em></h2>
      <div class="contact-grid">
        <div><span>WHATSAPP</span><a href="${wa('Hola Jorge, quisiera realizar una consulta.')}" target="_blank">11 6052-7096</a></div>
        <div class="instagram-contact"><span>INSTAGRAM</span><a href="https://www.instagram.com/jorgebianco31/" target="_blank" rel="noopener noreferrer"><svg class="instagram-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="igGradient" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ffdc80"/><stop offset="35%" stop-color="#fcaf45"/><stop offset="65%" stop-color="#e1306c"/><stop offset="100%" stop-color="#833ab4"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#igGradient)"/><rect x="6" y="6" width="12" height="12" rx="3.5" fill="none" stroke="white" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="white" stroke-width="1.8"/><circle cx="17.3" cy="6.9" r="1.1" fill="white"/></svg> @jorgebianco31 ↗</a></div>
        <div><span>DIRECCIÓN</span><strong>Santiago del Estero 1298, 4C<br>CABA, Buenos Aires</strong></div>
        <div><span>HORARIOS</span><strong>Lunes a viernes: 9 a 18 hs<br>Sábados: 9 a 12:30 hs<br>Domingos: cerrado</strong></div>
      </div>
      <a class="gold-button" href="https://www.google.com/maps/search/?api=1&query=Santiago+del+Estero+1298+4C+CABA" target="_blank">CÓMO LLEGAR ↗</a>
    </section>
  </main>

  <footer>
    <img src="${img('logo.jpg')}" alt="Jorge Bianco">
    <p>Cartas de menú · Manteles de ecocuero · Bolsas ecológicas</p>
    <span>JORGE BIANCO · CALIDAD QUE SE VE EN CADA DETALLE</span>
  </footer>

  <a class="whatsapp-float" href="${wa('Hola Jorge, quisiera recibir información sobre sus productos.')}" target="_blank" aria-label="WhatsApp">✆</a>

  <div class="lightbox" id="lightbox">
    <button class="lightbox-close" aria-label="Cerrar">×</button>
    <img src="" alt="Imagen ampliada">
  </div>
`

const lightbox = document.querySelector<HTMLDivElement>('#lightbox')!
const lightboxImage = lightbox.querySelector('img')!

document.querySelectorAll<HTMLImageElement>('.zoomable').forEach(image => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.src
    lightbox.classList.add('active')
  })
})

lightbox.addEventListener('click', event => {
  if (event.target === lightbox || (event.target as HTMLElement).closest('.lightbox-close')) {
    lightbox.classList.remove('active')
    lightboxImage.src = ''
  }
})
