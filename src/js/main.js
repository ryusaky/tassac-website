// This file is intentionally left blank.

document.getElementById('year').textContent = new Date().getFullYear();

// menú responsive
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    if (getComputedStyle(mainNav).display === 'none' || mainNav.style.display === 'none') {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.gap = '12px';
    } else {
      mainNav.style.display = 'none';
    }
  });
}

// traducciones básicas usando data-i18n (actualizadas a Tassac)
const translations = {
  es: {
    "meta.title":"Tassac Import - Demo",
    "nav.home":"Inicio","nav.products":"Productos","nav.about":"Nosotros","nav.contact":"Contacto",
    "hero.title":"Importaciones confiables para tu negocio",
    "hero.subtitle":"Soluciones logísticas, productos y servicio al cliente para toda la cadena de importación.",
    "btn.view_products":"Ver productos","btn.view_more":"Ver más","btn.learn_more":"Leer más",
    "products.title":"Nuestros productos","prod.a":"Producto A","prod.a.desc":"Descripción breve del producto.",
    "prod.b":"Producto B","prod.b.desc":"Descripción breve del producto.","prod.c":"Producto C","prod.c.desc":"Descripción breve del producto.",
    "about.title":"Quiénes somos","about.text":"Empresa dedicada a la importación y distribución con experiencia en logística internacional.","about.more":"Contamos con equipo especializado en comercio exterior, aduanas y logística para facilitar tus importaciones.",
    "footer.info":"Dirección · Teléfono · Email","footer.links":"Enlaces","footer.contact":"Contacto",
    "contact.email":"Email: contacto@tassac.test","contact.title":"Contacto","contact.name":"Nombre","contact.email_label":"Email","contact.message":"Mensaje","contact.send":"Enviar",
    "products.page_title":"Productos - Tassac Import","about.page_title":"Nosotros - Tassac Import","contact.page_title":"Contacto - Tassac Import"
  },
  en: {
    "meta.title":"Tassac Import - Demo",
    "nav.home":"Home","nav.products":"Products","nav.about":"About","nav.contact":"Contact",
    "hero.title":"Reliable imports for your business",
    "hero.subtitle":"Logistics solutions, products and customer service across the import chain.",
    "btn.view_products":"View products","btn.view_more":"View more","btn.learn_more":"Learn more",
    "products.title":"Our products","prod.a":"Product A","prod.a.desc":"Short product description.",
    "prod.b":"Product B","prod.b.desc":"Short product description.","prod.c":"Product C","prod.c.desc":"Short product description.",
    "about.title":"About us","about.text":"Company dedicated to import and distribution with experience in international logistics.","about.more":"We have a team specialized in foreign trade, customs and logistics to facilitate your imports.",
    "footer.info":"Address · Phone · Email","footer.links":"Links","footer.contact":"Contact",
    "contact.email":"Email: contacto@tassac.test","contact.title":"Contact","contact.name":"Name","contact.email_label":"Email","contact.message":"Message","contact.send":"Send",
    "products.page_title":"Products - Tassac Import","about.page_title":"About - Tassac Import","contact.page_title":"Contact - Tassac Import"
  },
  pt: {
    "meta.title":"Tassac Import - Demo",
    "nav.home":"Início","nav.products":"Produtos","nav.about":"Sobre","nav.contact":"Contato",
    "hero.title":"Importações confiáveis para seu negócio",
    "hero.subtitle":"Soluções logísticas, produtos e atendimento ao cliente para toda a cadeia de importação.",
    "btn.view_products":"Ver produtos","btn.view_more":"Ver mais","btn.learn_more":"Saber mais",
    "products.title":"Nossos produtos","prod.a":"Produto A","prod.a.desc":"Breve descrição do produto.",
    "prod.b":"Produto B","prod.b.desc":"Breve descrição do produto.","prod.c":"Produto C","prod.c.desc":"Breve descrição do produto.",
    "about.title":"Quem somos","about.text":"Empresa dedicada à importação e distribuição com experiência em logística internacional.","about.more":"Temos equipe especializada em comércio exterior, alfândega e logística para facilitar suas importações.",
    "footer.info":"Endereço · Telefone · Email","footer.links":"Links","footer.contact":"Contato",
    "contact.email":"Email: contacto@tassac.test","contact.title":"Contato","contact.name":"Nome","contact.email_label":"Email","contact.message":"Mensagem","contact.send":"Enviar",
    "products.page_title":"Produtos - Tassac Import","about.page_title":"Sobre - Tassac Import","contact.page_title":"Contato - Tassac Import"
  }
};

function translatePage(lang) {
  const map = translations[lang] || translations['es'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (map[key]) {
      if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
        el.placeholder = map[key];
      } else {
        el.textContent = map[key];
      }
    }
  });
  if (map['meta.title']) document.title = map['meta.title'];
}

