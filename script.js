// small UI helpers: nav toggle and year update
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(toggle){
    toggle.addEventListener('click', ()=>{
      nav.style.display = (nav.style.display === 'flex' || nav.style.display === 'block') ? 'none' : 'block';
    });
  }
  const yearSpan = document.getElementById('year');
  if(yearSpan) yearSpan.textContent = new Date().getFullYear();

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        if(window.innerWidth <= 720 && nav){ nav.style.display = 'none'; }
      }
    });
  });
  // Reveal on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // Background parallax (subtle) on mouse move
  const blobs = document.querySelectorAll('.bg-visual .blob');
  if(blobs.length){
    window.addEventListener('mousemove', (e)=>{
      const x = (e.clientX / window.innerWidth - 0.5) * 30; // range
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      blobs.forEach((b,i)=>{
        const depth = (i+1)/blobs.length;
        b.style.transform = `translate3d(${x*depth}px, ${y*depth}px, 0)`;
      });
    });
  }

  // Stagger reveal delays for nicer appearance
  document.querySelectorAll('.reveal').forEach((el, idx)=>{
    el.style.setProperty('--reveal-delay', (idx * 120) + 'ms');
  });

  // Project card tilt interaction
  document.querySelectorAll('.project-card').forEach(card=>{
    const content = card.querySelector('.content') || card;
    card.addEventListener('mousemove', (e)=>{
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 10; // -5 .. 5
      const rotX = (0.5 - y) * 10;
      content.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', ()=>{
      content.style.transform = '';
    });
  });

  // Scroll indicator visibility
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if(scrollIndicator){
    const toggleIndicator = ()=>{
      if(window.scrollY > 160) scrollIndicator.style.opacity = '0';
      else scrollIndicator.style.opacity = '1';
    };
    toggleIndicator();
    window.addEventListener('scroll', ()=>{
      toggleIndicator();
    });
  }

  // Photo lightbox modal behavior
  const photoModal = document.querySelector('.photo-modal');
  const modalImg = photoModal && photoModal.querySelector('img');
  const closeBtn = photoModal && photoModal.querySelector('.photo-modal-close');
  const openPhoto = (src, alt) => {
    if(!photoModal) return;
    modalImg.src = src;
    modalImg.alt = alt || '';
    photoModal.classList.add('open');
    photoModal.setAttribute('aria-hidden','false');
    // lock scroll
    document.documentElement.style.overflow = 'hidden';
    // focus close button
    closeBtn && closeBtn.focus();
  };
  const closePhoto = ()=>{
    if(!photoModal) return;
    photoModal.classList.remove('open');
    photoModal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';
  };
  document.querySelectorAll('.clickable-photo').forEach(img=>{
    img.addEventListener('click', ()=> openPhoto(img.src, img.alt));
    img.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhoto(img.src,img.alt); } });
  });
  if(closeBtn) closeBtn.addEventListener('click', closePhoto);
  // click on backdrop closes
  document.querySelectorAll('[data-close="true"]').forEach(el=>el.addEventListener('click', closePhoto));
  // escape key
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closePhoto(); });

  // Theme toggle: persist in localStorage and respect prefers-color-scheme
  const themeToggle = document.getElementById('theme-toggle');
  const applyTheme = (theme)=>{
    if(theme === 'dark'){
      document.body.classList.add('dark');
      if(themeToggle) themeToggle.textContent = '☀️';
    } else {
      document.body.classList.remove('dark');
      if(themeToggle) themeToggle.textContent = '🌙';
    }
  };
  const stored = localStorage.getItem('theme');
  if(stored){ applyTheme(stored); }
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){ applyTheme('dark'); }
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const next = document.body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }
});