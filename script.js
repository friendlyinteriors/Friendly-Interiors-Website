'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
document.querySelectorAll('.footer-top > div:last-child').forEach(contactBlock => {
  if (!contactBlock.querySelector('a[href*="instagram.com"]')) {
    const instagram = document.createElement('a');
    instagram.href = 'https://www.instagram.com/friendly_interiors_studio/';
    instagram.target = '_blank';
    instagram.rel = 'noopener';
    instagram.textContent = 'Instagram ↗';
    contactBlock.append(instagram);
  }
});
if (menuButton && navigation) {
  document.documentElement.classList.add('js');
  menuButton.hidden = false;
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
}

const hero = document.querySelector('.hero');
if (hero && !document.querySelector('.trust-strip')) {
  const trustStrip = document.createElement('section');
  trustStrip.className = 'trust-strip';
  trustStrip.setAttribute('aria-label', 'Friendly Interiors strengths');
  trustStrip.innerHTML = '<div><strong>Nairobi studio</strong><span>A considered base for global work</span></div><div><strong>Worldwide reach</strong><span>Remote collaboration across borders</span></div><div><strong>One accountable team</strong><span>Design and project management together</span></div><div><strong>End-to-end care</strong><span>From brief to final handover</span></div>';
  hero.after(trustStrip);
}

const premiumGallery = document.querySelector('.premium-gallery-grid');
if (premiumGallery && !premiumGallery.querySelector('[data-site-assessment]')) {
  const siteAssessment = document.createElement('figure');
  siteAssessment.dataset.siteAssessment = 'true';
  siteAssessment.innerHTML = '<img src="images/site%20visit%20day.jpg" alt="Friendly Interiors team member measuring a commercial interior before installation" loading="lazy" decoding="async"><figcaption><span>Site assessment</span><strong>Good design starts on site.</strong></figcaption>';
  premiumGallery.insertBefore(siteAssessment, premiumGallery.lastElementChild);
}

