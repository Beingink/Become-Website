// Nav scroll state + mobile toggle
  const nav = document.getElementById('siteNav');
  const onScroll = () => { nav.classList.toggle('scrolled', window.scrollY > 40); };
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }));

  // Reveal on scroll
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold:0.15 });
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
  }

  // Weekly rail controls
  const rail = document.getElementById('weekRail');
  document.getElementById('railPrev').addEventListener('click', ()=> rail.scrollBy({left:-380, behavior:'smooth'}));
  document.getElementById('railNext').addEventListener('click', ()=> rail.scrollBy({left:380, behavior:'smooth'}));

  // Testimonial carousel
  const slides = document.querySelectorAll('.testi-slide');
  const dots = document.querySelectorAll('#testiDots button');
  let ti = 0, tTimer;
  function showTesti(i){
    slides.forEach(s=>s.classList.remove('active'));
    dots.forEach(d=>d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    ti = i;
  }
  dots.forEach((d,i)=> d.addEventListener('click', ()=>{ showTesti(i); resetTimer(); }));
  function resetTimer(){
    clearInterval(tTimer);
    if(!reduce){ tTimer = setInterval(()=> showTesti((ti+1)%slides.length), 6000); }
  }
  resetTimer();
