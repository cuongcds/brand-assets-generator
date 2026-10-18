// Builds the standalone index.html shipped in the ZIP: same content as the live preview popup,
// styled by css/theme-variables.css and using the exported images/ files.

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const PREVIEW_EXPORT_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; font-size: 14px; line-height: 1.5; background: var(--color-bg); color: var(--color-text); }
a { color: inherit; text-decoration: none; }
h1, h2, h3, h4, p { margin: 0; }

:root {
  --on-primary: #fff; --on-secondary: #fff; --on-accent: #fff;
  --primary-dark: color-mix(in srgb, var(--color-primary) 85%, #000);
  --primary-text: color-mix(in srgb, var(--color-primary) 80%, #000);
  --primary-soft: color-mix(in srgb, var(--color-primary) 14%, var(--color-surface));
}
@supports (color: oklch(from red l c h)) {
  :root {
    --on-primary: oklch(from var(--color-primary) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --on-secondary: oklch(from var(--color-secondary) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --on-accent: oklch(from var(--color-accent) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --primary-dark: oklch(from var(--color-primary) calc(l - 0.06) c h);
    --primary-text: oklch(from var(--color-primary) min(l, 0.45) c h);
  }
}

.wrap { max-width: 768px; margin: 0 auto; padding: 20px; display: flex; flex-direction: column; gap: 20px; }
section, footer { scroll-margin-top: 90px; }
.card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; box-shadow: 0 1px 2px rgb(0 0 0 / .05); }
.muted { color: var(--color-muted-foreground); }
.small { font-size: 12px; }
.tiny { font-size: 11px; }

.btn { display: inline-block; padding: 8px 16px; font-size: 12px; font-weight: 600; border-radius: 8px; border: 1px solid transparent; cursor: pointer; font-family: inherit; transition: background-color .15s; }
.btn-primary { background: var(--color-primary); color: var(--on-primary); }
.btn-primary:hover { background: var(--primary-dark); }
.btn-accent { background: var(--color-accent); color: var(--on-accent); }
.btn-outline { border-color: var(--color-primary); color: var(--primary-text); background: transparent; }
.btn-outline:hover { background: var(--primary-soft); }
.btn-light { background: var(--color-surface); color: var(--primary-text); }

header.site { position: sticky; top: 12px; z-index: 10; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.logo { display: flex; align-items: center; }
.logo img { height: 32px; max-width: 144px; width: auto; object-fit: contain; display: block; }
.logo.lg img { height: 48px; max-width: 224px; }
.nav { display: flex; gap: 4px; font-size: 12px; font-weight: 500; }
.nav a { padding: 6px 12px; border-radius: 8px; color: var(--color-muted-foreground); transition: background-color .15s, color .15s; }
.nav a:hover { background: var(--color-muted); color: var(--color-text); }
.nav a.active { background: var(--primary-soft); color: var(--primary-text); font-weight: 600; }
@media (max-width: 640px) { .nav { display: none; } }

.hero { padding: 24px; text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center; }
.badge { display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: .05em; background: var(--color-secondary); color: var(--on-secondary); }
.hero h1 { font-size: 24px; font-weight: 800; letter-spacing: -.02em; }
.hero p { max-width: 448px; font-size: 12px; }
.row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; padding-top: 8px; }

.grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
@media (max-width: 640px) { .grid2 { grid-template-columns: 1fr; } }
.feature { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.feature h3 { font-size: 14px; font-weight: 700; }
.icon-box { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; }
.bg-primary { background: var(--color-primary); color: var(--on-primary); }
.bg-secondary { background: var(--color-secondary); color: var(--on-secondary); }

#reviews { display: flex; flex-direction: column; gap: 20px; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; text-align: center; }
.stat { padding: 12px; background: var(--color-muted); border: 1px solid var(--color-border); border-radius: 12px; }
.stat b { display: block; font-size: 20px; font-weight: 800; color: var(--primary-text); }
.testimonial { padding: 20px; display: flex; gap: 12px; align-items: flex-start; }
.avatar { width: 40px; height: 40px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; background: var(--color-accent); color: var(--on-accent); }
.stars { color: var(--color-accent); font-size: 12px; }

.cta { padding: 20px; border-radius: 12px; background: var(--color-primary); color: var(--on-primary); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.cta h2 { font-size: 16px; font-weight: 700; }
.cta p { font-size: 12px; opacity: .8; }

.contact { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
.contact h2 { font-size: 16px; font-weight: 700; }
form { display: flex; flex-direction: column; gap: 12px; }
label { display: block; font-size: 12px; font-weight: 500; }
label.check { display: inline-flex; align-items: center; gap: 8px; color: var(--color-muted-foreground); font-weight: 400; }
input[type=text], input[type=email], select, textarea { display: block; width: 100%; margin-top: 4px; padding: 8px 12px; font: inherit; font-size: 12px; color: inherit; background: var(--color-surface); border: 1px solid var(--color-input); border-radius: 8px; }
input[type=text]:focus, input[type=email]:focus, select:focus, textarea:focus { outline: none; border-color: color-mix(in srgb, var(--color-primary) 55%, var(--color-input)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 15%, transparent); }
input[type=checkbox] { accent-color: var(--color-primary); }
.cols { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (max-width: 640px) { .cols { grid-template-columns: 1fr; } }

footer.site { padding: 20px; background: var(--color-muted); border: 1px solid var(--color-border); border-radius: 12px; display: flex; flex-direction: column; gap: 16px; }
.fgrid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 16px; }
@media (max-width: 640px) { .fgrid { grid-template-columns: 1fr 1fr; } .fgrid > :first-child { grid-column: span 2; } }
.fbrand { display: flex; flex-direction: column; gap: 8px; }
.fbrand p { max-width: 320px; font-size: 12px; }
.social { display: flex; gap: 8px; padding-top: 4px; }
.social a { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; background: var(--color-primary); color: var(--on-primary); transition: background-color .15s; }
.social a:hover { background: var(--primary-dark); }
.fcol { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--color-muted-foreground); }
.fcol h4 { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--primary-text); }
.fbottom { padding-top: 12px; border-top: 1px solid var(--color-border); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 11px; color: var(--color-muted-foreground); }
.fbottom span:last-child { display: flex; gap: 12px; }
`;

function buildPreviewHTML(appName) {
    const name = escapeHtml(appName);
    const logo = (cls) => `<a href="#home" class="logo${cls}"><img src="images/logo.png" alt="${name}"></a>`;

    return `<!DOCTYPE html>
<html lang="${ToolUI.i18n.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name}</title>
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="images/favicon-16x16.png">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="css/theme-variables.css">
<style>${PREVIEW_EXPORT_CSS}</style>
</head>
<body>
<div class="wrap">

  <header class="site card" id="siteHeader">
    ${logo('')}
    <nav class="nav">
      <a href="#home" class="active" aria-current="page">${ToolUI.t('pv.nav.home')}</a><a href="#features">${ToolUI.t('pv.nav.features')}</a><a href="#reviews">${ToolUI.t('pv.nav.reviews')}</a><a href="#contact">${ToolUI.t('pv.nav.contact')}</a>
    </nav>
    <a href="#contact" class="btn btn-primary">${ToolUI.t('pv.login')}</a>
  </header>

  <section id="home" class="hero card">
    <span class="badge">System Design 2026</span>
    <h1>${ToolUI.t('pv.hero.title')}</h1>
    <p class="muted">${ToolUI.t('pv.hero.desc')}</p>
    <div class="row">
      <a href="#contact" class="btn btn-primary">${ToolUI.t('pv.hero.cta1')}</a>
      <a href="#features" class="btn btn-outline">${ToolUI.t('pv.hero.cta2')}</a>
    </div>
  </section>

  <section id="features" class="grid2">
    <div class="card feature">
      <div class="icon-box bg-primary"><i class="fa-solid fa-cubes"></i></div>
      <h3>UI Components</h3>
      <p class="small muted">${ToolUI.t('pv.feat1')}</p>
    </div>
    <div class="card feature">
      <div class="icon-box bg-secondary"><i class="fa-solid fa-code"></i></div>
      <h3>Clean CSS Outputs</h3>
      <p class="small muted">${ToolUI.t('pv.feat2')}</p>
    </div>
  </section>

  <section id="reviews">
    <div class="stats">
      <div class="stat"><b>12K+</b><span class="tiny muted">${ToolUI.t('pv.stat.users')}</span></div>
      <div class="stat"><b>99.9%</b><span class="tiny muted">Uptime</span></div>
      <div class="stat"><b>4.9/5</b><span class="tiny muted">${ToolUI.t('pv.stat.rating')}</span></div>
    </div>
    <div class="card testimonial">
      <div class="avatar">NA</div>
      <div>
        <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
        <p>${ToolUI.t('pv.quote')}</p>
        <p class="tiny muted">${ToolUI.t('pv.author')} ${name}</p>
      </div>
    </div>
  </section>

  <div class="cta">
    <div>
      <h2>${ToolUI.t('pv.cta.title')}</h2>
      <p>${ToolUI.t('pv.cta.desc')}</p>
    </div>
    <a href="#contact" class="btn btn-light">${ToolUI.t('pv.cta.btn')}</a>
  </div>

  <section id="contact" class="card contact">
    <div>
      <h2>${ToolUI.t('pv.contact.title')}</h2>
      <p class="small muted">${ToolUI.t('pv.contact.desc')}</p>
    </div>
    <form onsubmit="return false">
      <div class="cols">
        <label>${ToolUI.t('pv.f.name')}<input type="text" placeholder="${ToolUI.t('pv.f.name_ph')}"></label>
        <label>Email<input type="email" placeholder="${ToolUI.t('pv.f.email_ph')}"></label>
      </div>
      <label>${ToolUI.t('pv.f.subject')}
        <select><option>${ToolUI.t('pv.opt1')}</option><option>${ToolUI.t('pv.opt2')}</option><option>${ToolUI.t('pv.opt3')}</option></select>
      </label>
      <label>${ToolUI.t('pv.f.message')}<textarea rows="3" placeholder="${ToolUI.t('pv.f.message_ph')}"></textarea></label>
      <label class="check"><input type="checkbox" checked> ${ToolUI.t('pv.f.consent')}</label>
      <div><button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> ${ToolUI.t('pv.f.send')}</button></div>
    </form>
  </section>

  <footer class="site">
    <div class="fgrid">
      <div class="fbrand">
        ${logo(' lg')}
        <p class="muted">${ToolUI.t('pv.foot.desc')}</p>
        <div class="social">
          <a href="#" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" title="Twitter"><i class="fa-brands fa-twitter"></i></a>
          <a href="#" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div class="fcol">
        <h4>${ToolUI.t('pv.foot.products')}</h4>
        <a href="#features">${ToolUI.t('pv.nav.features')}</a><a href="#">${ToolUI.t('pv.foot.pricing')}</a><a href="#">${ToolUI.t('pv.foot.integrations')}</a>
      </div>
      <div class="fcol">
        <h4>${ToolUI.t('pv.foot.company')}</h4>
        <a href="#">${ToolUI.t('pv.foot.about')}</a><a href="#">Blog</a><a href="#contact">${ToolUI.t('pv.nav.contact')}</a>
      </div>
    </div>
    <div class="fbottom">
      <span>© 2026 ${name}. All rights reserved.</span>
      <span><a href="#">${ToolUI.t('pv.foot.terms')}</a><a href="#">${ToolUI.t('pv.foot.privacy')}</a></span>
    </div>
  </footer>

</div>
<script>
  const links = Array.from(document.querySelectorAll('.nav a'));
  const header = document.getElementById('siteHeader');
  function updateActive() {
    const probe = window.scrollY + header.offsetHeight + 40;
    let current = links[0];
    links.forEach(a => {
      const el = document.querySelector(a.hash);
      if (el && el.getBoundingClientRect().top + window.scrollY <= probe) current = a;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links[links.length - 1];
    links.forEach(a => {
      a.classList.toggle('active', a === current);
      if (a === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
<\/script>
</body>
</html>
`;
}
