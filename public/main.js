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

const copy = document.getElementById('copy-email');
if (copy) copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = 'Copied ✓'; }
  catch { copy.textContent = copy.dataset.email; }
  setTimeout(() => { copy.textContent = 'Copy email'; }, 2000);
});

// contact form
const form = document.getElementById('contact-form');
const area = form && form.querySelector('textarea');
const count = form && form.querySelector('.count');
function updateCount() { if (area && count) count.textContent = `${area.value.length} / ${area.maxLength}`; }
if (area) area.addEventListener('input', updateCount);
if (form) form.querySelectorAll('.topic').forEach(b => b.addEventListener('click', () => {
  const on = !b.classList.contains('on');
  form.querySelectorAll('.topic').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
  if (on) { b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); }
}));
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const status = form.querySelector('.form-status');
  const btn = form.querySelector('button[type=submit]');
  const set = (text, cls) => { status.textContent = text; status.className = 'form-status ' + (cls || ''); };
  if (!form.checkValidity()) { form.reportValidity(); return; }
  btn.disabled = true; set('Sending...');
  try {
    const payload = Object.fromEntries(new FormData(form));
    const topic = form.querySelector('.topic.on');
    if (topic) payload.message = `[${topic.dataset.topic}] ` + payload.message;
    const res = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    form.reset(); updateCount();
    form.querySelectorAll('.topic').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
    set('Thanks! Your message was sent. I will reply soon.', 'ok');
  } catch (err) {
    set(err.message || 'Something went wrong. Please email me directly.', 'err');
  } finally { btn.disabled = false; }
});