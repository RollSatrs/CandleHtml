/* ========== CURSOR GLOW ========== */
const glow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', e => {
  glow.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`;
});

document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });


/* ========== SCROLL → navbar ========== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });


/* ========== SCROLL REVEAL ========== */
const animEls = document.querySelectorAll('[data-anim]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el   = entry.target;
    const delay = parseFloat(el.dataset.delay || 0);
    setTimeout(() => el.classList.add('visible'), delay * 1000);
    observer.unobserve(el);
  });
}, { threshold: 0.15 });

animEls.forEach(el => observer.observe(el));


/* ========== PARALLAX on mouse move ========== */
const wrap = document.getElementById('photoWrap');
const img  = document.getElementById('heroImg');

if (wrap && img) {
  document.addEventListener('mousemove', e => {
    const { innerWidth: W, innerHeight: H } = window;
    const x = (e.clientX / W - 0.5) * 2;   // -1 … 1
    const y = (e.clientY / H - 0.5) * 2;

    /* Изображение чуть смещается — едва заметно */
    img.style.transform = `translate(${x * -6}px, ${y * -5}px) scale(1.04)`;
    img.style.transition = 'transform .08s linear';
  });

  /* Возврат при уходе мыши */
  document.addEventListener('mouseleave', () => {
    img.style.transform = 'translate(0,0) scale(1)';
    img.style.transition = 'transform .8s ease';
  });
}


/* ========== MAGNETIC BUTTON ========== */
const btn = document.getElementById('shopBtn');

if (btn) {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width  / 2;
    const cy = r.top  + r.height / 2;
    const dx = (e.clientX - cx) * 0.25;
    const dy = (e.clientY - cy) * 0.25;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform .5s cubic-bezier(.22,.68,0,1.4)';
  });

  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform .15s ease, background .35s, gap .3s';
  });
}