const serviceDirectory = document.querySelector('#service-guide');
if (serviceDirectory && !document.querySelector('#capabilities')) {
  const capabilities = document.createElement('section');
  capabilities.id = 'capabilities';
  capabilities.className = 'section capability-section';
  capabilities.innerHTML = `<div class="section-heading"><p class="eyebrow">What the company does</p><h2>One considered process.<br>Every detail covered.</h2><p>Friendly Interiors brings design direction, practical planning and professional delivery together from the first conversation to final handover.</p></div><div class="capability-grid"><article><span>01</span><h3>Interior Design &amp; Concept Development</h3><p>Refined design concepts balancing aesthetics, functionality, lifestyle and your vision.</p></article><article><span>02</span><h3>Space Planning &amp; Layout Design</h3><p>Furniture, circulation, zoning and spatial relationships planned for comfort, efficiency and usability.</p></article><article><span>03</span><h3>Project Planning &amp; Management</h3><p>Scope, schedules, budgets, procurement requirements and execution plans from commencement to completion.</p></article><article><span>04</span><h3>Budget &amp; Cost Management</h3><p>Realistic budgets, expenditure monitoring and resource management for financial control.</p></article><article><span>05</span><h3>Material &amp; Finish Specification</h3><p>Flooring, wall finishes, cabinetry, lighting, fabrics, hardware, sanitary fittings and decorative finishes.</p></article><article><span>06</span><h3>Procurement &amp; Supplier Coordination</h3><p>Materials, furniture and finishes sourced while coordinating deliveries, lead times and quality.</p></article><article><span>07</span><h3>Site Supervision &amp; Quality Control</h3><p>Installation and workmanship overseen to maintain the approved design and quality standards.</p></article><article><span>08</span><h3>Contractor &amp; Trade Coordination</h3><p>Carpenters, electricians, plumbers, painters, gypsum installers and other specialists kept aligned.</p></article><article><span>09</span><h3>Renovation &amp; Interior Fit-Out</h3><p>Residential and commercial transformations including kitchens, bathrooms, offices, living spaces, ceilings and flooring.</p></article><article><span>10</span><h3>Custom Joinery &amp; Furniture Solutions</h3><p>Kitchens, wardrobes, TV units, storage solutions, reception counters and bespoke interior elements.</p></article><article><span>11</span><h3>Furniture Design</h3><p>Purposeful furniture concepts developed around the room, the way it is used and the character of the wider interior.</p></article><article><span>12</span><h3>Lighting &amp; Electrical Planning</h3><p>Lighting positions, ambient and feature lighting, switches, sockets and electrical requirements planned around the concept.</p></article><article><span>13</span><h3>Client Coordination &amp; Reporting</h3><p>Clear communication around approvals, progress, budgets, variations and key project decisions.</p></article><article><span>14</span><h3>Project Handover</h3><p>Final inspections, outstanding corrections and a completed space ready for occupation and use.</p></article></div>`;
  const capabilityNote = document.createElement('div');
  capabilityNote.className = 'capability-note';
  capabilityNote.innerHTML = '<strong>Why both roles matter</strong><span>An interior designer shapes how the space looks, feels and functions. A project manager protects how it is planned, budgeted, coordinated and delivered. Bringing both roles into the project early helps prevent costly changes, disconnected decisions and avoidable delays.</span>';
  capabilities.querySelector('.section-heading').append(capabilityNote);
  const broaderCapabilities = document.createElement('div');
  broaderCapabilities.className = 'capability-grid capability-grid-extended';
  broaderCapabilities.innerHTML = '<article><span>15</span><h3>Interior Styling &amp; Furnishing</h3><p>Furniture, soft furnishings, accessories, art and finishing layers selected to make the space feel complete.</p></article><article><span>16</span><h3>Furniture Procurement</h3><p>Furniture recommendations, sourcing, quotations, delivery coordination and placement for a cohesive result.</p></article><article><span>17</span><h3>3D Visualisation &amp; Design Presentation</h3><p>Visual references, moodboards and presentation material that help clients understand the proposed direction before work begins.</p></article><article><span>18</span><h3>Design Drawings &amp; Documentation</h3><p>Plans, elevations, schedules and written specifications that give trades and suppliers a clear design reference.</p></article><article><span>19</span><h3>Site Measurement &amp; Assessment</h3><p>Existing conditions, dimensions, access, services and site constraints reviewed before decisions are finalised.</p></article><article><span>20</span><h3>Renovation Feasibility &amp; Surveys</h3><p>Early guidance on what is possible, what needs investigation and which decisions may affect scope, cost or timing.</p></article><article><span>21</span><h3>Brand &amp; Customer Experience Interiors</h3><p>Commercial environments shaped around identity, customer flow, staff use and the experience a business wants to create.</p></article><article><span>22</span><h3>Art, Accessories &amp; Window Treatments</h3><p>Decorative details, mirrors, plants, curtains and blinds chosen to balance function, comfort and atmosphere.</p></article><article><span>23</span><h3>Snagging &amp; Defects Coordination</h3><p>Outstanding items recorded, assigned and followed through before the project is considered complete.</p></article><article><span>24</span><h3>Aftercare &amp; Ongoing Support</h3><p>Post-handover guidance and follow-up support for adjustments, additions and future improvements.</p></article>';
  capabilities.querySelector('.capability-grid').after(broaderCapabilities);
  serviceDirectory.before(capabilities);
}

const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.project-card[data-category]')];
if (filters && projects.length) {
  filters.hidden = false;
  function filterProjects(value) {
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === value));
    });
    let count = 0;
    projects.forEach(project => {
      project.hidden = value !== 'all' && !project.dataset.category.split(' ').includes(value);
      if (!project.hidden) count++;
    });
    document.querySelector('#filter-status').textContent = `${count} project ${count === 1 ? 'story' : 'stories'} shown.`;
  }
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button) filterProjects(button.dataset.filter);
  });
  window.addEventListener('hashchange', () => {
    const target = projects.find(project => `#${project.id}` === location.hash);
    if (target && target.hidden) {
      filterProjects('all');
      target.scrollIntoView();
    }
  });
}

