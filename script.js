// Unified Navbar, Footer (with icons), Search Modal, Expandable details, Filters & WhatsApp Service Form
document.addEventListener('DOMContentLoaded', () => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'projects.html', label: 'Projects' },
    { href: 'experience.html', label: 'Experience' },
    { href: 'certificates.html', label: 'Certificates' },
    { href: 'blogs.html', label: 'Blogs' }
  ];

  // 1. Render Unified Navbar
  const navRoot = document.getElementById('site-nav-root');
  if (navRoot) {
    const linksHtml = navItems
      .map((item) => `<li><a href="${item.href}"${currentFile === item.href ? ' class="active"' : ''}>${item.label}</a></li>`)
      .join('');
    navRoot.innerHTML = `
      <nav class="site-nav">
        <div class="nav-inner">
          <a class="nav-brand" href="index.html">Mohammed Abdelmotileb</a>
          <button class="nav-toggle" aria-label="Toggle menu">&#9776;</button>
          <ul class="nav-links">${linksHtml}</ul>
          <div class="nav-actions">
            <button id="open-search" class="icon-btn" title="Search site" aria-label="Search site">&#128269;</button>
          </div>
        </div>
      </nav>
    `;
  }

  // 2. Render Unified Footer with Social Icons + Search Modal
  const footerRoot = document.getElementById('site-footer-root');
  if (footerRoot) {
    footerRoot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <h3 class="serif" style="color:#ffffff;margin-bottom:6px;">Let's Connect</h3>
          <p style="font-size:0.92rem;color:rgba(255,255,255,0.72);">Available for MEP BIM Engineering, Shop Drawings, and Mechanical Power roles.</p>
          <div class="footer-links">
            <a href="https://www.linkedin.com/in/mohammed-abdalmotileb/" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              LinkedIn
            </a>
            <a href="https://www.youtube.com/@EngMohammedAhmed" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              YouTube
            </a>
            <a href="mailto:mohammedabdalmotileb@gmail.com">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
              mohammedabdalmotileb@gmail.com
            </a>
            <a href="https://wa.me/201015352204" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.11c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.31-4.99-4.35-5.14-4.55-.15-.2-1.23-1.63-1.23-3.11 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/></svg>
              WhatsApp (+20 101 535 2204)
            </a>
            <a href="https://drive.google.com/drive/folders/11uR0nQUkg49SL79t2lRvYhcmaux5sksF?usp=drive_link" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.71 3.5 1.15 15l3.43 6 6.55-11.5L7.71 3.5zm4.58 0L8.86 9.5 15.43 21h6.85L15.72 9.5 12.29 3.5zm-.43 11.5L8.43 21h13.71l3.43-6H11.86z"/></svg>
              Freelance Drive
            </a>
          </div>
          <p class="footer-copy">&copy; 2026 Mohammed Ahmed Abdelmotileb &bull; Egypt</p>
        </div>
      </footer>

      <div id="search-modal" class="search-modal" role="dialog" aria-modal="true" aria-label="Search site">
        <div class="search-box">
          <div class="search-input-row">
            <input id="search-input" type="text" placeholder="Search pages, projects, skills, certificates..." />
            <button id="close-search" class="btn btn-teal btn-sm">Close</button>
          </div>
          <div id="search-results" class="search-results"></div>
        </div>
      </div>
    `;
  }

  // 3. Sticky nav scroll & mobile toggle
  const nav = document.querySelector('.site-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  });

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => {
    links?.classList.toggle('open');
  });

  // 4. Expand / collapse buttons
  document.querySelectorAll('.expand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.nextElementSibling;
      if (!target) return;
      const isOpen = target.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.textContent = isOpen ? 'Show Less' : (btn.dataset.label || 'More Details');
    });
  });

  // 5. Category filter pills
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const group = pill.closest('.filter-bar');
      group?.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      document.querySelectorAll('[data-category]').forEach((item) => {
        if (filter === 'all' || item.dataset.category.includes(filter)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 6. Quick Site Search Modal
  const searchBtn = document.getElementById('open-search');
  const searchModal = document.getElementById('search-modal');
  const closeSearch = document.getElementById('close-search');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const siteIndex = [
    { title: 'Home — Overview & Selected Work', url: 'index.html', tags: 'home mep bim siemens energy service request' },
    { title: 'About — Education, Skills & Research', url: 'about.html', tags: 'about qena south valley gpa revit autocad solidworks leed' },
    { title: 'Projects — Freelance MEP & EV Engineering', url: 'projects.html', tags: 'projects dubai warehouse riyadh gym bedayaa hospital balady poultry villa' },
    { title: 'Experience — Siemens Energy, ENG.X & SVU Racing', url: 'experience.html', tags: 'experience internship siemens poweron nfb ever ieee recommendations' },
    { title: 'Certificates — CSWA, ENG.X, Udemy, SKF, EVER', url: 'certificates.html', tags: 'certificates cswa solidworks udemy skf engx ever' },
    { title: 'Blogs — LinkedIn Engineering Articles', url: 'blogs.html', tags: 'blogs posts linkedin siemens poweron vrf shop drawings' }
  ];

  function renderResults(q) {
    if (!searchResults) return;
    const term = q.trim().toLowerCase();
    const matches = term
      ? siteIndex.filter((i) => i.title.toLowerCase().includes(term) || i.tags.includes(term))
      : siteIndex;
    searchResults.innerHTML = matches.length
      ? matches.map((m) => `<a class="search-result-item" href="${m.url}"><span>${m.title}</span><span>&rarr;</span></a>`).join('')
      : '<div style="padding:10px;color:#5b6366;">No matching pages found.</div>';
  }

  searchBtn?.addEventListener('click', () => {
    searchModal?.classList.add('open');
    renderResults('');
    setTimeout(() => searchInput?.focus(), 50);
  });

  closeSearch?.addEventListener('click', () => searchModal?.classList.remove('open'));
  searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) searchModal.classList.remove('open');
  });
  searchInput?.addEventListener('input', (e) => renderResults(e.target.value));

  // 7. WhatsApp Service Request Form
  const serviceForm = document.getElementById('service-request-form');
  serviceForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('req-name')?.value.trim() || '';
    const contact = document.getElementById('req-contact')?.value.trim() || '';
    const service = document.getElementById('req-service')?.value.trim() || '';
    const details = document.getElementById('req-details')?.value.trim() || '';

    const message = [
      'Hello Eng. Mohammed,',
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Service Needed: ${service}`,
      `Project Details: ${details}`
    ].join('\n');

    const waUrl = `https://wa.me/201015352204?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener');
  });
});
