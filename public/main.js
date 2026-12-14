const root = document.documentElement;
try { if (localStorage.theme === 'dark') root.classList.add('dark'); } catch {}

document.getElementById('theme').addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch {}
});

const links = document.querySelectorAll('nav a');
links.forEach(a => a.addEventListener('click', () => {
  links.forEach(l => l.classList.toggle('active', l === a));
}));

if ('IntersectionObserver' in window) {
  // fade cards in as they scroll into view
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('reveal'); reveal.unobserve(e.target); }
  }));
  document.querySelectorAll('.card').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
}