function buildWhatsAppUrl(form) {
  const data = new FormData(form);
  const read = name => String(data.get(name) || '').trim();
  const message = [
    'Hello Friendly Interiors, I would like to discuss a project.',
    `Name: ${read('name')}`,
    `Location: ${read('location')}`,
    `Space: ${read('space')}`,
    `Service: ${read('service')}`,
    `Budget (KES): ${read('budget') || 'To discuss'}`,
    `Preferred timing: ${read('timing') || 'To discuss'}`,
    `My vision: ${read('vision') || 'I would like to explore ideas with your team.'}`
  ].join('\n');
  return `https://wa.me/254724507910?text=${encodeURIComponent(message)}`;
}

const projectForm = document.querySelector('#project-form');
if (projectForm) {
  const params = new URLSearchParams(location.search);
  for (const name of ['service', 'space']) {
    const field = projectForm.elements.namedItem(name);
    const value = params.get(name);
    if (value && [...field.options].some(option => option.value === value)) field.value = value;
  }
  for (const name of ['name', 'location']) {
    const field = projectForm.elements.namedItem(name);
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  document.querySelector('#enquiry-submit').hidden = false;
  projectForm.addEventListener('submit', event => {
    event.preventDefault();
    for (const name of ['name', 'location']) {
      const field = projectForm.elements.namedItem(name);
      field.setCustomValidity(field.value.trim() ? '' : 'Please enter this detail.');
    }
    if (!projectForm.reportValidity()) return;
    window.location.assign(buildWhatsAppUrl(projectForm));
  });
}

const heroImages = [...document.querySelectorAll('.hero-image')];
const heroDots = [...document.querySelectorAll('.hero-dot')];
if (heroImages.length && heroDots.length) {
  let heroIndex = 0;
  const updateHero = index => {
    heroIndex = index;
    heroImages.forEach((image, imageIndex) => {
      image.classList.toggle('is-active', imageIndex === heroIndex);
    });
    heroDots.forEach((dot, dotIndex) => {
      const active = dotIndex === heroIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  };
  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      updateHero(index);
      clearInterval(heroSliderTimer);
      heroSliderTimer = setInterval(() => {
        updateHero((heroIndex + 1) % heroImages.length);
      }, 4000);
    });
  });
  let heroSliderTimer = setInterval(() => {
    updateHero((heroIndex + 1) % heroImages.length);
  }, 4000);
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const SUPABASE_URL = 'https://0ec90b57d6e95fcbda19832f.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw';