// --- switcher de idioma (mantener como estaba) ---
(function() {
  const langSwitch = document.querySelector('.lang-switch');
  if (!langSwitch) return;

  const langBtn = langSwitch.querySelector('#langBtn');
  const langList = langSwitch.querySelector('#langList');
  const langItems = Array.from(langSwitch.querySelectorAll('.lang-item'));
  const langCodeEl = langSwitch.querySelector('.lang-code');

  const codeMap = { es: 'ES', en: 'EN', pt: 'PT' };
  const saved = localStorage.getItem('siteLang') || 'es';

  function setSelected(lang, persist = true) {
    if (codeMap[lang]) langCodeEl.textContent = codeMap[lang];
    langItems.forEach(i => i.setAttribute('aria-selected', i.dataset.lang === lang ? 'true' : 'false'));
    if (persist) localStorage.setItem('siteLang', lang);
    if (typeof translatePage === 'function') translatePage(lang);
  }

  setSelected(saved, false);

  function openList() {
    langSwitch.classList.add('open');
    langBtn.setAttribute('aria-expanded', 'true');
    langList.setAttribute('aria-hidden', 'false');
    langList.classList.add('open');
    const sel = langItems.find(i => i.dataset.lang === (localStorage.getItem('siteLang') || 'es'));
    if (sel) sel.focus();
  }
  function closeList() {
    langSwitch.classList.remove('open');
    langBtn.setAttribute('aria-expanded', 'false');
    langList.setAttribute('aria-hidden', 'true');
    langList.classList.remove('open');
  }

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langSwitch.classList.contains('open');
    if (isOpen) closeList(); else openList();
  });

  langItems.forEach(item => {
    item.tabIndex = 0;
    item.addEventListener('click', (e) => {
      const lang = item.dataset.lang;
      setSelected(lang, true);
      closeList();
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = langItems[(langItems.indexOf(item) + 1) % langItems.length];
        next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = langItems[(langItems.indexOf(item) - 1 + langItems.length) % langItems.length];
        prev.focus();
      } else if (e.key === 'Escape') {
        closeList();
        langBtn.focus();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!langSwitch.contains(e.target)) closeList();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeList();
  });
})();

/* Reveal on load and on scroll (IntersectionObserver) */
(function() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const selectors = [
    '.hero-inner',
    '.products',
    '.product-grid .card',
    '.about',
    '.contact-section .contact-info',
    '.contact-section .contact-form',
    '.contact-form-wrap',
    '.footer-grid',
    '.footer-bottom'
  ];

  // Add initial .reveal classes where appropriate
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      // if container we want stagger children
      if (el.matches('.product-grid') || el.matches('.contact-grid')) {
        el.classList.add('reveal-stagger');
      } else {
        el.classList.add('reveal');
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // if element is not needed to observe after reveal, unobserve
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.08
  });

  // Observe each reveal element
  document.querySelectorAll('.reveal, .reveal-stagger, .product-grid .card').forEach(el => {
    observer.observe(el);
  });

  // Ensure top of page elements animate on load (small delay)
  window.addEventListener('load', () => {
    // small timeout so CSS is ready
    setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
        // if already near top, ensure it's visible quickly
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('in-view');
          try { observer.unobserve(el); } catch(e){}
        }
      });
    }, 80);
  });
})();

/* Floating WhatsApp button (crea dinámicamente para que esté en todas las páginas) */
(function() {
  try {
    const phone = '519999999999'; // sin '+' según wa.me
    const message = 'Hola, vi su página web y estoy interesado en trabajar con ustedes.';
    const encoded = encodeURIComponent(message);
    const href = `https://wa.me/${phone}?text=${encoded}`;

    // evitar duplicados si ya existe
    if (document.querySelector('.whatsapp-btn')) return;

    const wrap = document.createElement('div');
    wrap.className = 'whatsapp-btn';
    wrap.setAttribute('aria-hidden', 'false');

    // anchor con icono SVG y etiqueta accesible
    wrap.innerHTML = `
      <a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0012 0C5.37 0 .01 5.36.01 12c0 2.11.55 4.17 1.6 5.98L0 24l6.3-1.62A11.92 11.92 0 0012 24c6.63 0 11.99-5.36 11.99-12a11.8 11.8 0 00-3.47-8.5z" fill="white" opacity="0.06"/>
          <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.272-.099-.47-.149-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.477-.885-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.297.298-.496.099-.198 0-.372-.05-.52-.05-.149-.67-1.613-.92-2.212-.242-.582-.487-.503-.67-.513l-.57-.01c-.198 0-.52.074-.792.372-.272.298-1.04 1.015-1.04 2.479 0 1.462 1.064 2.877 1.213 3.074.148.198 2.095 3.2 5.076 4.487 0 0 .068.028.15.028.544 0 1.058-.208 1.473-.598.415-.39.697-.914.78-1.193.083-.28.083-.52.058-.598-.025-.079-.093-.114-.39-.261z" fill="white"/>
        </svg>
        <span class="wa-label">Contactar por WhatsApp</span>
      </a>
    `;

    document.body.appendChild(wrap);
  } catch (e) {
    // silent fail
    console.warn('WhatsApp button init failed', e);
  }
})();