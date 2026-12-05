// Sticky nav scroll effect, mobile toggle, expandable blocks, filters, and quick search
document.addEventListener('DOMContentLoaded', () => {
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

  // Expand / collapse buttons
  document.querySelectorAll('.expand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.nextElementSibling;
      if (!target) return;
      const isOpen = target.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.textContent = isOpen ? 'Show Less' : (btn.dataset.label || 'More Details');
    });
  });

  // Category filter pills (Projects & Certificates)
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

  // Quick Site Search Modal
  const searchBtn = document.getElementById('open-search');
  const searchModal = document.getElementById('search-modal');
  const closeSearch = document.getElementById('close-search');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const siteIndex = [
    { title: 'Home — Overview & Selected Work', url: 'index.html', tags: 'home mep bim siemens energy' },
    { title: 'About — Education, Skills & Research', url: 'about.html', tags: 'about qena south valley gpa revit autocad solidworks leed' },
    { title: 'Projects — Freelance MEP & Revit Families', url: 'projects.html', tags: 'projects dubai warehouse riyadh gym bedayaa hospital balady poultry villa' },
    { title: 'Experience — Siemens Energy, ENG.X & SVU Racing', url: 'experience.html', tags: 'experience internship siemens poweron egyptalum nfb ever ieee' },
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
});