if (
  document.body.classList.contains('home') &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  document.documentElement.classList.add('js');
  const revealSelector = [
    '.hero-card > *',
    '.metric-item',
    '.trust-strip > div',
    '.section-heading',
    '.heading-row',
    '.pathway-grid article',
    '.home-projects article',
    '.editorial-split figure',
    '.editorial-split > div',
    '.premium-gallery-grid figure',
    '.capability-note',
    '.capability-grid article',
    '.process-visuals img',
    '.process-grid li',
    '.compact-note',
    '.advertise-strip > div',
    '.closing-cta > div'
  ].join(', ');
  const revealElements = [...document.querySelectorAll(revealSelector)];
  revealElements.forEach(element => {
    element.setAttribute('data-reveal', '');
    const group = element.parentElement
      ? [...element.parentElement.children].filter(child => child.hasAttribute('data-reveal'))
      : [];
    element.dataset.revealDelay = String(Math.min(Math.max(group.indexOf(element), 0), 5) * 90);
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      revealObserver.unobserve(element);
      window.setTimeout(() => {
        element.classList.add('is-visible');
        window.setTimeout(() => {
          element.classList.remove('is-visible');
          element.removeAttribute('data-reveal');
        }, 900);
      }, Number(element.dataset.revealDelay));
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealElements.forEach(element => revealObserver.observe(element));
}

const portfolioPage = document.body.hasAttribute('data-portfolio-page');
if (portfolioPage) {
  const grid = document.querySelector('#portfolio-grid');
  const filtersBar = document.querySelector('#portfolio-filters');
  const statusLine = document.querySelector('#portfolio-status');
  const fallbackProjects = [
    {
      title: 'Living room installation in progress',
      room_type: 'Living spaces',
      summary: 'A living room taking shape on site, with measured positioning, ceiling details and fitted elements coordinated for the final finish.',
      image_path: 'images/f8.jpg',
      orientation: 'portrait'
    },
    {
      title: 'Kitchen installation in progress',
      room_type: 'Kitchens',
      summary: 'A tiled kitchen installation being checked on site as the team brings the cabinetry, surfaces and final details together.',
      image_path: 'images/f9.jpg',
      orientation: 'portrait'
    },
    {
      title: 'Feature wall installation',
      room_type: 'TV & media walls',
      summary: 'A statement feature wall being installed with layered stone-look material and warm detailing to anchor the room.',
      image_path: 'images/f10.jpg',
      orientation: 'portrait'
    }
  ];

  const escapeHtml = value => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\'', '&#39;');

  const escapeAttr = value => encodeURIComponent(String(value));

  let allProjects = [];
  let activeFilter = 'all';

  const applyFilter = value => {
    activeFilter = value;
    filtersBar.querySelectorAll('button[data-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === value));
    });
    let count = 0;
    grid.querySelectorAll('.portfolio-card').forEach(card => {
      const matches = value === 'all' || card.dataset.room === value;
      card.hidden = !matches;
      if (matches) count++;
    });
    const roomLabel = value === 'all' ? 'all rooms' : value;
    statusLine.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'} in ${roomLabel}.`;
  };

  const render = projects => {
    grid.removeAttribute('aria-busy');
    if (!projects.length) {
      grid.innerHTML = '<p class="portfolio-loading">Our latest projects are being prepared. Please check back soon, or <a href="contact.html#contact">contact the studio</a>.</p>';
      statusLine.textContent = '';
      return;
    }
    grid.innerHTML = projects.map((project, index) => `
      <article class="portfolio-card${project.orientation === 'landscape' ? ' is-landscape' : ''}" data-room="${escapeHtml(project.room_type)}">
        <figure class="portfolio-card-image"><img src="${escapeHtml(project.image_path)}" alt="${escapeHtml(project.title)} — ${escapeHtml(project.room_type)}" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async"></figure>
        <div class="portfolio-card-copy">
          <p class="tag">${escapeHtml(project.room_type)}</p>
          <h2>${escapeHtml(project.title)}</h2>
          <p>${escapeHtml(project.summary)}</p>
          <a class="text-link" href="contact.html?service=${escapeAttr(project.room_type)}&space=${escapeAttr(project.room_type)}#contact">Discuss a similar space <span aria-hidden="true">↗</span></a>
        </div>
      </article>`).join('');

    const roomTypes = [...new Set(projects.map(project => project.room_type))];
    const buttons = [
      { label: 'All rooms', value: 'all' },
      ...roomTypes.map(room => ({ label: room, value: room }))
    ];
    filtersBar.innerHTML = buttons.map(button =>
      `<button type="button" data-filter="${escapeHtml(button.value)}" aria-pressed="false">${escapeHtml(button.label)}</button>`
    ).join('');
    filtersBar.hidden = false;
    filtersBar.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (button) applyFilter(button.dataset.filter);
    });
    applyFilter('all');
  };

  const loadFallback = () => {
    if (grid.dataset.fallbackLoaded) return;
    grid.dataset.fallbackLoaded = 'true';
    render(fallbackProjects);
  };

  fetch(`${SUPABASE_URL}/rest/v1/portfolio_projects?select=title,room_type,summary,image_path,orientation,sort_order&is_published=eq.true&order=sort_order.asc,created_at.desc`, {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Accept': 'application/json'
    }
  })
    .then(response => {
      if (!response.ok) throw new Error(`Portfolio request failed (${response.status})`);
      return response.json();
    })
    .then(rows => {
      if (!Array.isArray(rows) || !rows.length) throw new Error('No projects returned');
      allProjects = rows;
      render(allProjects);
    })
    .catch(() => {
      grid.removeAttribute('aria-busy');
      statusLine.textContent = 'Projects could not be loaded just now — showing a quick preview instead.';
      loadFallback();
    });
}

if (!document.querySelector('#booking-dialog')) {
  const bookingDialog = document.createElement('dialog');
  bookingDialog.id = 'booking-dialog';
  bookingDialog.className = 'booking-dialog';
  bookingDialog.innerHTML = `
    <div class="booking-panel">
      <button type="button" class="booking-close" aria-label="Close the booking form">✕</button>
      <p class="eyebrow">Book a consultation</p>
      <h2>Let's plan your space together.</h2>
      <p class="booking-lede">Tell us a little about your project and preferred timing. We'll confirm your appointment on WhatsApp.</p>
      <form id="booking-form">
        <div class="form-grid">
          <label>Name<input name="name" type="text" required autocomplete="name" placeholder="Your full name"></label>
          <label>Phone or WhatsApp number<input name="phone" type="tel" required autocomplete="tel" placeholder="e.g. 0724 507 910"></label>
        </div>
        <div class="form-grid">
          <label>Location<input name="location" type="text" required placeholder="e.g. Nairobi, Kenya"></label>
          <label>Project type<select name="service">
            <option value="Residential interior design">Residential interior design</option>
            <option value="Commercial interior design">Commercial interior design</option>
            <option value="Renovation &amp; fit-out">Renovation &amp; fit-out</option>
            <option value="Consultation only">Consultation only</option>
            <option value="Other">Other</option>
          </select></label>
        </div>
        <div class="form-grid">
          <label>Preferred date<input name="date" type="date" required></label>
          <label>Preferred time<select name="time">
            <option value="Morning (9am - 12pm)">Morning (9am - 12pm)</option>
            <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
            <option value="Evening (4pm - 7pm)">Evening (4pm - 7pm)</option>
          </select></label>
        </div>
        <label>What would you like to discuss?<textarea name="notes" rows="3" placeholder="Rooms, ideas, budget, anything helpful."></textarea></label>
        <p class="form-note">We'll review your request and confirm the exact appointment time on WhatsApp at <strong>+254 724 507 910</strong>.</p>
        <button class="button" type="submit">Send booking request <span aria-hidden="true">↗</span></button>
      </form>
    </div>`;
  document.body.append(bookingDialog);

  const bookingForm = bookingDialog.querySelector('#booking-form');
  const dateInput = bookingForm.querySelector('input[name="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
  const openBooking = () => {
    if (typeof bookingDialog.showModal === 'function') bookingDialog.showModal();
    else bookingDialog.setAttribute('open', '');
  };
  document.querySelectorAll('[data-open-booking]').forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      openBooking();
    });
  });
  bookingDialog.querySelector('.booking-close').addEventListener('click', () => bookingDialog.close());
  bookingDialog.addEventListener('click', event => {
    if (event.target === bookingDialog) bookingDialog.close();
  });
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const read = name => String(data.get(name) || '').trim();
    const payload = {
      name: read('name'),
      phone: read('phone'),
      location: read('location'),
      service: read('service'),
      preferred_date: read('date'),
      preferred_time: read('time'),
      notes: read('notes') || null
    };
    const submitButton = bookingForm.querySelector('.button');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }
    fetch(`${SUPABASE_URL}/rest/v1/booking_requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    })
      .then(response => {
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
      })
      .catch(() => {})
      .finally(() => {
        const message = [
          'Hello Friendly Interiors, I would like to book a consultation.',
          `Name: ${payload.name}`,
          `Phone: ${payload.phone}`,
          `Location: ${payload.location}`,
          `Project type: ${payload.service}`,
          `Preferred date: ${payload.preferred_date}`,
          `Preferred time: ${payload.preferred_time}`,
          `Notes: ${payload.notes || 'To discuss.'}`
        ].join('\n');
        window.open(`https://wa.me/254724507910?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
        bookingDialog.close();
        bookingForm.reset();
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Send booking request <span aria-hidden="true">↗</span>';
        }
      });
  });
}
