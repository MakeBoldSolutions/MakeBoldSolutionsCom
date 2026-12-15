import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import QRCode from 'qrcode';

const __dirname = dirname(fileURLToPath(import.meta.url));
const content = JSON.parse(readFileSync(join(__dirname, 'content.json'), 'utf-8'));
const courses = ['claude-for-cpas.json', 'edit-this-website.json']
  .map(file => JSON.parse(readFileSync(join(__dirname, file), 'utf-8')));
const docsDir = join(__dirname, 'docs');

// Ensure docs directory exists
mkdirSync(docsDir, { recursive: true });

// Copy logo assets
const assetsDir = join(__dirname, 'attached_assets');
copyFileSync(
  join(assetsDir, 'Logo_1782261672176.svg'),
  join(docsDir, 'logo-nav.svg')
);
copyFileSync(
  join(assetsDir, 'LogoDesign-FileExport-Guide-RGB-DIGITALFILES_Vertical_Logo_Ful_1771122562725.png'),
  join(docsDir, 'logo-nav.png')
);
copyFileSync(
  join(assetsDir, 'LogoDesign-FileExport-Guide-RGB-DIGITALFILES_Vertical_Logo_B&W_1771122562725.png'),
  join(docsDir, 'logo-footer.png')
);

// Copy the intro video used as the looping hero on the home page
if (content.home.hero.video) {
  copyFileSync(join(assetsDir, 'Home Intro Video.mp4'), join(docsDir, content.home.hero.video.src));
}

// Copy the brand intro video used as the looping hero on the fractional-cfo page
copyFileSync(
  join(assetsDir, 'animation', 'Make Bold Intro.mp4'),
  join(docsDir, content.servicePages.find(p => p.slug === 'fractional-cfo').video.src)
);

// Copy the project-engagements intro video used as the looping hero on the
// projects page, once it has been exported and dropped into attached_assets.
const projectsVideoSrc = join(assetsDir, 'Projects Animation.mp4');
if (existsSync(projectsVideoSrc)) {
  copyFileSync(projectsVideoSrc, join(docsDir, content.servicePages.find(p => p.slug === 'projects').video.src));
}

// Copy favicon
const staticDir = join(__dirname, 'static');
copyFileSync(join(staticDir, 'favicon.png'), join(docsDir, 'favicon.png'));
copyFileSync(join(staticDir, 'favicon.svg'), join(docsDir, 'favicon.svg'));

// Copy crawler rules and security contact
copyFileSync(join(staticDir, 'robots.txt'), join(docsDir, 'robots.txt'));
copyFileSync(join(staticDir, 'sitemap.xml'), join(docsDir, 'sitemap.xml'));
// Copy Azure Static Web Apps config (routing, redirects, MIME types, security headers)
copyFileSync(join(staticDir, 'staticwebapp.config.json'), join(docsDir, 'staticwebapp.config.json'));
// Copy GitHub Pages config: CNAME sets the custom domain, .nojekyll serves files as-is
copyFileSync(join(staticDir, 'CNAME'), join(docsDir, 'CNAME'));
copyFileSync(join(staticDir, '.nojekyll'), join(docsDir, '.nojekyll'));
const wellKnownDir = join(docsDir, '.well-known');
mkdirSync(wellKnownDir, { recursive: true });
copyFileSync(join(staticDir, '.well-known', 'security.txt'), join(wellKnownDir, 'security.txt'));

// Copy Claude for CPAs course data files
const courseFilesSrc = join(staticDir, 'claude-for-cpas-files');
const courseFilesDist = join(docsDir, 'claude-for-cpas-files');
mkdirSync(courseFilesDist, { recursive: true });
for (const file of readdirSync(courseFilesSrc)) {
  copyFileSync(join(courseFilesSrc, file), join(courseFilesDist, file));
}

// Copy digital business card contact assets
const contactsSrcDir = join(assetsDir, 'contacts');
const contactsDistDir = join(docsDir, 'contacts');
mkdirSync(contactsDistDir, { recursive: true });
for (const file of ['mark-hazleton.jpg', 'lesley-hazleton.jpg', 'mark-hazleton.vcf', 'lesley-hazleton.vcf']) {
  copyFileSync(join(contactsSrcDir, file), join(contactsDistDir, file));
}

// ─── SVG Icons ───────────────────────────────────────────────────────────────
const icons = {
  'bar-chart': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>',
  'briefcase': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  'hand-heart': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/></svg>',
  'phone': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  'users': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  'trending-up': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  'check-circle': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  'award': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  'mail': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  'map-pin': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'arrow-left': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
  'arrow-right': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  'chevron-down': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  'linkedin': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
  'menu': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  'book': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  'zap': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  'x': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  'external-link': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
};

function icon(name, size = 24) {
  const svg = icons[name] || '';
  if (size !== 24) {
    return svg.replace(/width="24"/g, `width="${size}"`).replace(/height="24"/g, `height="${size}"`);
  }
  return svg;
}

// ─── CSS ─────────────────────────────────────────────────────────────────────
const css = `
/* Reset & Base */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
body {
  font-family: 'Inter Tight', sans-serif;
  background: #F8F6F2;
  color: #1E1E1E;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
}
img { max-width: 100%; height: auto; display: block; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
h1, h2, h3, h4, h5, h6 {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

/* Colors */
:root {
  --primary: #982407;
  --primary-light: rgba(152, 36, 7, 0.1);
  --primary-border: rgba(152, 36, 7, 0.2);
  --secondary: #C6620C;
  --bg: #F8F6F2;
  --fg: #1E1E1E;
  --muted: #EDEAE5;
  --muted-fg: #666666;
  --border: #DDD9D4;
  --dark: #1E1E1E;
  --white: #ffffff;
}

/* Container */
.container {
  max-width: 80rem;
  margin: 0 auto;
  padding: 0 1rem;
}
@media (min-width: 640px) { .container { padding: 0 1.5rem; } }
@media (min-width: 1024px) { .container { padding: 0 2rem; } }

/* Buttons */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  background: var(--primary);
  color: var(--bg);
  padding: 0.625rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: all 0.2s;
  min-height: 44px;
}
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 8px rgba(0,0,0,0.15); }

.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  background: transparent;
  color: var(--fg);
  padding: 0.625rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.2s;
  min-height: 44px;
}
.btn-outline:hover { background: var(--primary); color: var(--bg); border-color: var(--primary); }

.btn-outline-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  background: transparent;
  color: var(--white);
  padding: 0.625rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid rgba(255,255,255,0.2);
  cursor: pointer;
  transition: all 0.2s;
  min-height: 44px;
}
.btn-outline-white:hover { background: var(--white); color: var(--dark); }

.btn-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  background: var(--white);
  color: var(--dark);
  padding: 0.625rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
  min-height: 44px;
}
.btn-white:hover { opacity: 0.9; }

.btn-large { padding: 1rem 2.5rem; font-size: 1rem; }

/* Navigation */
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(248, 246, 242, 0.95);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(217, 212, 207, 0.4);
}
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 5rem;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.nav-logo img { height: 2.5rem; width: auto; }
.nav-logo-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--fg);
  letter-spacing: -0.01em;
}
.nav-logo-text b { font-weight: 900; }
.nav-links { display: none; align-items: center; gap: 2rem; }
.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(31, 31, 31, 0.8);
  transition: color 0.2s;
  padding: 0.5rem 0;
}
.nav-link:hover { color: var(--primary); }
.nav-link.active { color: var(--primary); font-weight: 700; }

/* Desktop dropdown */
.nav-item { position: relative; }
.nav-item .nav-link { display: inline-flex; align-items: center; gap: 0.3rem; }
.nav-caret { display: inline-flex; transition: transform 0.2s; }
.nav-item:hover .nav-caret, .nav-item:focus-within .nav-caret { transform: rotate(180deg); }
.nav-dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  min-width: 17rem;
  background: var(--white);
  border: 1px solid var(--border);
  border-top: 3px solid var(--primary);
  box-shadow: 0 12px 32px rgba(0,0,0,0.12);
  padding: 0.5rem 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s, visibility 0.15s;
  z-index: 60;
}
.nav-item:hover .nav-dropdown, .nav-item:focus-within .nav-dropdown {
  opacity: 1;
  visibility: visible;
}
.nav-dropdown-link {
  display: block;
  padding: 0.75rem 1.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(31, 31, 31, 0.8);
  white-space: nowrap;
  transition: color 0.15s, background 0.15s;
}
.nav-dropdown-link:hover { color: var(--primary); background: rgba(151,27,12,0.05); }

/* Desktop nav CTA button */
.nav-cta {
  padding: 0.625rem 1.5rem;
  background: var(--primary);
  color: var(--white);
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  transition: opacity 0.2s;
}
.nav-cta:hover { opacity: 0.9; }

/* Mobile menu toggle button */
.mobile-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: none;
  border: 1px solid var(--border);
  cursor: pointer;
  color: var(--fg);
  flex-shrink: 0;
}
.mobile-menu-toggle:hover { border-color: var(--primary); color: var(--primary); }

/* Full-width mobile nav panel — sits below the nav bar */
.mobile-nav-panel {
  display: none;
  background: var(--dark);
  border-top: 3px solid var(--primary);
  box-shadow: 0 8px 32px rgba(0,0,0,0.2);
}
.nav-open .mobile-nav-panel { display: block; }
.mobile-nav-panel .container { padding-top: 0; padding-bottom: 0; }
.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.125rem;
  font-weight: 600;
  padding: 1.1rem 0;
  color: rgba(255,255,255,0.85);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  min-height: 56px;
  transition: color 0.15s;
}
.mobile-nav-link:last-child { border-bottom: none; }
.mobile-nav-link:hover { color: var(--primary); }
.mobile-nav-link.active { color: var(--primary); }
.mobile-nav-sublink {
  display: block;
  font-size: 0.9375rem;
  font-weight: 500;
  padding: 0.75rem 0 0.75rem 1.5rem;
  color: rgba(255,255,255,0.65);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  letter-spacing: 0.04em;
  transition: color 0.15s;
}
.mobile-nav-sublink:hover { color: var(--primary); }
.mobile-nav-cta {
  display: block;
  margin: 1.25rem 0;
  padding: 0.875rem 1.5rem;
  background: var(--primary);
  color: var(--white);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  min-height: 48px;
  line-height: 1.2;
}
.mobile-nav-cta:hover { opacity: 0.9; }

@media (min-width: 768px) {
  .nav-links { display: flex; }
  .mobile-menu-toggle { display: none; }
  .mobile-nav-panel { display: none !important; }
}

/* Grid Pattern Background */
.bg-grid {
  background-size: 40px 40px;
  background-image: linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px);
}

/* Sections — mobile-first padding */
.section { padding: 2.5rem 0; }
.section-sm { padding: 1.25rem 0; }
@media (min-width: 768px) {
  .section { padding: 4rem 0; }
  .section-sm { padding: 2rem 0; }
}
@media (min-width: 1024px) { .section { padding: 5rem 0; } }
.section-dark { background: var(--dark); color: var(--white); }
.section-white { background: var(--white); }
.section-muted { background: var(--muted); }
.section-primary { background: var(--primary); color: var(--white); }

/* Page header (dark banner at top of inner pages) */
.page-header { padding: 2.5rem 0; }
@media (min-width: 768px) { .page-header { padding: 3.5rem 0; } }
@media (min-width: 1024px) { .page-header { padding: 5rem 0; } }

/* Hero section */
.hero-section { padding: 2.5rem 0; }
@media (min-width: 768px) { .hero-section { padding: 4rem 0; } }
@media (min-width: 1024px) { .hero-section { padding: 5rem 0; } }

/* Responsive grid gap for two-col layouts that stack on mobile */
.gap-stack { gap: 2rem; }
@media (min-width: 1024px) { .gap-stack { gap: 4rem; } }

/* Text */
.text-primary { color: var(--primary); }
.text-muted { color: var(--muted-fg); }
.text-white-70 { color: rgba(255,255,255,0.7); }
.text-white-80 { color: rgba(255,255,255,0.8); }
.text-center { text-align: center; }
.text-sm { font-size: 0.875rem; }
.text-xs { font-size: 0.75rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.text-3xl { font-size: 1.875rem; }
.text-4xl { font-size: 2.25rem; }
.text-5xl { font-size: 3rem; }
.font-heading { font-family: 'Be Vietnam Pro', sans-serif; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }
.uppercase { text-transform: uppercase; }
.tracking-widest { letter-spacing: 0.1em; }
.tracking-wider { letter-spacing: 0.05em; }
.leading-tight { line-height: 1.2; }
.leading-relaxed { line-height: 1.75; }
.max-w-2xl { max-width: 42rem; }
.max-w-3xl { max-width: 48rem; }
.max-w-4xl { max-width: 56rem; }
.max-w-5xl { max-width: 64rem; }
.max-w-md { max-width: 28rem; }
.max-w-xs { max-width: 20rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-8 { margin-bottom: 2rem; }
.mb-10 { margin-bottom: 2.5rem; }
.mb-12 { margin-bottom: 3rem; }
.mb-16 { margin-bottom: 4rem; }
.mt-4 { margin-top: 1rem; }
.mt-8 { margin-top: 2rem; }
.mt-10 { margin-top: 2.5rem; }
.mt-12 { margin-top: 3rem; }
.mt-20 { margin-top: 5rem; }

/* Grid & Flex */
.grid { display: grid; gap: 2rem; }
.grid-2 { grid-template-columns: 1fr; }
.grid-3 { grid-template-columns: 1fr; }
.grid-4 { grid-template-columns: 1fr; }
.grid-12 { grid-template-columns: 1fr; }
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.items-start { align-items: start; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
.gap-8 { gap: 2rem; }
.gap-10 { gap: 2.5rem; }
.gap-12 { gap: 3rem; }
.gap-16 { gap: 4rem; }
.flex-shrink-0 { flex-shrink: 0; }
.flex-grow { flex-grow: 1; }
.flex-wrap { flex-wrap: wrap; }

@media (min-width: 640px) {
  .sm-flex-row { flex-direction: row; }
}
@media (min-width: 768px) {
  .grid-2 { grid-template-columns: repeat(2, 1fr); }
  .grid-3 { grid-template-columns: repeat(3, 1fr); }
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
  .grid-12 { grid-template-columns: repeat(12, 1fr); }
  .md-flex-row { flex-direction: row; }
  .md-col-span-8 { grid-column: span 8; }
  .md-col-span-4 { grid-column: span 4; }
}
@media (min-width: 1024px) {
  .grid-2-lg { grid-template-columns: repeat(2, 1fr); }
  .grid-4 { grid-template-columns: repeat(4, 1fr); }
  .lg-text-5xl { font-size: 3rem; }
  .lg-text-6xl { font-size: 3.75rem; }
  .lg-block { display: block; }
  .lg-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); }
}

/* Cards */
.card {
  background: var(--white);
  border: 1px solid var(--border);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  padding: 2rem;
  transition: box-shadow 0.3s, transform 0.3s;
}
.card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
.card-lift:hover { transform: translateY(-4px); }

/* Service Card */
.service-card {
  background: var(--white);
  border: 1px solid var(--border);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  padding: 2rem;
  transition: box-shadow 0.3s, transform 0.3s;
  display: flex;
  flex-direction: column;
}
.service-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.12); transform: translateY(-4px); }
.service-card .icon-box {
  width: 3.5rem;
  height: 3.5rem;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: var(--primary);
}
.service-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; }
.service-card p { color: var(--muted-fg); margin-bottom: 1.5rem; flex-grow: 1; }
.service-card .features { margin-bottom: 1.5rem; }
.service-card .feature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0;
  font-size: 0.875rem;
  color: var(--fg);
}
.service-card .feature::before {
  content: '';
  width: 6px;
  height: 6px;
  background: var(--primary);
  border-radius: 50%;
  flex-shrink: 0;
}
.service-card .card-link {
  color: var(--primary);
  font-weight: 700;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: auto;
}

/* Icon boxes */
.icon-box {
  width: 2.5rem;
  height: 2.5rem;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
}
.icon-box-lg {
  width: 3rem;
  height: 3rem;
  background: rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-box-lg svg { color: var(--primary); }

/* Why us reason */
.reason { display: flex; gap: 1.5rem; }
.reason + .reason { margin-top: 2rem; }
.reason h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; }
.reason p { color: rgba(255,255,255,0.7); }

/* Step numbers */
.step-number {
  width: 3rem;
  height: 3rem;
  background: var(--primary);
  color: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.125rem;
  flex-shrink: 0;
}

/* Case study card */
.case-study {
  background: var(--white);
  border: 1px solid var(--border);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: box-shadow 0.3s;
}
.case-study:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
.case-study::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--primary);
}
@media (min-width: 1024px) { .case-study { padding: 2.5rem; } }
.badge {
  display: inline-block;
  background: var(--primary-light);
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.badge-muted {
  display: inline-block;
  color: var(--muted-fg);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.outcome-box {
  background: rgba(30,30,30,0.05);
  padding: 1.5rem;
  border-left: 4px solid var(--dark);
}
.metrics-panel {
  background: rgba(229, 225, 221, 0.3);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
}
.metric { text-align: center; }
.metric .value {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--primary);
  font-family: 'Playfair Display', Georgia, serif;
  margin-bottom: 0.25rem;
}
.metric .label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted-fg);
}

/* About */
.leader-avatar {
  width: 9rem;
  height: 9rem;
  border-radius: 50%;
  object-fit: cover;
  object-position: top center;
  border: 4px solid var(--bg);
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  flex-shrink: 0;
}
.avatar {
  width: 8rem;
  height: 8rem;
  background: var(--dark);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2.25rem;
  font-weight: 700;
  flex-shrink: 0;
}
.award-badge {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--primary-light);
  border: 1px solid var(--primary-border);
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
}
.award-badge svg { color: var(--primary); flex-shrink: 0; }
.accomplishment {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.25rem 0;
  font-size: 0.875rem;
  color: var(--muted-fg);
}
.accomplishment::before {
  content: '';
  width: 6px;
  height: 6px;
  background: var(--primary);
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 0.5rem;
}

/* CFO of the Year */
.award-info {
  background: var(--primary-light);
  border: 1px solid var(--primary-border);
  padding: 2rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}
.award-info svg { flex-shrink: 0; color: var(--primary); margin-top: 0.25rem; }
.prose p { margin-bottom: 1rem; color: var(--muted-fg); font-size: 1.125rem; line-height: 1.75; }
.prose h3 { margin-bottom: 0.75rem; font-size: 1.25rem; }
.quote-box {
  background: rgba(229, 225, 221, 0.5);
  padding: 1.5rem;
}
.quote-box + .quote-box { margin-top: 1.5rem; }

/* Contact */
.contact-split { display: grid; grid-template-columns: 1fr; min-height: auto; }
@media (min-width: 1024px) { .contact-split { grid-template-columns: 1fr 1fr; } }
.contact-left {
  background: var(--dark);
  color: var(--white);
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
@media (min-width: 1024px) { .contact-left { padding: 6rem; } }
.contact-right {
  background: var(--white);
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
@media (min-width: 1024px) { .contact-right { padding: 6rem; } }
.contact-info { display: flex; align-items: flex-start; gap: 1rem; }
.contact-info + .contact-info { margin-top: 2rem; }
.contact-info svg { color: var(--primary); flex-shrink: 0; margin-top: 0.25rem; }
.contact-info h3 { font-weight: 700; font-size: 1.125rem; margin-bottom: 0.25rem; }
.contact-info p { color: rgba(255,255,255,0.7); }

/* Forms */
.form-group { margin-bottom: 1.5rem; }
.form-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
@media (min-width: 768px) { .form-grid { grid-template-columns: 1fr 1fr; } }
.form-label { display: block; font-size: 0.875rem; font-weight: 500; margin-bottom: 0.5rem; }
.form-input, .form-select, .form-textarea {
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid #ccc;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  background: var(--white);
  color: var(--fg);
  min-height: 44px;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
  outline: none;
  border-color: var(--primary);
}
.form-textarea { min-height: 120px; resize: vertical; }
.form-submit {
  width: 100%;
  min-height: 48px;
}

/* Spark Section */
.spark-section {
  background: #0D0D0D;
  color: var(--white);
  position: relative;
  overflow: hidden;
}
.spark-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(152,36,7,0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(152,36,7,0.07) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
}
.spark-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.9rem;
  margin-bottom: 1.5rem;
  background: rgba(152,36,7,0.15);
  border: 1px solid rgba(152,36,7,0.4);
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--primary);
}
.spark-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 2rem;
  transition: border-color 0.2s, background 0.2s;
}
.spark-card:hover {
  background: rgba(152,36,7,0.08);
  border-color: rgba(152,36,7,0.3);
}
.spark-card svg { color: var(--primary); margin-bottom: 1rem; }
.spark-card h3 { color: var(--white); margin-bottom: 0.75rem; font-size: 1.1rem; }
.spark-card p { color: rgba(255,255,255,0.55); font-size: 0.9rem; line-height: 1.7; }
.spark-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 2rem;
  background: var(--primary);
  color: var(--white);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: opacity 0.2s, transform 0.2s;
  min-height: 44px;
}
.spark-cta:hover { opacity: 0.9; transform: translateY(-1px); }

/* Footer */
.footer {
  background: var(--dark);
  color: rgba(245, 241, 237, 0.7);
  padding-top: 4rem;
  padding-bottom: 2rem;
  border-top: 4px solid var(--primary);
}
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}
@media (min-width: 768px) { .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr; } }
.footer h4 {
  color: var(--white);
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}
.footer-link {
  display: block;
  font-size: 0.875rem;
  padding: 0.375rem 0;
  color: rgba(245, 241, 237, 0.7);
  transition: color 0.2s;
}
.footer-link:hover { color: var(--primary); }
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  font-size: 0.75rem;
  color: rgba(245, 241, 237, 0.5);
}
@media (min-width: 768px) { .footer-bottom { flex-direction: row; justify-content: space-between; } }
.footer-bottom a { color: rgba(245, 241, 237, 0.5); transition: color 0.2s; }
.footer-bottom a:hover { color: var(--white); }
.social-icon {
  display: inline-flex;
  padding: 0.5rem;
  background: rgba(255,255,255,0.05);
  color: rgba(245, 241, 237, 0.7);
  transition: background 0.2s;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
}
.social-icon:hover { background: var(--primary); }

/* Skew accent */
.header-accent {
  position: relative;
  overflow: hidden;
}
.header-accent::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: 33%;
  background: rgba(151, 27, 12, 0.1);
  transform: skewX(-12deg) translateX(5rem);
}

/* Hero image container */
.hero-image-wrap {
  position: relative;
  display: block;
  margin-top: 2rem;
}
@media (min-width: 1024px) { .hero-image-wrap { margin-top: 0; } }
.hero-image-wrap::before {
  content: '';
  position: absolute;
  inset: -1rem;
  border: 2px solid rgba(151, 27, 12, 0.3);
  z-index: 0;
}
.hero-image-wrap img {
  position: relative;
  z-index: 1;
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
  filter: grayscale(20%) contrast(125%);
}
.hero-image-wrap video {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
}

/* Quote overlay */
.quote-overlay {
  position: relative;
  background: var(--primary);
  padding: 1.25rem 1.5rem;
  margin-top: 1rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  display: block;
}
@media (min-width: 1024px) {
  .quote-overlay {
    position: absolute;
    bottom: -2rem;
    left: -2rem;
    margin-top: 0;
    padding: 2rem;
    max-width: 20rem;
  }
}
.quote-overlay p {
  color: var(--white);
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 700;
  font-size: 1.5rem;
  font-style: italic;
  line-height: 1.3;
}

/* Proof bar */
.proof-bar {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  text-align: center;
}
@media (min-width: 768px) { .proof-bar { grid-template-columns: repeat(4, 1fr); } }

/* 404 */
.not-found {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 1rem;
}

/* Responsive text */
@media (min-width: 1024px) {
  .lg-text-5xl { font-size: 3rem; }
  .lg-text-6xl { font-size: 3.75rem; }
}

/* Print */
@media print {
  .nav, .footer, .mobile-nav-panel { display: none; }
  body { background: white; }
}

/* Digital business card */
.card-page { min-height: 100vh; display: flex; flex-direction: column; }
.card-brand { background: var(--primary); padding: 2rem 1.5rem 4rem; display: flex; justify-content: center; }
.card-brand-logo { height: 2.25rem; width: auto; filter: brightness(0) invert(1); }
.card-content {
  flex: 1; margin: -2.5rem auto 0; padding: 0 1.5rem 2.5rem;
  display: flex; flex-direction: column; align-items: center;
  max-width: 28rem; width: 100%;
}
.card-avatar {
  width: 9rem; height: 9rem; border-radius: 50%; object-fit: cover;
  border: 4px solid var(--bg); box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}
.card-name { margin-top: 1.25rem; font-size: 1.75rem; color: var(--primary); text-align: center; }
.card-role { color: var(--muted-fg); font-weight: 600; text-align: center; margin-top: 0.25rem; }
.card-org { color: var(--muted-fg); font-size: 0.875rem; text-align: center; opacity: 0.8; }
.card-tagline { margin-top: 1rem; text-align: center; line-height: 1.6; color: var(--fg); opacity: 0.85; }
.card-hint { margin-top: 0.5rem; text-align: center; font-size: 0.8125rem; color: var(--muted-fg); font-style: italic; }
.card-actions { margin-top: 2rem; width: 100%; display: flex; flex-direction: column; gap: 0.75rem; }
.card-cta-primary {
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  width: 100%; min-height: 3.25rem; background: var(--primary); color: var(--bg);
  font-weight: 700; font-size: 1.0625rem; border: none; border-radius: 0.75rem;
  box-shadow: 0 8px 20px rgba(152,36,7,0.3); transition: transform .15s, box-shadow .15s; cursor: pointer;
}
.card-cta-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(152,36,7,0.35); }
.card-cta-secondary, .card-cta-tertiary {
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  width: 100%; min-height: 2.875rem; font-weight: 600; font-size: 0.9375rem;
  border-radius: 0.75rem; border: 1px solid var(--border); background: var(--white);
  color: var(--fg); cursor: pointer; transition: border-color .15s, color .15s;
}
.card-cta-secondary:hover, .card-cta-tertiary:hover { border-color: var(--primary); color: var(--primary); }
.card-qr-box {
  margin-top: 2rem; background: var(--white); border: 1px solid var(--border); border-radius: 1rem;
  padding: 1.25rem; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
}
.card-qr-box svg { width: 160px; height: 160px; }
.card-qr-caption { font-size: 0.75rem; color: var(--muted-fg); text-transform: uppercase; letter-spacing: 0.05em; }
.card-info {
  margin-top: 2rem; display: flex; flex-direction: column; align-items: center; gap: 0.375rem;
  font-size: 0.9375rem; color: var(--muted-fg); text-align: center;
}
.card-info a:hover { color: var(--primary); }
.card-spark-link {
  margin-top: 1.5rem; display: inline-flex; align-items: center; gap: 0.375rem;
  font-size: 0.8125rem; font-weight: 600; color: var(--secondary);
}
.card-spark-link:hover { color: var(--primary); }
.card-footer { text-align: center; font-size: 0.75rem; color: var(--muted-fg); opacity: 0.7; padding: 1.5rem 0; }

/* Service page video hero */
.deck { max-width: 64rem; margin: 0 auto 4rem; padding: 0 1rem; }
.intro-video-frame { position: relative; overflow: hidden; border-radius: 1.25rem; box-shadow: 0 24px 60px rgba(30,30,30,0.18); background: #1E1E1E; aspect-ratio: 16 / 9; }
.intro-video-frame video { display: block; width: 100%; height: 100%; object-fit: cover; }
.intro-video-caption { text-align: center; margin-top: 0.875rem; font-size: 0.8125rem; color: var(--muted-fg); font-style: italic; }
`;

// Write CSS once as a shared external file so browsers cache it across page
// navigations instead of re-downloading it inlined in every HTML page.
writeFileSync(join(docsDir, 'styles.css'), css.trim() + '\n', 'utf-8');

// ─── Shared HTML Builders ────────────────────────────────────────────────────

function htmlHead(title, description, slug = '', options = {}) {
  const metaDesc = description || content.site.description;
  const previewImageUrl = `${content.site.url}/logo-nav.png`;
  const canonicalUrl = slug
    ? `${content.site.url}/${slug}`
    : content.site.url;
  const pageTitle = `${title} | ${content.site.title}`;
  const schemaJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Make Bold Solutions",
    "description": "Fractional CFO and strategic financial leadership for small businesses, sole proprietors, and nonprofits in Wichita, Kansas.",
    "url": content.site.url,
    "email": content.site.email,
    "sameAs": [content.site.linkedinCompany],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Wichita",
      "addressRegion": "KS",
      "addressCountry": "US"
    },
    "areaServed": [
      { "@type": "City", "name": "Wichita" },
      { "@type": "State", "name": "Kansas" }
    ],
    "founder": [
      {
        "@type": "Person",
        "name": "Lesley Hazleton, CPA",
        "jobTitle": "Owner",
        "award": "2023 Wichita Business Journal CFO of the Year",
        "sameAs": ["https://www.linkedin.com/in/lesleyhazleton/"]
      },
      {
        "@type": "Person",
        "name": "Mark Hazleton",
        "jobTitle": "Owner",
        "sameAs": ["https://www.linkedin.com/in/markhazleton/"]
      }
    ],
    "knowsAbout": ["Fractional CFO", "Financial Leadership", "Tax Planning", "Corporate Controller", "Nonprofit Finance"]
  });
  const robotsMeta = options.robots
    ? `  <meta name="robots" content="${escapeAttr(options.robots)}">\n`
    : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5">
  <meta name="description" content="${escapeAttr(metaDesc)}">
${robotsMeta}  <link rel="canonical" href="${escapeAttr(canonicalUrl)}">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Make Bold Solutions">
  <meta property="og:title" content="${escapeAttr(pageTitle)}">
  <meta property="og:description" content="${escapeAttr(metaDesc)}">
  <meta property="og:url" content="${escapeAttr(canonicalUrl)}">
  <meta property="og:image" content="${escapeAttr(previewImageUrl)}">
  <meta property="og:image:alt" content="Make Bold Solutions logo">
  <meta property="og:locale" content="en_US">

  <!-- Twitter/X -->
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeAttr(pageTitle)}">
  <meta name="twitter:description" content="${escapeAttr(metaDesc)}">
  <meta name="twitter:image" content="${escapeAttr(previewImageUrl)}">

  <!-- Schema.org LocalBusiness -->
  <script type="application/ld+json">${schemaJson}</script>

  <link rel="icon" type="image/png" href="favicon.png">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="apple-touch-icon" href="favicon.png">
  <meta name="theme-color" content="#982407">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>`;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function navigation(activePage) {
  const isLinkActive = link => {
    if (link.href.split('#')[0] === activePage) return true;
    return (link.children || []).some(child => child.href.split('#')[0] === activePage);
  };

  const navLinks = content.nav.links.filter(link => !link.primary).map(link => {
    const activeClass = isLinkActive(link) ? ' active' : '';
    if (!link.children) {
      return `<a href="${link.href}" class="nav-link${activeClass}">${escapeHtml(link.label)}</a>`;
    }
    const dropdownLinks = link.children.map(child =>
      `<a href="${child.href}" class="nav-dropdown-link">${escapeHtml(child.label)}</a>`
    ).join('\n                ');
    return `<div class="nav-item">
              <a href="${link.href}" class="nav-link${activeClass}">${escapeHtml(link.label)} <span class="nav-caret">${icon('chevron-down', 14)}</span></a>
              <div class="nav-dropdown">
                ${dropdownLinks}
              </div>
            </div>`;
  }).join('\n            ');

  const mobileLinks = content.nav.links.filter(link => !link.primary).map(link => {
    const activeClass = isLinkActive(link) ? ' active' : '';
    const parent = `<a href="${link.href}" class="mobile-nav-link${activeClass}">${escapeHtml(link.label)} ${icon('arrow-right', 16)}</a>`;
    if (!link.children) return parent;
    const subLinks = link.children.map(child =>
      `<a href="${child.href}" class="mobile-nav-sublink">${escapeHtml(child.label)}</a>`
    ).join('\n              ');
    return `${parent}\n              ${subLinks}`;
  }).join('\n              ');

  return `
  <nav class="nav" id="site-nav">
    <div class="container">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <img src="logo-nav.svg" alt="Make Bold Solutions" loading="eager" style="height:3.5rem;width:auto">
        </a>
        <div class="nav-links">
            ${navLinks}
            <a href="contact.html" class="nav-cta">Get in Touch</a>
        </div>
        <button class="mobile-menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav-panel" onclick="
          var nav = document.getElementById('site-nav');
          var open = nav.classList.toggle('nav-open');
          this.setAttribute('aria-expanded', open);
          this.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
          this.innerHTML = open ? '${icon('x').replace(/"/g, '&quot;')}' : '${icon('menu').replace(/"/g, '&quot;')}';
        ">${icon('menu')}</button>
      </div>
    </div>
    <div class="mobile-nav-panel" id="mobile-nav-panel" aria-hidden="true">
      <div class="container">
        ${mobileLinks}
        <a href="contact.html" class="mobile-nav-cta">Get in Touch &rarr;</a>
      </div>
    </div>
  </nav>`;
}

function footer() {
  const year = new Date().getFullYear();
  const serviceLinks = content.footer.services.map(s =>
    `<a href="${s.href}" class="footer-link">${escapeHtml(s.label)}</a>`
  ).join('\n            ');
  const companyLinks = content.footer.company.map(c =>
    `<a href="${c.href}" class="footer-link">${escapeHtml(c.label)}</a>`
  ).join('\n            ');

  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="nav-logo" style="margin-bottom:1rem">
            <img src="logo-nav.svg" alt="Make Bold Solutions" style="height:3rem;width:auto;filter:brightness(0) invert(1)" loading="lazy">
          </div>
          <p style="font-size:0.875rem;max-width:20rem;line-height:1.6">${escapeHtml(content.footer.tagline)}</p>
        </div>
        <div>
          <h4>Services</h4>
            ${serviceLinks}
        </div>
        <div>
          <h4>Company</h4>
            ${companyLinks}
        </div>
        <div>
          <h4>Connect</h4>
          <div style="display:flex;gap:1rem;margin-bottom:1.5rem">
            <a href="${content.site.linkedin}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="LinkedIn">${icon('linkedin', 20)}</a>
            <a href="${content.site.linkedinCompany}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="Make Bold Solutions on LinkedIn">${icon('briefcase', 20)}</a>
          </div>
          <p class="text-xs" style="color:rgba(245,241,237,0.5);margin-bottom:1.5rem">${escapeHtml(content.site.location)}</p>
          <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:1.25rem">
            <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.12em;color:var(--primary);margin-bottom:0.5rem">Our Technical Division</p>
            <a href="${escapeAttr(content.footer.spark.href)}" target="_blank" rel="noopener noreferrer" class="footer-link" style="color:rgba(245,241,237,0.9);font-weight:600;display:inline-flex;align-items:center;gap:0.375rem">${icon('zap', 14)}&nbsp;${escapeHtml(content.footer.spark.label)}</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${year} ${escapeHtml(content.site.copyright)}. All rights reserved.</p>
        <p>Wichita, Kansas &mdash; Serving businesses across the region</p>
      </div>
    </div>
  </footer>`;
}

function closePage() {
  return `\n</body>\n</html>`;
}

// ─── Page Builders ───────────────────────────────────────────────────────────

function buildHome() {
  const h = content.home;
  const serviceCards = h.services.cards.map(card => `
          <div class="service-card">
            <div class="icon-box" style="width:3.5rem;height:3.5rem;margin-bottom:1.5rem">${icon(card.icon, 40)}</div>
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.description)}</p>
            <div class="features">
              ${card.features.map(f => `<div class="feature">${escapeHtml(f)}</div>`).join('\n              ')}
            </div>
            <a href="${card.href}" class="card-link">Explore Service &rarr;</a>
          </div>`).join('');

  const reasons = h.whyUs.reasons.map(r => `
              <div class="reason">
                <div class="flex-shrink-0">
                  <div class="icon-box-lg">${icon(r.icon)}</div>
                </div>
                <div>
                  <h3>${escapeHtml(r.title)}</h3>
                  <p>${escapeHtml(r.description)}</p>
                </div>
              </div>`).join('');

  const entryOffers = h.entryOffers.offers.map(o => `
            <div class="card">
              <div class="icon-box" style="margin-bottom:1rem">${icon(o.icon, 20)}</div>
              <h3 style="font-weight:700;margin-bottom:0.5rem">${escapeHtml(o.title)}</h3>
              <p class="text-sm text-muted">${escapeHtml(o.description)}</p>
            </div>`).join('');

  const proofItems = h.proofBar.map(p => `
            <div>
              <div class="text-3xl font-heading font-bold${p.highlight ? ' text-primary' : ''}">${escapeHtml(p.value)}</div>
              <div class="text-xs font-bold uppercase tracking-widest text-muted">${escapeHtml(p.label)}</div>
            </div>`).join('');

  return htmlHead(
    'Fractional CFO Wichita, Kansas',
    'Make Bold Solutions provides fractional CFO services and strategic financial leadership to small businesses, sole proprietors, and nonprofits in Wichita, Kansas. Award-winning CPA, big-firm expertise.',
    ''
  ) + navigation('index.html') + `

  <!-- Hero -->
  <section class="section-dark hero-section">
    <div class="container" style="position:relative;z-index:1">
      <div class="grid grid-2-lg gap-stack" style="align-items:center">
        <div>
          <div style="display:inline-block;padding:0.25rem 0.75rem;margin-bottom:1.5rem;border:1px solid rgba(151,27,12,0.5);background:rgba(151,27,12,0.1);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em">${escapeHtml(h.hero.badge)}</div>
          <h1 class="text-4xl lg-text-6xl font-heading font-bold leading-tight mb-6">
            ${escapeHtml(h.hero.headingLine1)}<br><span class="text-primary">${escapeHtml(h.hero.headingLine2)}</span>
          </h1>
          <p class="text-lg text-white-80 mb-6" style="max-width:36rem;line-height:1.75">${escapeHtml(h.hero.description)}</p>
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:2rem;font-size:0.875rem;color:rgba(255,255,255,0.7)">
            ${icon('briefcase', 16)}
            <span>${escapeHtml(h.hero.credentialText)}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:1rem">
            <a href="${h.hero.ctaPrimary.href}" class="btn-primary btn-large">${escapeHtml(h.hero.ctaPrimary.label)}</a>
            <a href="${h.hero.ctaSecondary.href}" class="btn-outline-white btn-large">${escapeHtml(h.hero.ctaSecondary.label)}</a>
          </div>
        </div>
        <div class="hero-image-wrap">
${h.hero.video ? `          <video autoplay muted loop playsinline aria-label="${escapeAttr(h.hero.video.label)}">
            <source src="${escapeAttr(h.hero.video.src)}" type="video/mp4">
          </video>` : `          <img src="${h.hero.image.src}" alt="${escapeAttr(h.hero.image.alt)}" loading="lazy">`}
        </div>
      </div>
    </div>
  </section>

  <!-- Proof Bar -->
  <section class="section-white section-sm" style="border-bottom:1px solid rgba(217,212,207,0.4);padding:2rem 0">
    <div class="container">
      <div class="proof-bar">
        ${proofItems}
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="section-white section bg-grid">
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-16">
        <h2 class="text-3xl font-heading font-bold mb-4">${escapeHtml(h.services.heading)}</h2>
        <p class="text-muted">${escapeHtml(h.services.description)}</p>
      </div>
      <div class="grid grid-2" style="gap:2rem">${serviceCards}
      </div>
    </div>
  </section>

  <!-- Why Choose Us -->
  <section class="section-dark section" style="position:relative">
    <div class="container">
      <div class="grid grid-2-lg gap-stack" style="align-items:center">
        <div>
          <h2 class="text-3xl font-heading font-bold mb-6">Why <span class="text-primary">Choose Us</span></h2>
          ${reasons}
        </div>
        <div style="position:relative">
          <img src="${h.whyUs.image.src}" alt="${escapeAttr(h.whyUs.image.alt)}" loading="lazy" style="box-shadow:0 25px 50px -12px rgba(0,0,0,0.25);filter:grayscale(30%);border:4px solid rgba(255,255,255,0.05)">
          <div class="quote-overlay">
            <p>${escapeHtml(h.whyUs.quote)}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Entry Offers -->
  <section class="section-muted section">
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-16">
        <h2 class="text-3xl font-heading font-bold mb-4">${escapeHtml(h.entryOffers.heading)}</h2>
        <p class="text-muted">${escapeHtml(h.entryOffers.description)}</p>
      </div>
      <div class="grid grid-4" style="gap:1.5rem">${entryOffers}
      </div>
    </div>
  </section>

  <!-- Make Bold Spark -->
  <section class="spark-section section">
    <div class="container" style="position:relative;z-index:1">
      <div class="grid grid-2-lg gap-stack" style="align-items:center;margin-bottom:2rem">
        <div>
          <div class="spark-eyebrow">${icon('zap', 14)}&nbsp;${escapeHtml(h.spark.eyebrow)}</div>
          <h2 class="text-3xl font-heading font-bold mb-6" style="color:var(--white);line-height:1.2">${escapeHtml(h.spark.heading)}</h2>
          <p style="color:rgba(255,255,255,0.6);font-size:1.05rem;line-height:1.75;margin-bottom:2.5rem;max-width:36rem">${escapeHtml(h.spark.description)}</p>
          <a href="${escapeAttr(h.spark.cta.href)}" target="_blank" rel="noopener noreferrer" class="spark-cta">
            ${escapeHtml(h.spark.cta.label)}&nbsp;${icon('external-link', 16)}
          </a>
        </div>
        <div class="grid" style="grid-template-columns:1fr;gap:1rem">
          ${h.spark.capabilities.map(cap => `
          <div class="spark-card">
            ${icon(cap.icon, 28)}
            <h3>${escapeHtml(cap.title)}</h3>
            <p>${escapeHtml(cap.description)}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-primary section">
    <div class="container text-center">
      <h2 class="text-3xl font-heading font-bold mb-6">${escapeHtml(h.cta.heading)}</h2>
      <p class="text-white-80 max-w-2xl mx-auto mb-10 text-lg">${escapeHtml(h.cta.description)}</p>
      <div class="flex flex-col sm-flex-row gap-4 justify-center">
        <a href="${h.cta.ctaPrimary.href}" class="btn-white btn-large">${escapeHtml(h.cta.ctaPrimary.label)}</a>
        <a href="${h.cta.ctaSecondary.href}" class="btn-outline-white btn-large">${escapeHtml(h.cta.ctaSecondary.label)}</a>
      </div>
    </div>
  </section>` + footer() + closePage();
}

function buildServicesCfo() {
  const s = content.servicesCfo;

  const offerings = s.offerings.map((o, i) => {
    const features = o.features.map(f => `
                <li style="display:flex;align-items:center;gap:1rem;padding:0.75rem 0">
                  ${icon('check-circle')}
                  <span style="font-weight:500;font-size:1.125rem">${escapeHtml(f)}</span>
                </li>`).join('');
    const cta = o.cta
      ? `<a href="${o.cta.href}" class="card-link" style="display:inline-block;margin-top:1rem">${escapeHtml(o.cta.label)} &rarr;</a>`
      : '';
    return `
  <section id="${o.id}" class="${i % 2 === 0 ? 'section-white' : 'section-muted'} section" style="scroll-margin-top:6rem">
    <div class="container">
      <div class="grid grid-2-lg gap-stack" style="align-items:center">
        <div>
          <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${escapeHtml(o.kicker)}</span>
          <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
            <div class="icon-box" style="width:3rem;height:3rem;flex-shrink:0">${icon(o.icon, 24)}</div>
            <h2 class="text-3xl font-heading font-bold">${escapeHtml(o.title)}</h2>
          </div>
          ${o.paragraphs.map(p => `<p class="text-muted text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
          ${cta}
        </div>
        <div class="section-white" style="padding:2.5rem;box-shadow:0 10px 25px rgba(0,0,0,0.1);border-top:4px solid var(--primary)">
          <h3 style="font-weight:700;text-transform:uppercase;letter-spacing:0.05em;font-size:0.875rem;margin-bottom:1rem">What's Included</h3>
          <ul style="list-style:none">${features}
          </ul>
        </div>
      </div>
    </div>
  </section>`;
  }).join('\n');

  const capabilities = s.main.capabilities.map(cap => `
                <li style="display:flex;align-items:center;gap:1rem;padding:0.75rem 0">
                  ${icon('check-circle')}
                  <span style="font-weight:500;font-size:1.125rem">${escapeHtml(cap)}</span>
                </li>`).join('');

  const entryOffers = s.entryOffers.offers.map(o => `
            <div class="card">
              <div class="icon-box" style="margin-bottom:1rem">${icon(o.icon, 20)}</div>
              <h3 style="font-weight:700;margin-bottom:0.5rem">${escapeHtml(o.title)}</h3>
              <p class="text-sm text-muted" style="margin-bottom:0.75rem">${escapeHtml(o.description)}</p>
              <span class="text-xs font-bold uppercase tracking-wider text-primary">${escapeHtml(o.tag)}</span>
            </div>`).join('');

  const segments = s.whoWeServe.segments.map(seg => `
            <div class="card">
              <h3 class="text-xl font-heading font-bold mb-4">${escapeHtml(seg.title)}</h3>
              <p class="text-muted">${escapeHtml(seg.description)}</p>
            </div>`).join('');

  return htmlHead(
    'Fractional CFO Services | Wichita & Kansas',
    'Fractional CFO services in Wichita, Kansas — cash flow management, budgeting, tax planning, controller services, and strategic financial leadership for small and midsize businesses.',
    'services-cfo.html'
  ) + navigation('services-cfo.html') + `

  <!-- Header -->
  <div class="section-dark header-accent page-header">
    <div class="container" style="position:relative;z-index:1">
      <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${escapeHtml(s.header.label)}</span>
      <h1 class="text-4xl lg-text-6xl font-heading font-bold mb-6">${escapeHtml(s.header.heading)}</h1>
      <p class="text-xl text-white-80 max-w-2xl">${escapeHtml(s.header.description)}</p>
    </div>
  </div>

  <!-- Service Offerings -->
${offerings}

  <!-- Main Content -->
  <div class="container section">
    <div class="grid grid-2-lg gap-stack">
      <div>
        <h2 class="text-3xl font-heading font-bold mb-6">${escapeHtml(s.main.heading)}</h2>
        ${s.main.paragraphs.map(p => `<p class="text-muted text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
      </div>
      <div class="section-white" style="padding:2.5rem;box-shadow:0 10px 25px rgba(0,0,0,0.1);border-top:4px solid var(--primary)">
        <h3 style="font-weight:700;text-transform:uppercase;letter-spacing:0.05em;font-size:0.875rem;margin-bottom:2rem">${escapeHtml('What We Can Help With')}</h3>
        <ul style="list-style:none">${capabilities}
        </ul>
      </div>
    </div>
  </div>

  <!-- Entry Offers -->
  <section class="section-muted section">
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-heading font-bold mb-4">${escapeHtml(s.entryOffers.heading)}</h2>
        <p class="text-muted">${escapeHtml(s.entryOffers.description)}</p>
      </div>
      <div class="grid grid-4" style="gap:1.5rem">${entryOffers}
      </div>
    </div>
  </section>

  <!-- Who We Serve -->
  <section class="section-muted section">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-12 text-center">${escapeHtml(s.whoWeServe.heading)}</h2>
      <div class="grid grid-3 max-w-5xl mx-auto" style="gap:2rem">${segments}
      </div>
    </div>
  </section>


  <section class="section-primary section">
    <div class="container text-center">
      <h2 class="text-3xl font-heading font-bold mb-6">Ready to Get Started?</h2>
      <p class="text-white-80 max-w-2xl mx-auto mb-10 text-lg">Whether you're a growing business, a sole proprietor, or a nonprofit — the first step is a conversation. No obligation, no pressure.</p>
      <div class="flex flex-col sm-flex-row gap-4 justify-center">
        <a href="contact.html" class="btn-white btn-large">Get in Touch</a>
        <a href="about.html" class="btn-outline-white btn-large">About Our Firm</a>
      </div>
    </div>
  </section>` + footer() + closePage();
}

function buildServicePage(page) {
  const pageFile = `${page.slug}.html`;

  const includedItems = page.included.items.map(item => `
            <div class="card">
              <div style="display:flex;align-items:flex-start;gap:1rem">
                <div style="flex-shrink:0;margin-top:0.25rem">${icon('check-circle', 20)}</div>
                <div>
                  <h3 style="font-weight:700;margin-bottom:0.5rem">${escapeHtml(item.title)}</h3>
                  <p class="text-sm text-muted">${escapeHtml(item.description)}</p>
                </div>
              </div>
            </div>`).join('');

  const triggers = page.whenYouNeedIt.triggers.map(t => `
            <div class="card">
              <div class="icon-box" style="margin-bottom:1rem">${icon(t.icon, 20)}</div>
              <h3 style="font-weight:700;margin-bottom:0.5rem">${escapeHtml(t.title)}</h3>
              <p class="text-sm text-muted">${escapeHtml(t.description)}</p>
            </div>`).join('');

  const steps = page.engagement.steps.map((step, i) => `
            <div class="text-center">
              <div style="width:3.5rem;height:3.5rem;margin:0 auto 1.5rem;display:flex;align-items:center;justify-content:center;background:var(--primary);color:var(--white);font-family:'Be Vietnam Pro',sans-serif;font-size:1.5rem;font-weight:700">${i + 1}</div>
              <h3 class="text-xl font-heading font-bold mb-4">${escapeHtml(step.title)}</h3>
              <p class="text-muted">${escapeHtml(step.description)}</p>
            </div>`).join('');

  return htmlHead(
    page.seoTitle,
    page.seoDescription,
    pageFile
  ) + navigation(pageFile) + `

  <!-- Header -->
  <div class="section-dark header-accent page-header">
    <div class="container" style="position:relative;z-index:1">
      <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${escapeHtml(page.kicker)}</span>
      <h1 class="text-4xl lg-text-6xl font-heading font-bold mb-6">${escapeHtml(page.heading)}</h1>
      <p class="text-xl text-white-80 max-w-2xl">${escapeHtml(page.subtitle)}</p>
    </div>
  </div>
${page.video ? `
  <div class="deck" style="padding-top:2.5rem">
    <div class="intro-video-frame">
      <video autoplay muted loop playsinline aria-label="${escapeAttr(page.video.label)}">
        <source src="${escapeAttr(page.video.src)}" type="video/mp4">
      </video>
    </div>
    <p class="intro-video-caption">${escapeHtml(page.video.label)}</p>
  </div>` : ''}

  <!-- Intro -->
  <div class="container section">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-heading font-bold mb-6">${escapeHtml(page.intro.heading)}</h2>
      ${page.intro.paragraphs.map(p => `<p class="text-muted text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
    </div>
  </div>

  <!-- When You Need It -->
  <section class="section-muted section">
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-heading font-bold mb-4">${escapeHtml(page.whenYouNeedIt.heading)}</h2>
        <p class="text-muted">${escapeHtml(page.whenYouNeedIt.description)}</p>
      </div>
      <div class="grid grid-4" style="gap:1.5rem">${triggers}
      </div>
    </div>
  </section>

  <!-- What's Included -->
  <section class="section-white section">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-12 text-center">${escapeHtml(page.included.heading)}</h2>
      <div class="grid grid-2 max-w-5xl mx-auto" style="gap:1.5rem">${includedItems}
      </div>
    </div>
  </section>

  <!-- How It Works -->
  <section class="section-muted section">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-12 text-center">${escapeHtml(page.engagement.heading)}</h2>
      <div class="grid grid-3 max-w-5xl mx-auto" style="gap:3rem">${steps}
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-primary section">
    <div class="container text-center">
      <h2 class="text-3xl font-heading font-bold mb-6">${escapeHtml(page.cta.heading)}</h2>
      <p class="text-white-80 max-w-2xl mx-auto mb-10 text-lg">${escapeHtml(page.cta.description)}</p>
      <div class="flex flex-col sm-flex-row gap-4 justify-center">
        <a href="contact.html" class="btn-white btn-large">Get in Touch</a>
        <a href="services-cfo.html" class="btn-outline-white btn-large">Explore All Services</a>
      </div>
    </div>
  </section>` + footer() + closePage();
}

// ─── Private courses ─────────────────────────────────────────────────────────
// Unlisted: not in nav, footer, or sitemap, and every page is noindex, nofollow.
// Returns the pages for one course. All content comes from the course's JSON file.
// (The body is not indented: its template strings are written to docs/ verbatim.)

function coursePages(course) {
const courseName = course.header.heading;

const coursePageFile = () => `${course.slug}.html`;
const lessonFile = (lesson) => `${course.slug}-${lesson.slug}.html`;

// Shared-password screen for every course page. This keeps out casual
// visitors only: the content is still in the page source. To change the
// password, put the SHA-256 hex of the new one in the course's JSON file
// (accessPasswordSha256), e.g.
//   node -e "console.log(require('crypto').createHash('sha256').update('NEW').digest('hex'))"
function courseGate() {
  return `
  <style>
    #course-gate { display:none }
    html.course-locked body > *:not(#course-gate) { display:none !important }
    html.course-locked #course-gate { display:flex; min-height:100vh; align-items:center; justify-content:center; padding:2rem; background:var(--bg) }
  </style>
  <div id="course-gate">
    <form id="course-gate-form" class="section-white" style="max-width:26rem;width:100%;padding:2.5rem;box-shadow:0 10px 25px rgba(0,0,0,0.1);border-top:4px solid var(--primary);text-align:center">
      <img src="${escapeAttr(content.site.logoNav)}" alt="Make Bold Solutions" style="height:3rem;margin:0 auto 1.5rem">
      <h1 class="text-2xl font-heading font-bold mb-2">${escapeHtml(courseName)}</h1>
      <p class="text-sm text-muted mb-6">This course is private. Enter the password you were given.</p>
      <label for="course-gate-pw" class="text-sm font-bold" style="display:block;text-align:left;margin-bottom:0.4rem">Password</label>
      <input id="course-gate-pw" type="password" autocomplete="current-password" style="width:100%;padding:0.75rem 1rem;border:1px solid var(--border);font-size:1rem;margin-bottom:1rem">
      <button type="submit" class="btn-primary" style="width:100%">Open the Course</button>
      <p id="course-gate-err" class="text-sm" style="color:var(--primary);margin-top:0.75rem" hidden>That password isn't right. Try again.</p>
      <p class="text-xs text-muted" style="margin-top:1.5rem">Need access? <a href="mailto:${escapeAttr(content.site.email)}?subject=${encodeURIComponent(courseName + ' access')}" class="card-link">Email us</a>.</p>
    </form>
  </div>
  <script>
  (function () {
    var KEY = '${course.storagePrefix}-access', HASH = '${course.accessPasswordSha256}';
    try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}
    document.documentElement.classList.add('course-locked');
    var form = document.getElementById('course-gate-form');
    var pw = document.getElementById('course-gate-pw');
    pw.focus();
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw.value)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        if (hex === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          document.documentElement.classList.remove('course-locked');
        } else {
          document.getElementById('course-gate-err').hidden = false;
          pw.select();
        }
      });
    });
  })();
  </script>`;
}

function courseHeader(kicker, heading, subtitle, meta = '') {
  return `
  <div class="section-dark header-accent page-header">
    <div class="container" style="position:relative;z-index:1">
      <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${kicker}</span>
      <h1 class="text-4xl lg-text-6xl font-heading font-bold mb-6">${escapeHtml(heading)}</h1>
      <p class="text-xl text-white-80 max-w-2xl">${escapeHtml(subtitle)}</p>${meta}
    </div>
  </div>`;
}

const courseCss = `
  <style>
    .cc-step { margin-top:3rem }
    .cc-box { padding:2rem; box-shadow:0 10px 25px rgba(0,0,0,0.08); border-top:4px solid var(--primary); background:var(--white) }
    .cc-check { display:flex; gap:0.75rem; align-items:flex-start; padding:0.6rem 0; cursor:pointer }
    .cc-check input { margin-top:0.3rem; width:1.1rem; height:1.1rem; accent-color:var(--primary) }
    .cc-result { margin-top:1rem; padding:1rem 1.25rem; border-left:4px solid var(--primary); background:var(--muted) }
    .cc-q { margin-bottom:1.5rem; border:0 }
    .cc-q label { display:flex; gap:0.6rem; align-items:flex-start; padding:0.3rem 0; cursor:pointer }
    .cc-q.correct { border-left:4px solid #2f7d32; padding-left:1rem }
    .cc-q.wrong { border-left:4px solid var(--primary); padding-left:1rem }
    .cc-badge { display:inline-block; font-size:0.7rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; padding:0.15rem 0.5rem; background:var(--primary-light); color:var(--primary) }
    .cc-cert { display:none; margin-top:2rem; border:6px double var(--primary); padding:3rem 2.5rem; text-align:center; background:var(--white) }
    .cc-cert.show { display:block }
    .cc-input { width:100%; max-width:24rem; padding:0.75rem 1rem; border:1px solid var(--border); font-size:1rem }
    .cc-done { color:#2f7d32; font-weight:700 }
    .cc-bar { height:0.6rem; background:var(--muted); margin:0.75rem 0 1.25rem; overflow:hidden }
    .cc-bar > span { display:block; height:100%; width:0; background:var(--primary); transition:width .3s }
    .cc-tick { flex-shrink:0; margin-left:auto; align-self:center; font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:#2f7d32 }
    .cc-num.is-done { background:#2f7d32 !important }
    .cc-visual { margin:2rem 0 2.5rem; padding:1.75rem; background:var(--white); border:1px solid var(--border); border-top:4px solid var(--primary); print-color-adjust:exact; -webkit-print-color-adjust:exact }
    .cc-visual figcaption { margin-bottom:1.5rem }
    .cc-visual ul { list-style:disc; margin:0.5rem 0 0 1.1rem }
    .cc-hidden { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }
    .cc-flow { list-style:none; margin:0; padding:0 }
    .cc-flow li { display:grid; grid-template-columns:minmax(0,1fr) 4.5rem minmax(0,1fr) }
    .cc-flow-node, .cc-flow-exit { padding:0.9rem 1.1rem; border-radius:0.5rem; line-height:1.45; display:flex; flex-direction:column; justify-content:center; align-items:flex-start }
    .cc-flow-node { grid-column:1; border:2px solid var(--fg); background:var(--white) }
    .cc-flow-node p, .cc-flow-exit p { font-size:0.875rem; margin-top:0.25rem }
    .cc-flow-start { background:var(--fg); color:#fff }
    .cc-flow-question { border-style:dashed; background:var(--bg) }
    .cc-flow-exit { grid-column:3; border-left:6px solid; background:var(--muted) }
    .cc-tag { display:inline-block; font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; padding:0.1rem 0.5rem; margin-bottom:0.35rem; border-radius:0.2rem; background:var(--fg); color:#fff }
    .cc-go { border-color:#2f7d32; background:#e9f3ea } .cc-go .cc-tag { background:#2f7d32; color:#fff }
    .cc-care { border-color:#e0a800; background:#fdf5da } .cc-care .cc-tag { background:#f2c230; color:#1e1e1e }
    .cc-stop { border-color:var(--primary); background:#f9e9e5 } .cc-stop .cc-tag { background:var(--primary); color:#fff }
    .cc-flow-node.cc-go, .cc-flow-node.cc-care { border-width:2px }
    .cc-flow-across, .cc-flow-down { position:relative; display:flex; align-items:center; justify-content:center }
    .cc-flow-across { grid-column:2 }
    .cc-flow-down { grid-column:1; min-height:3.25rem }
    .cc-flow-across::before { content:""; position:absolute; left:0; right:8px; top:50%; border-top:2px solid var(--fg) }
    .cc-flow-across::after { content:""; position:absolute; right:0; top:calc(50% - 5px); border:6px solid transparent; border-left-color:var(--fg); border-right:0 }
    .cc-flow-down::before { content:""; position:absolute; top:0; bottom:8px; left:50%; border-left:2px solid var(--fg) }
    .cc-flow-down::after { content:""; position:absolute; bottom:0; left:calc(50% - 5px); border:6px solid transparent; border-top-color:var(--fg); border-bottom:0 }
    .cc-flow-answer { position:relative; z-index:1; white-space:nowrap; font-size:0.8rem; font-weight:700; background:var(--white); padding:0 0.4rem; border:1px solid var(--fg); border-radius:1rem; line-height:1.5 }
    .cc-visual-note { font-size:0.875rem; color:var(--muted-fg); margin-top:1.5rem }
    .cc-flow li { break-inside:avoid }
    .cc-cols { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:1rem }
    .cc-cols.is-path { gap:2rem }
    .cc-col { position:relative; padding:1rem 1.1rem; border:1px solid var(--border); border-top:6px solid var(--fg); background:var(--bg); font-size:0.9rem; line-height:1.5 }
    .cc-col > strong { display:block; font-size:1rem; line-height:1.35 }
    .cc-col p { margin-top:0.35rem }
    .cc-col ol { margin:0.6rem 0 0 1.1rem } .cc-col li { margin-bottom:0.45rem }
    .cc-col.cc-go { border-color:#2f7d32 } .cc-col.cc-care { border-color:#e0a800 } .cc-col.cc-stop { border-color:var(--primary) }
    .cc-cols.is-path > .cc-col:not(:last-child)::after { content:""; position:absolute; right:-1.55rem; top:calc(50% - 8px); border:8px solid transparent; border-left:12px solid var(--fg); border-right:0 }
    .cc-table { width:100%; border-collapse:collapse; font-size:0.9rem; line-height:1.5 }
    .cc-table th, .cc-table td { text-align:left; vertical-align:top; padding:0.7rem 0.8rem; border-bottom:1px solid var(--border) }
    .cc-table thead th { background:var(--fg); color:#fff; font-size:0.8rem }
    .cc-table tbody th { font-weight:700 }
    .cc-table tbody tr:nth-child(even) { background:var(--bg) }
    .cc-marked { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:1.5rem; align-items:start }
    .cc-doc { padding:1.1rem 1.25rem; background:var(--bg); border:1px solid var(--border); font-size:0.95rem; line-height:1.9; white-space:pre-wrap }
    .cc-doc.is-code { font-family:ui-monospace,Consolas,monospace; font-size:0.875rem }
    .cc-doc mark { color:inherit; padding:0.1rem 0.2rem; border-bottom:2px solid var(--fg); background:#e9e6df }
    .cc-doc mark.cc-go { background:#e0efe1; border-color:#2f7d32 } .cc-doc mark.cc-care { background:#fbedbd; border-color:#e0a800 } .cc-doc mark.cc-stop { background:#f6dcd5; border-color:var(--primary) }
    .cc-n { display:inline-block; min-width:1.35rem; height:1.35rem; border-radius:1rem; background:var(--fg); color:#fff; font:700 0.75rem/1.35rem 'Inter Tight', sans-serif; text-align:center; white-space:nowrap }
    .cc-doc .cc-n { margin-left:0.25rem }
    .cc-notes { list-style:none; margin:0; padding:0; font-size:0.9rem; line-height:1.5 }
    .cc-notes li { display:grid; grid-template-columns:1.35rem minmax(0,1fr); gap:0.7rem; margin-bottom:0.9rem }
    .cc-notes p { margin-top:0.1rem }
    .cc-diff { font-family:ui-monospace,Consolas,monospace; font-size:0.875rem; line-height:1.6; border:1px solid var(--border) }
    .cc-diff div { display:grid; grid-template-columns:6rem minmax(0,1fr); gap:0.75rem; padding:0.5rem 0.8rem }
    .cc-diff .is-out { background:#f9e9e5 } .cc-diff .is-in { background:#e9f3ea }
    .cc-diff b { font-family:'Inter Tight', sans-serif }
    .cc-legend { display:flex; flex-wrap:wrap; gap:0.4rem 1.25rem; margin-bottom:1rem; font-size:0.875rem }
    .cc-legend i { display:inline-block; width:0.8rem; height:0.8rem; border-radius:2px; margin-right:0.4rem; vertical-align:-0.05rem }
    .cc-fill-main { background:var(--primary) } .cc-fill-base { background:#6f8190 }
    .cc-bars { display:grid; gap:0.9rem }
    .cc-bars-row { display:grid; grid-template-columns:12rem minmax(0,1fr); gap:1rem; align-items:center; font-size:0.9rem; line-height:1.35 }
    .cc-bars-row small { display:block; color:var(--muted-fg); font-size:0.8rem }
    .cc-bars-plot { display:grid; gap:2px; border-left:1px solid #a39e96; padding-right:5.5rem }
    .cc-bars-bar { position:relative; height:1.1rem; border-radius:0 4px 4px 0; min-width:2px }
    .cc-bars-bar span { position:absolute; left:calc(100% + 0.4rem); top:50%; transform:translateY(-50%); font-size:0.8rem; font-weight:600; white-space:nowrap; font-variant-numeric:tabular-nums }
    .cc-bars-plot.is-split { position:relative; border:0; padding:0; margin:0 5.5rem; height:1.1rem }
    .cc-bars-plot.is-split::before { content:""; position:absolute; left:var(--zero); top:-0.45rem; bottom:-0.45rem; border-left:1px solid #a39e96 }
    .cc-bars-plot.is-split .cc-bars-bar { position:absolute; top:0 }
    .cc-bars-bar.is-neg { border-radius:4px 0 0 4px } .cc-bars-bar.is-neg span { left:auto; right:calc(100% + 0.4rem) }
    article, .cc-box { overflow-wrap:anywhere }
    @media (max-width: 640px) {
      .container.section { padding-left:1.25rem; padding-right:1.25rem }
      article .btn-primary, article .btn-outline, .cc-box .btn-primary, .cc-box .btn-outline { white-space:normal; text-align:center }
    }
    @media screen and (max-width: 640px) {
      .cc-visual { padding:1.25rem 1rem }
      .cc-flow li { grid-template-columns:3rem minmax(0,1fr) }
      .cc-flow-node { grid-column:1 / -1 }
      .cc-flow-across { grid-column:2; justify-self:start; min-height:2.25rem; padding-left:1rem }
      .cc-flow-across::before { left:1.9rem; right:auto; top:0; bottom:8px; border-top:0; border-left:2px solid var(--fg) }
      .cc-flow-across::after { left:calc(1.9rem - 5px); right:auto; top:auto; bottom:0; border:6px solid transparent; border-top-color:var(--fg); border-bottom:0 }
      .cc-flow-exit { grid-column:2 }
      .cc-flow-down { grid-column:1; grid-row:2 / span 3; min-height:2.5rem; align-items:flex-end; padding-bottom:1rem }
      .cc-flow-exit { margin-bottom:1.25rem }
    }
    .cc-map-end { display:flex; align-items:center; gap:0.85rem; padding:0.85rem 1.1rem; background:var(--fg); color:#fff; line-height:1.4 }
    .cc-map-end:hover { color:#fff; text-decoration:underline }
    .cc-map-end > b { flex-shrink:0; font-family:'Be Vietnam Pro',sans-serif }
    .cc-map-down { width:0; height:0; margin:0.7rem auto; border:8px solid transparent; border-top:12px solid var(--fg); border-bottom:0 }
    .cc-map .cc-col { border-top-color:var(--primary) }
    .cc-map .cc-col ol { list-style:none; margin:0.9rem 0 0 }
    .cc-map .cc-col li { margin:0 }
    .cc-stop-link { position:relative; display:flex; gap:0.75rem; align-items:flex-start; padding:0.45rem 0; color:inherit; line-height:1.35 }
    .cc-stop-link:hover .cc-stop-name { text-decoration:underline }
    .cc-stop-link small { display:block; color:var(--muted-fg); font-size:0.8rem }
    .cc-stop-n { position:relative; z-index:1; flex-shrink:0; width:1.75rem; height:1.75rem; border:2px solid var(--fg); border-radius:50%; background:var(--white); display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:700 }
    .cc-col li:not(:last-child) .cc-stop-link::before { content:""; position:absolute; left:calc(0.875rem - 1px); top:1rem; bottom:-1rem; border-left:2px solid var(--fg) }
    .is-hands .cc-stop-n { border-radius:0.2rem; background:var(--primary); border-color:var(--primary); color:#fff }
    .is-done .cc-stop-n { background:#2f7d32; border-color:#2f7d32; color:#fff }
    .cc-stop-next { display:inline-block; margin-top:0.2rem; padding:0.05rem 0.45rem; border-radius:0.2rem; background:#f2c230; color:#1e1e1e; font-size:0.75rem; font-weight:700 }
    .cc-key { display:flex; flex-wrap:wrap; gap:0.4rem 1.25rem; margin-top:1.25rem; font-size:0.85rem }
    .cc-key span { display:inline-flex; align-items:center; gap:0.45rem }
    .cc-key i { width:0.95rem; height:0.95rem; border:2px solid var(--fg); border-radius:50% }
    .cc-key i.is-hands { border-color:var(--primary); background:var(--primary); border-radius:0.15rem } .cc-key i.is-done { border-color:#2f7d32; background:#2f7d32 }
    .cc-sheet { columns:2; column-gap:1rem; font-size:0.9rem; line-height:1.45 }
    .cc-sheet-block { break-inside:avoid; margin-bottom:1rem; padding:0.9rem 1.1rem; background:var(--white); border:1px solid var(--border); border-top:4px solid var(--fg) }
    .cc-sheet-block h2 { font-size:1.05rem; font-weight:700; margin-bottom:0.4rem }
    .cc-sheet-block ol, .cc-sheet-block ul { margin-left:1.15rem } .cc-sheet-block ul { list-style:disc }
    .cc-sheet-block li { margin-bottom:0.2rem }
    .cc-sheet-block p + dl { margin-top:0.4rem }
    .cc-sheet-block dt { font-weight:700 } .cc-sheet-block dd { margin:0 0 0.3rem }
    .cc-sheet-block pre { white-space:pre-wrap; margin-top:0.4rem; padding:0.6rem 0.75rem; background:var(--bg); border-left:3px solid var(--primary); font-family:ui-monospace,Consolas,monospace; font-size:0.78rem; line-height:1.45 }
    .cc-sheet-block.cc-care { border-top-color:#e0a800 } .cc-sheet-block.cc-stop { border-top-color:var(--primary) }
    @media screen and (max-width: 760px) {
      .cc-sheet { columns:1 }
      [data-lesson] { flex-wrap:wrap; min-width:0 }
      [data-lesson] > :nth-child(2) { flex:1 1 calc(100% - 5rem); min-width:0 }
      [data-lesson] .cc-tick { flex-basis:100%; margin-left:0; padding-left:4rem }
      .cc-cols, .cc-cols.is-path { grid-auto-flow:row; grid-auto-columns:auto }
      .cc-cols.is-path > .cc-col:not(:last-child)::after { right:auto; left:calc(50% - 8px); top:auto; bottom:-1.6rem; border:8px solid transparent; border-top:12px solid var(--fg); border-bottom:0 }
      .cc-marked { grid-template-columns:minmax(0,1fr) }
      .cc-table, .cc-table tbody, .cc-table tr, .cc-table th, .cc-table td { display:block }
      .cc-table thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }
      .cc-table tr { padding:0.8rem 0.9rem; border:1px solid var(--border); margin-bottom:0.75rem }
      .cc-table tbody th, .cc-table td { border:0; padding:0.2rem 0 }
      .cc-table tbody th { font-size:1rem }
      .cc-table td::before { content:attr(data-label); display:block; font-size:0.75rem; font-weight:700; color:var(--muted-fg) }
      .cc-bars-row { grid-template-columns:minmax(0,1fr); gap:0.35rem }
      .cc-diff div { grid-template-columns:minmax(0,1fr); gap:0 }
    }
    @media print {
      .cc-visual { zoom:0.8; break-inside:avoid; margin:0; padding:1rem 1.5rem }
      .cc-flow-down { min-height:2.25rem }
      .cc-flow-node, .cc-flow-exit { padding:0.6rem 1rem }
      body.print-cert > *:not(.cc-print-root) { display:none !important }
      body.print-cert .cc-print-root > *:not(.cc-cert) { display:none !important }
      body.print-cert .cc-cert { display:block !important; border-width:8px; margin:0; page-break-inside:avoid }
      body.print-handout .nav, body.print-handout .footer, body.print-handout .no-print { display:none !important }
    }
  </style>`;

const quizKey = (lesson) => `${course.storagePrefix}-quiz-${lesson.slug}`;
const doneKey = (lesson) => `${course.storagePrefix}-done-${lesson.slug}`;
const NAME_KEY = `${course.storagePrefix}-name`;
// Progress map for client scripts: one entry per lesson, in order.
const progressData = () => JSON.stringify(course.lessons.map(l => ({ done: doneKey(l), quiz: l.type === 'handsOn' ? quizKey(l) : null, href: lessonFile(l) })));
const progressFn = `
    function lessonDone(l) { try { return localStorage.getItem(l.done) === '1' || (l.quiz && localStorage.getItem(l.quiz) === 'passed'); } catch (e) { return false; } }`;
const handsOnLessons = () => course.lessons.filter(l => l.type === 'handsOn');
const lessonNumber = (lesson) => course.lessons.indexOf(lesson) + 1;
const handoutFile = (lesson) => `${course.slug}-${lesson.handout.slug}.html`;

function lessonMeta(lesson) {
  return lesson.type === 'handsOn'
    ? `Hands-on &middot; ${lesson.minutes} min &middot; Quiz`
    : `Reading &middot; ${lesson.minutes} min`;
}

const cheatSheetFile = () => `${course.slug}-cheat-sheet.html`;

// The course on one picture: the primer, each part with its lessons as stops,
// then the certificate. The home page script marks finished lessons and the
// next one. part.goal is the line under each part; lesson.short is a shorter
// title for the map.
function courseMap() {
  const c = course;
  const parts = c.parts.map((pt, pi) => {
    const lessons = c.lessons.filter(l => l.part === pi);
    const minutes = lessons.reduce((sum, l) => sum + l.minutes, 0);
    return `
            <div class="cc-col"><strong>${escapeHtml(pt.title)}</strong>
              <p>${escapeHtml(pt.goal)}</p>
              <ol>${lessons.map(l => `
                <li><a href="${lessonFile(l)}" data-stop="${lessonNumber(l) - 1}" class="cc-stop-link${l.type === 'handsOn' ? ' is-hands' : ''}">
                  <span class="cc-stop-n">${lessonNumber(l)}</span>
                  <span><span class="cc-stop-name">${escapeHtml(l.short ?? l.title)}</span><small>${l.type === 'handsOn' ? 'Hands-on, ' : ''}${l.minutes} min<span data-stop-status></span></small></span>
                </a></li>`).join('')}
              </ol>
              <p class="text-sm text-muted">${minutes} minutes in all</p>
            </div>`;
  }).join('');
  return `
      <figure class="cc-visual cc-map" id="course-map">
        <figcaption><span class="text-xl font-heading font-bold">Course Map</span></figcaption>
        <a href="${lessonFile(c.primer)}" class="cc-map-end"><b>Before you start</b><span>${escapeHtml(c.primer.title)}, ${c.primer.minutes} min</span></a>
        <div class="cc-map-down"></div>
        <div class="cc-cols is-path">${parts}
        </div>
        <div class="cc-map-down"></div>
        <a href="${lessonFile(c.lessons[c.lessons.length - 1])}#course-complete" class="cc-map-end"><b>Finish</b><span>Pass the ${handsOnLessons().length} hands-on quizzes and print your certificate</span></a>
        <div class="cc-key" aria-hidden="true"><span><i></i>Reading</span><span><i class="is-hands"></i>Hands-on</span><span><i class="is-done"></i>Finished</span></div>
      </figure>`;
}

function buildCourseHome() {
  const c = course;
  const r = c.readiness;

  const facts = c.intro.facts.map(f => `
          <div class="card text-center">
            <div class="text-2xl font-heading font-bold">${escapeHtml(f.value)}</div>
            <div class="text-xs uppercase tracking-wider text-muted" style="margin-top:0.25rem">${escapeHtml(f.label)}</div>
          </div>`).join('');

  const parts = c.parts.map((pt, pi) => `
      <h3 class="text-xl font-heading font-bold" style="margin:2.5rem 0 1rem">${escapeHtml(pt.title)}</h3>
      <div style="display:grid;gap:1rem">${c.lessons.filter(l => l.part === pi).map(l => `
        <a href="${lessonFile(l)}" data-lesson="${lessonNumber(l) - 1}" class="card card-lift" style="display:flex;gap:1.25rem;align-items:flex-start;text-decoration:none;color:inherit${l.type === 'handsOn' ? ';border-top:4px solid var(--primary)' : ''}">
          <div class="cc-num" style="flex-shrink:0;width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;background:var(--primary);color:var(--white);font-family:'Be Vietnam Pro',sans-serif;font-weight:700">${lessonNumber(l)}</div>
          <div style="flex-grow:1">
            <h4 class="text-xl font-heading font-bold" style="margin-bottom:0.35rem">${escapeHtml(l.title)}</h4>
            <p class="text-muted" style="margin-bottom:0.5rem">${escapeHtml(l.summary)}</p>
            <span class="text-xs font-bold uppercase tracking-wider text-primary">${lessonMeta(l)} &rarr;</span>
          </div>
          <span class="cc-tick" hidden>&#10003; Done</span>
        </a>`).join('')}
      </div>`).join('');

  const people = c.instructors.people.map(p => `
          <a href="${escapeAttr(p.profile)}" class="card card-lift" style="display:flex;min-width:0;gap:1.25rem;align-items:flex-start;text-decoration:none;color:inherit">
            <img src="${escapeAttr(p.photo)}" alt="${escapeAttr(p.name)}" class="leader-avatar" style="width:5.5rem;height:5.5rem;flex-shrink:0">
            <div>
              <h3 class="text-xl font-heading font-bold">${escapeHtml(p.name)}</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-primary" style="margin:0.35rem 0 0.75rem">${escapeHtml(p.role)}</p>
              <p class="text-sm text-muted">${escapeHtml(p.bio)}</p>
              <span class="text-xs font-bold uppercase tracking-wider text-primary" style="display:inline-block;margin-top:0.75rem">View profile &rarr;</span>
            </div>
          </a>`).join('');

  const script = `
  <script>
  (function () {
    var boxes = document.querySelectorAll('[data-ready]');
    function ready() {
      var all = Array.prototype.every.call(boxes, function (b) { return b.checked; });
      document.getElementById('ready-pass').hidden = !all;
      document.getElementById('ready-fail').hidden = all;
    }
    boxes.forEach(function (b) { b.addEventListener('change', ready); });
    ready();
  })();
  (function () {
    var lessons = ${progressData()};${progressFn}
    var count = 0, next = -1;
    lessons.forEach(function (l, i) {
      var d = lessonDone(l);
      if (d) count++; else if (next < 0) next = i;
      var card = document.querySelector('[data-lesson="' + i + '"]');
      if (card && d) { card.querySelector('.cc-tick').hidden = false; card.querySelector('.cc-num').classList.add('is-done'); }
      if (d) {
        var stop = document.querySelector('[data-stop="' + i + '"]');
        stop.classList.add('is-done');
        stop.querySelector('[data-stop-status]').textContent = ', finished';
      }
    });
    if (count && next >= 0) {
      var tag = document.createElement('span');
      tag.className = 'cc-stop-next';
      tag.textContent = 'Next';
      document.querySelector('[data-stop="' + next + '"]').lastElementChild.appendChild(tag);
    }
    document.getElementById('progress-text').textContent = count + ' of ' + lessons.length + ' lessons complete';
    document.getElementById('progress-bar').style.width = (100 * count / lessons.length) + '%';
    var NAME_KEY = '${NAME_KEY}';
    var form = document.getElementById('name-form'), input = document.getElementById('learner-name');
    function getName() { try { return localStorage.getItem(NAME_KEY) || ''; } catch (e) { return ''; } }
    function render() {
      var name = getName();
      form.hidden = !!name;
      document.getElementById('progress-area').hidden = !name;
      document.getElementById('learner-name-out').textContent = name;
      ['progress-continue', 'hero-continue'].forEach(function (id) {
        var btn = document.getElementById(id);
        if (!name) { btn.textContent = 'Start the Course'; btn.href = '#progress'; }
        else if (count === lessons.length) { btn.textContent = 'Review the Course'; btn.href = lessons[0].href; }
        else if (count > 0) { btn.textContent = 'Continue with Lesson ' + (next + 1); btn.href = lessons[next].href; }
        else { btn.textContent = 'Start Lesson 1'; btn.href = lessons[0].href; }
      });
    }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = input.value.trim();
      if (!name) { input.focus(); return; }
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
      if (count === 0) { window.location.href = lessons[0].href; return; }
      render();
    });
    document.getElementById('name-change').addEventListener('click', function () {
      input.value = getName();
      form.hidden = false;
      document.getElementById('progress-area').hidden = true;
      input.focus();
    });
    document.getElementById('hero-continue').addEventListener('click', function () { if (!getName()) setTimeout(function () { input.focus(); }, 0); });
    render();
  })();
  </script>`;

  return htmlHead(c.seoTitle, c.seoDescription, coursePageFile(), { robots: 'noindex, nofollow' })
    + courseCss
    + navigation('') + courseGate()
    + courseHeader(escapeHtml(c.header.kicker), c.header.heading, c.header.subtitle, `
      <div style="margin-top:2rem">
        <a href="${lessonFile(c.lessons[0])}" id="hero-continue" class="btn-primary btn-large">Start Lesson 1</a>
      </div>`) + `

  <div class="container section">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-heading font-bold mb-6">${escapeHtml(c.intro.heading)}</h2>
      ${c.intro.paragraphs.map(p => `<p class="text-muted text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
      <div class="grid grid-4" style="gap:1rem;margin-top:2rem">${facts}
      </div>
      <p class="text-xs text-muted" style="margin-top:1rem">Content last verified ${escapeHtml(c.verifiedOn)}.</p>
${courseMap()}
      <p><a href="${cheatSheetFile()}" class="btn-outline" style="white-space:normal;text-align:center">Open the One-Page Cheat Sheet</a></p>

      <section class="cc-step cc-box" id="progress">
        <form id="name-form">
          <h2 class="text-2xl font-heading font-bold mb-2">Start the Course</h2>
          <label for="learner-name" class="text-muted" style="display:block;margin-bottom:0.75rem">Enter your name as it should appear on your completion certificate.</label>
          <div class="flex flex-col sm-flex-row gap-4">
            <input id="learner-name" class="cc-input" type="text" autocomplete="name" maxlength="80" required>
            <button type="submit" class="btn-primary">Save and Start</button>
          </div>
        </form>
        <div id="progress-area" hidden>
        <h2 class="text-2xl font-heading font-bold mb-2">Your Progress</h2>
        <p class="text-sm" style="margin-bottom:0.5rem">Certificate name: <strong id="learner-name-out"></strong> <button type="button" id="name-change" class="card-link text-sm" style="background:none;border:0;cursor:pointer;text-decoration:underline">Change</button></p>
        <p class="text-muted" id="progress-text">0 of ${c.lessons.length} lessons complete</p>
        <div class="cc-bar" aria-hidden="true"><span id="progress-bar"></span></div>
        <div class="flex flex-col sm-flex-row gap-4" style="flex-wrap:wrap">
          <a href="${lessonFile(c.lessons[0])}" id="progress-continue" class="btn-primary">Start Lesson 1</a>
          <a href="${lessonFile(c.lessons[c.lessons.length - 1])}#course-complete" class="btn-outline">Get Your Certificate</a>
        </div>
        </div>
        <p class="text-xs text-muted" style="margin-top:1rem">Your name, progress, and quiz results are saved in this browser only. Switching browsers or devices, or clearing site data, starts you over.</p>
      </section>

      <section class="cc-step cc-box" id="readiness">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(r.heading)}</h2>
        <p class="text-muted mb-4">${escapeHtml(r.intro)}</p>
        ${r.items.map((it, i) => `
        <label class="cc-check"><input type="checkbox" data-ready="${i}"><span>${escapeHtml(it)}</span></label>`).join('')}
        <div class="cc-result" id="ready-pass" hidden>${escapeHtml(r.pass)}</div>
        <div class="cc-result" id="ready-fail">
          <p style="margin-bottom:0.75rem">${escapeHtml(r.fail)}</p>
          <div class="flex gap-4" style="flex-wrap:wrap">
            <a href="${escapeAttr(r.failHref)}" class="btn-primary text-sm">${escapeHtml(r.failLabel)}</a>
            ${r.secondaryHref ? `<a href="${escapeAttr(r.secondaryHref)}" target="_blank" rel="noopener noreferrer" class="btn-outline text-sm">${escapeHtml(r.secondaryLabel)} &#8599;</a>` : ''}
          </div>
        </div>
      </section>
    </div>
  </div>

  <section class="section-muted section">
    <div class="container">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-heading font-bold text-center">Lessons</h2>
      <h3 class="text-xl font-heading font-bold" style="margin:2.5rem 0 1rem">Before You Start</h3>
      <a href="${lessonFile(c.primer)}" class="card card-lift" style="display:flex;gap:1.25rem;align-items:flex-start;text-decoration:none;color:inherit;border-left:4px solid var(--primary)">
        <div style="flex-shrink:0;width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;background:var(--fg);color:var(--white);font-family:'Be Vietnam Pro',sans-serif;font-weight:700;font-size:0.8rem">101</div>
        <div style="flex-grow:1">
          <h4 class="text-xl font-heading font-bold" style="margin-bottom:0.35rem">${escapeHtml(c.primer.title)}</h4>
          <p class="text-muted" style="margin-bottom:0.5rem">${escapeHtml(c.primer.summary)}</p>
          <span class="text-xs font-bold uppercase tracking-wider text-primary">Prerequisite &middot; ${c.primer.minutes} min &middot; Includes glossary &rarr;</span>
        </div>
      </a>${parts}
      </div>
    </div>
  </section>

  <section class="section-white section">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-12 text-center">${escapeHtml(c.instructors.heading)}</h2>
      <div class="grid grid-2 max-w-5xl mx-auto" style="gap:1.5rem">${people}
      </div>
    </div>
  </section>
` + courseFooter() + footer() + script + closePage();
}

function courseFooter() {
  const q = course.questions;
  return `
  <section class="section-muted section">
    <div class="container text-center">
      <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(q.heading)}</h2>
      <p class="text-muted max-w-2xl mx-auto mb-8">${escapeHtml(q.description)}</p>
      <a href="${escapeAttr(q.href)}" class="btn-outline btn-large">${escapeHtml(q.label)}</a>
      <p class="text-xs text-muted max-w-3xl mx-auto" style="margin-top:2.5rem">${escapeHtml(course.disclaimer)}</p>
    </div>
  </section>`;
}

const promptBlock = (text) => `
        <div style="margin:1.25rem 0 1.75rem">
          <div class="text-xs font-bold uppercase tracking-wider text-primary" style="margin-bottom:0.5rem">Example prompt</div>
          <pre style="white-space:pre-wrap;word-break:break-word;background:var(--muted);border-left:4px solid var(--primary);padding:1.25rem 1.5rem;font-family:ui-monospace,Consolas,monospace;font-size:0.875rem;line-height:1.6">${escapeHtml(text)}</pre>
        </div>`;

// Teaching visuals. A "visual" in a course file is one object, or a list of
// them, with a title, an optional intro and note, and a type. They are ordinary
// text in reading order, so they work with screen readers, on phones, in print.
//   flow     nodes: [{ kind, text, detail, tone, tag, next, exit }]: a path down
//            the page. kind: start | step | question | end. A question needs
//            next (the answer that continues down) and
//            exit: { answer, tone, tag, text, detail }
//   columns  columns: [{ tone, tag, title, text, items, start }]. path: true
//            puts arrows between them; start numbers the items from that number
//   table    headers: [...], rows: [[...]]. The first cell names the row
//   marked   doc: [text or { text, n, tone }] (n is optional), notes: [{ n, title, text }].
//            code: true for a fixed-width example
//   diff     lines: [{ was }, { now }]
//   bars     rows: [{ label, detail, values: [{ value, series }] }], legend:
//            [{ series, label }]. series: main | base. split: true for amounts
//            on both sides of zero
// tone: go | care | stop.
const toneClass = (x) => x.tone ? ` cc-${x.tone}` : '';
const tagHtml = (x) => x.tag ? `<span class="cc-tag">${escapeHtml(x.tag)}</span>` : '';
const textP = (t) => t ? `<p>${escapeHtml(t)}</p>` : '';

const visualTypes = {
  flow(v) {
    const last = v.nodes.length - 1;
    return `<ol class="cc-flow">${v.nodes.map((n, i) => {
      if (n.kind === 'question' && !(n.exit && n.next)) throw new Error(`"${v.title}": the question "${n.text}" needs both "next" and "exit"`);
      return `
            <li>
              <div class="cc-flow-node cc-flow-${n.kind}${toneClass(n)}">${tagHtml(n)}<strong>${escapeHtml(n.text)}</strong>${textP(n.detail)}</div>${n.exit ? `
              <div class="cc-flow-across"><span class="cc-flow-answer">${escapeHtml(n.exit.answer)}</span></div>
              <div class="cc-flow-exit${toneClass(n.exit)}">${tagHtml(n.exit)}<strong>${escapeHtml(n.exit.text)}</strong>${textP(n.exit.detail)}</div>` : ''}${i < last ? `
              <div class="cc-flow-down">${n.next ? `<span class="cc-flow-answer">${escapeHtml(n.next)}</span>` : ''}</div>` : ''}
            </li>`;
    }).join('')}
          </ol>`;
  },
  columns(v) {
    return `<div class="cc-cols${v.path ? ' is-path' : ''}">${v.columns.map(c => {
      const items = c.items ? c.items.map(it => `<li>${escapeHtml(it)}</li>`).join('') : '';
      return `
            <div class="cc-col${toneClass(c)}">${tagHtml(c)}<strong>${escapeHtml(c.title)}</strong>${textP(c.text)}${!items ? '' : c.start ? `<ol start="${c.start}">${items}</ol>` : `<ul>${items}</ul>`}</div>`;
    }).join('')}
          </div>`;
  },
  table(v) {
    return `<table class="cc-table">
            <thead><tr>${v.headers.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>${v.rows.map(row => `
              <tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td data-label="${escapeAttr(v.headers[i])}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>`;
  },
  marked(v) {
    const num = (n) => `<span class="cc-n">${n}</span>`;
    return `<div class="cc-marked">
            <div class="cc-doc${v.code ? ' is-code' : ''}">${v.doc.map(d => typeof d === 'string' ? escapeHtml(d) : `<mark class="${toneClass(d).trim()}">${escapeHtml(d.text)}</mark>${d.n ? num(d.n) : ''}`).join('')}</div>
            <ol class="cc-notes">${v.notes.map(n => `
              <li>${num(n.n)}<div><strong>${escapeHtml(n.title)}</strong>${textP(n.text)}</div></li>`).join('')}
            </ol>
          </div>`;
  },
  diff(v) {
    return `<div class="cc-diff">${v.lines.map(l => l.was
      ? `<div class="is-out"><b>&minus; Removed</b><span>${escapeHtml(l.was)}</span></div>`
      : `<div class="is-in"><b>+ Added</b><span>${escapeHtml(l.now)}</span></div>`).join('')}</div>`;
  },
  bars(v) {
    const money = (n) => `${v.split ? (n < 0 ? '\u2212' : '+') : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: v.cents ? 2 : 0, maximumFractionDigits: v.cents ? 2 : 0 })}`;
    const all = v.rows.flatMap(row => row.values.map(x => x.value));
    const low = Math.min(0, ...all), span = Math.max(0, ...all) - low;
    const pct = (n) => `${(n / span * 100).toFixed(2)}%`;
    const series = Object.fromEntries((v.legend ?? []).map(l => [l.series, l.label]));
    const bar = (x) => {
      const place = v.split ? `left:${pct(Math.min(x.value, 0) - low)};` : '';
      return `<div class="cc-bars-bar cc-fill-${x.series}${x.value < 0 ? ' is-neg' : ''}" style="${place}width:${pct(Math.abs(x.value))}"><span>${series[x.series] ? `<b class="cc-hidden">${escapeHtml(series[x.series])}: </b>` : ''}${money(x.value)}</span></div>`;
    };
    return `${v.legend ? `<div class="cc-legend">${v.legend.map(l => `<span><i class="cc-fill-${l.series}"></i>${escapeHtml(l.label)}</span>`).join('')}</div>` : ''}
          <div class="cc-bars">${v.rows.map(row => `
            <div class="cc-bars-row">
              <div><strong>${escapeHtml(row.label)}</strong>${row.detail ? `<small>${escapeHtml(row.detail)}</small>` : ''}</div>
              <div class="cc-bars-plot${v.split ? ' is-split' : ''}"${v.split ? ` style="--zero:${pct(-low)}"` : ''}>${row.values.map(bar).join('')}</div>
            </div>`).join('')}
          </div>`;
  },
};

const visualHtml = (visual) => [visual ?? []].flat().map(v => {
  if (!visualTypes[v.type]) throw new Error(`"${v.title}": unknown visual type "${v.type}"`);
  return `
        <figure class="cc-visual">
          <figcaption>
            <span class="text-xl font-heading font-bold">${escapeHtml(v.title)}</span>
            ${v.intro ? `<p class="text-muted">${escapeHtml(v.intro)}</p>` : ''}
          </figcaption>
          ${visualTypes[v.type](v)}
          ${v.note ? `<p class="cc-visual-note">${escapeHtml(v.note)}</p>` : ''}
        </figure>`;
}).join('');

function readingBody(lesson) {
  const sections = lesson.sections.map(s => `
        <h2 class="text-2xl font-heading font-bold" style="margin:2.5rem 0 1rem">${escapeHtml(s.heading)}</h2>
        ${s.paragraphs.map(p => `<p class="text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
        ${s.list ? `<ul style="margin:0 0 1.5rem 1.25rem">${s.list.map(li => `<li class="text-lg leading-relaxed" style="margin-bottom:0.4rem">${escapeHtml(li)}</li>`).join('')}</ul>` : ''}
        ${s.prompt ? promptBlock(s.prompt) : ''}${visualHtml(s.visual)}`).join('');

  const glossary = lesson.glossary ? `
        <h2 class="text-2xl font-heading font-bold" style="margin:2.5rem 0 1rem" id="glossary">Glossary</h2>
        <dl style="display:grid;gap:0;border-top:1px solid var(--border)">${lesson.glossary.map(([term, def]) => `
          <div style="display:grid;grid-template-columns:minmax(9rem,14rem) 1fr;gap:1rem;padding:0.75rem 0;border-bottom:1px solid var(--border)">
            <dt class="font-bold">${escapeHtml(term)}</dt>
            <dd class="text-muted">${escapeHtml(def)}</dd>
          </div>`).join('')}
        </dl>` : '';

  const tryIt = `
        <div class="cc-box" style="margin-top:3rem">
          <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(lesson.tryIt.heading)}</h2>
          <p class="text-muted mb-4">${escapeHtml(lesson.tryIt.intro)}</p>
          <ol style="margin-left:1.25rem">${lesson.tryIt.steps.map(st => `<li class="leading-relaxed" style="margin-bottom:0.6rem">${escapeHtml(st)}</li>`).join('')}</ol>
        </div>`;

  const check = `
        <h2 class="text-2xl font-heading font-bold" style="margin:3rem 0 1rem">Check Your Understanding</h2>
        <p class="text-muted mb-6">Answer each question yourself, then open it to compare.</p>
        ${lesson.check.map((c, i) => `
        <details class="card" style="margin-bottom:0.75rem">
          <summary style="cursor:pointer;font-weight:700">${i + 1}. ${escapeHtml(c.q)}</summary>
          <p class="text-muted" style="margin-top:0.75rem">${escapeHtml(c.a)}</p>
        </details>`).join('')}`;

  return sections + glossary + tryIt + check;
}

function handsOnBody(m) {
  const rules = m.rules ? `
      <section class="cc-step">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(m.rules.heading)}</h2>
        ${m.rules.paragraphs.map(p => `<p class="text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
        ${m.rules.items.map(it => `
        <div class="card" style="margin-bottom:0.75rem">
          <h3 class="font-bold" style="margin-bottom:0.4rem">${escapeHtml(it.title)}</h3>
          <p class="text-sm text-muted leading-relaxed">${escapeHtml(it.detail)}</p>
        </div>`).join('')}
        <h3 class="font-bold" style="margin:1.5rem 0 0.5rem">${escapeHtml(m.rules.sourcesHeading)}</h3>
        <ul style="margin-left:1.25rem">${m.rules.sources.map(src => `<li class="text-sm" style="margin-bottom:0.35rem"><a href="${escapeAttr(src.href)}" target="_blank" rel="noopener noreferrer" class="card-link">${escapeHtml(src.label)} &#8599;</a></li>`).join('')}</ul>
      </section>` : '';

  const c = m.client;
  const client = `
      <section class="cc-step">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(c.heading)}</h2>
        ${c.paragraphs.map(p => `<p class="text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
        <div class="grid grid-2" style="gap:1.5rem">
          <div class="card">
            <h3 class="font-bold mb-3">${escapeHtml(c.notesHeading)}</h3>
            <ul style="margin-left:1.1rem">${c.notes.map(n => `<li class="text-sm" style="margin-bottom:0.5rem">${escapeHtml(n)}</li>`).join('')}</ul>
          </div>
          <div class="card">
            <h3 class="font-bold mb-3">${escapeHtml(c.accountsHeading)}</h3>
            ${c.accountsAsList
              ? `<ul style="margin-left:1.1rem">${c.accounts.map(a => `<li class="text-sm" style="margin-bottom:0.5rem">${escapeHtml(a)}</li>`).join('')}</ul>`
              : `<p class="text-sm text-muted">${c.accounts.map(escapeHtml).join(' &middot; ')}</p>`}
          </div>
        </div>
        ${visualHtml(c.visual)}
        ${c.files ? `<div class="flex flex-col sm-flex-row gap-4" style="margin-top:1.5rem;flex-wrap:wrap">
          ${c.files.map(f => `<a href="${escapeAttr(f.href)}" download class="btn-primary">${escapeHtml(f.label)}</a>`).join('')}
        </div>` : ''}
      </section>`;

  const s = m.steps;
  const steps = `
      <section class="cc-step">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(s.heading)}</h2>
        <p class="text-lg leading-relaxed mb-6">${escapeHtml(s.intro)}</p>
        ${s.items.map((it, i) => `
        <h3 class="text-xl font-heading font-bold" style="margin:2rem 0 0.75rem">${i + 1}. ${escapeHtml(it.title)}</h3>
        <p class="text-lg leading-relaxed mb-4">${escapeHtml(it.text)}</p>
        ${it.prompt ? promptBlock(it.prompt) : ''}`).join('')}
      </section>`;

  const k = m.answerKey;
  const answerKey = `
      <details class="cc-step card">
        <summary style="cursor:pointer" class="text-xl font-heading font-bold">${escapeHtml(k.heading)} (${escapeHtml(k.openHint)})</summary>
        <p class="text-muted" style="margin:1rem 0">${escapeHtml(k.intro)}</p>
        <ol style="margin-left:1.25rem">${k.items.map(it => `<li style="margin-bottom:0.75rem"><strong>${escapeHtml(it.title)}.</strong> ${escapeHtml(it.detail)}</li>`).join('')}</ol>
        ${k.trap ? `<h3 class="font-bold" style="margin:1.25rem 0 0.5rem">${escapeHtml(k.trapHeading)}</h3><p class="text-sm">${escapeHtml(k.trap)}</p>` : ''}
        <h3 class="font-bold" style="margin:1.25rem 0 0.5rem">${escapeHtml(k.checkHeading)}</h3>
        <ul style="margin-left:1.25rem">${k.check.map(x => `<li class="text-sm" style="margin-bottom:0.4rem">${escapeHtml(x)}</li>`).join('')}</ul>${visualHtml(k.visual)}
      </details>`;

  const w = m.wrapUp;
  const wrapUp = `
      <section class="cc-step">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(w.heading)}</h2>
        ${w.paragraphs.map(p => `<p class="text-lg leading-relaxed mb-6">${escapeHtml(p)}</p>`).join('')}
        <a href="${handoutFile(m)}" class="btn-outline">${escapeHtml(w.handoutLabel)}</a>
      </section>`;

  const q = m.quiz;
  const quiz = `
      <section class="cc-step cc-box" id="quiz">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(q.heading)}</h2>
        <p class="text-muted mb-6">${escapeHtml(q.intro)}</p>
        <form id="cc-quiz">
          ${q.questions.map((qq, i) => `
          <fieldset class="cc-q" data-q="${i}">
            <legend class="font-bold" style="margin-bottom:0.5rem">${i + 1}. ${escapeHtml(qq.q)}</legend>
            ${qq.options.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}" style="margin-top:0.3rem;accent-color:var(--primary)"><span>${escapeHtml(o)}</span></label>`).join('')}
          </fieldset>`).join('')}
          <button type="submit" class="btn-primary">Check My Answers</button>
        </form>
        <div class="cc-result" id="quiz-result" hidden></div>
      </section>`;

  const script = `
  <script>
  (function () {
    var KEY = '${quizKey(m)}';
    var answers = ${JSON.stringify(q.questions.map(x => x.answer))};
    var passMark = ${q.passMark};
    var out = document.getElementById('quiz-result');
    try { if (localStorage.getItem(KEY) === 'passed') { out.hidden = false; out.textContent = 'You have already passed this quiz. You can take it again any time.'; } } catch (e) {}
    document.getElementById('cc-quiz').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var score = 0, unanswered = 0;
      answers.forEach(function (a, i) {
        var set = document.querySelector('[data-q="' + i + '"]');
        var pick = set.querySelector('input:checked');
        set.classList.remove('correct', 'wrong');
        if (!pick) { unanswered++; return; }
        var ok = Number(pick.value) === a;
        if (ok) score++;
        set.classList.add(ok ? 'correct' : 'wrong');
      });
      out.hidden = false;
      if (unanswered) { out.textContent = 'Please answer all ' + answers.length + ' questions.'; return; }
      if (score >= passMark) {
        out.textContent = 'You scored ' + score + ' of ' + answers.length + '. You passed. Continue to the next lesson.';
        try { localStorage.setItem(KEY, 'passed'); } catch (e) {}
        window.dispatchEvent(new Event('cc-quiz-passed'));
      } else {
        out.textContent = 'You scored ' + score + ' of ' + answers.length + '. You need ' + passMark + ' to pass. Questions marked in red need another look.';
      }
    });
  })();
  </script>`;

  return { html: rules + client + steps + answerKey + wrapUp + quiz, script };
}

function completionSection() {
  const cert = course.certificate;
  const required = handsOnLessons();
  const script = `
  <script>
  (function () {
    var keys = ${JSON.stringify(required.map(quizKey))};
    var passed = keys.map(function (k) { try { return localStorage.getItem(k) === 'passed'; } catch (e) { return false; } });
    passed.forEach(function (p, i) {
      var el = document.querySelector('[data-quiz-status="' + i + '"]');
      el.textContent = p ? 'Passed' : 'Not yet passed';
      el.className = p ? 'cc-done' : 'text-muted';
    });
    var all = passed.every(Boolean);
    document.getElementById('cert-locked').hidden = all;
    document.getElementById('cert-area').hidden = !all;
    var area = document.getElementById('cert-area');
    var NAME_KEY = '${NAME_KEY}';
    var saved = ''; try { saved = localStorage.getItem(NAME_KEY) || ''; } catch (e) {}
    document.getElementById('cert-name').value = saved;
    function makeCert() {
      var name = document.getElementById('cert-name').value.trim();
      if (!name) { document.getElementById('cert-name').focus(); return; }
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
      document.getElementById('cert-out-name').textContent = name;
      document.getElementById('cert-out-date').textContent = 'Completed ' + new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
      document.getElementById('certificate').classList.add('show');
      document.getElementById('cert-print').hidden = false;
    }
    document.getElementById('cert-make').addEventListener('click', makeCert);
    if (all && saved) makeCert();
    document.getElementById('cert-print').addEventListener('click', function () {
      var parent = area.parentNode, marker = document.createComment('cert');
      parent.replaceChild(marker, area);
      document.body.appendChild(area);
      document.body.classList.add('print-cert');
      window.print();
      document.body.classList.remove('print-cert');
      marker.parentNode.replaceChild(area, marker);
    });
  })();
  </script>`;

  const html = `
        <section class="cc-step cc-box" id="course-complete">
          <h2 class="text-2xl font-heading font-bold mb-4">Your Course Certificate</h2>
          <p class="text-muted mb-4">Pass the quiz in each hands-on lesson to unlock your certificate.</p>
          <ul style="list-style:none">${required.map((l, i) => `
            <li style="display:flex;justify-content:space-between;gap:1rem;padding:0.5rem 0;border-bottom:1px solid var(--border)">
              <a href="${lessonFile(l)}#quiz" class="card-link">Lesson ${lessonNumber(l)}: ${escapeHtml(l.title)}</a>
              <span data-quiz-status="${i}" class="text-muted">Not yet passed</span>
            </li>`).join('')}
          </ul>
          <p style="margin-top:1.25rem"><a href="${cheatSheetFile()}" class="btn-outline">Open the One-Page Cheat Sheet</a></p>
          <p id="cert-locked" class="text-sm text-muted" style="margin-top:1rem">Finish the quizzes above, then come back here.</p>
        </section>
        <section id="cert-area" class="cc-print-root" hidden>
          <div class="cc-step">
            <label for="cert-name" class="font-bold" style="display:block;margin-bottom:0.5rem">Name as it should appear on your certificate</label>
            <div class="flex flex-col sm-flex-row gap-4">
              <input id="cert-name" class="cc-input" type="text" autocomplete="name" maxlength="80">
              <button type="button" id="cert-make" class="btn-primary">Show Certificate</button>
            </div>
          </div>
          <div class="cc-cert" id="certificate">
            <img src="${escapeAttr(content.site.logoNav)}" alt="Make Bold Solutions" style="height:3rem;margin:0 auto 1.5rem">
            <div class="text-sm uppercase tracking-widest text-primary font-bold">${escapeHtml(cert.title)}</div>
            <div class="font-heading font-bold" id="cert-out-name" style="font-size:2.25rem;margin:1.5rem 0 0.5rem"></div>
            <div class="text-muted">${escapeHtml(cert.line)}</div>
            <div class="text-2xl font-heading font-bold" style="margin:0.75rem 0">${escapeHtml(cert.course)}</div>
            <p class="text-muted" style="margin-bottom:1.5rem">${escapeHtml(cert.detail)}</p>
            <div class="text-sm" id="cert-out-date" style="margin-bottom:2rem"></div>
            <div style="display:flex;justify-content:center;gap:3rem;flex-wrap:wrap">
              ${cert.signers.map(sg => `<div style="min-width:12rem;border-top:1px solid var(--fg);padding-top:0.5rem" class="text-sm">${escapeHtml(sg)}</div>`).join('')}
            </div>
            <p class="text-xs text-muted" style="margin-top:2rem">${escapeHtml(cert.note)}</p>
          </div>
          <button type="button" id="cert-print" class="btn-outline" style="margin-top:1rem" hidden>Print or Save as PDF</button>
        </section>`;
  return { html, script };
}

function buildLesson(lesson, index) {
  const total = course.lessons.length;
  const prev = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  const isHandsOn = lesson.type === 'handsOn';
  const part = course.parts[lesson.part];

  const objectives = lesson.objectives.map(o => `
            <li style="display:flex;align-items:flex-start;gap:0.75rem;padding:0.35rem 0">
              <span style="flex-shrink:0;margin-top:0.15rem">${icon('check-circle', 18)}</span>
              <span>${escapeHtml(o)}</span>
            </li>`).join('');

  const body = isHandsOn ? handsOnBody(lesson) : { html: readingBody(lesson), script: '' };
  const done = next ? { html: '', script: '' } : completionSection();

  const lessonData = JSON.stringify({ done: doneKey(lesson), quiz: isHandsOn ? quizKey(lesson) : null });
  const markDone = `
        <div class="cc-result" id="lesson-done-box" style="margin-top:3rem;display:flex;gap:1rem;align-items:center;flex-wrap:wrap">
          <span id="lesson-done-text" style="flex-grow:1">${isHandsOn ? 'Pass the quiz above to complete this lesson.' : 'Finished reading? Mark this lesson complete to track your progress.'}</span>
          ${isHandsOn ? '' : '<button type="button" id="lesson-done-btn" class="btn-primary">Mark Lesson Complete</button>'}
        </div>`;
  const markScript = `
  <script>
  (function () {
    var l = ${lessonData};${progressFn}
    var text = document.getElementById('lesson-done-text');
    var btn = document.getElementById('lesson-done-btn');
    function render() {
      var d = lessonDone(l);
      if (d) { text.innerHTML = '<span class="cc-done">&#10003; Lesson complete.</span>'; }
      if (btn) { btn.textContent = d ? 'Mark as Not Complete' : 'Mark Lesson Complete'; btn.className = d ? 'btn-outline' : 'btn-primary'; if (!d) text.textContent = 'Finished reading? Mark this lesson complete to track your progress.'; }
    }
    if (btn) btn.addEventListener('click', function () {
      try { if (lessonDone(l)) localStorage.removeItem(l.done); else localStorage.setItem(l.done, '1'); } catch (e) {}
      render();
    });
    window.addEventListener('cc-quiz-passed', render);
    render();
  })();
  </script>`;

  const pager = `
        <nav aria-label="Lesson navigation" style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(0,0,0,0.1)">
          ${prev ? `<a href="${lessonFile(prev)}" class="btn-outline">&larr; Lesson ${index}: ${escapeHtml(prev.title)}</a>` : `<a href="${lessonFile(course.primer)}" class="btn-outline">&larr; ${escapeHtml(course.primer.title)}</a>`}
          ${next ? `<a href="${lessonFile(next)}" class="btn-primary">Lesson ${index + 2}: ${escapeHtml(next.title)} &rarr;</a>` : `<a href="${coursePageFile()}" class="btn-primary">Back to course home &rarr;</a>`}
        </nav>`;

  return htmlHead(
    `Lesson ${index + 1}: ${lesson.title} | ${courseName}`,
    lesson.summary,
    lessonFile(lesson),
    { robots: 'noindex, nofollow' }
  ) + courseCss + navigation('') + courseGate()
    + courseHeader(
      `<a href="${coursePageFile()}" style="color:inherit;text-decoration:none">${escapeHtml(courseName)}</a> &middot; ${escapeHtml(part.title)} &middot; Lesson ${index + 1} of ${total}`,
      lesson.title,
      lesson.summary,
      `
      <p class="text-sm text-white-70" style="margin-top:1rem">${lessonMeta(lesson)}${isHandsOn ? ` &middot; ${escapeHtml(course.handsOnNote)}` : ''} &middot; Last verified ${escapeHtml(course.verifiedOn)}</p>`
    ) + `

  <div class="container section">
    <article class="max-w-3xl mx-auto">
      <div class="section-muted" style="padding:1.5rem 2rem;margin-bottom:1rem">
        <h2 class="text-sm font-bold uppercase tracking-wider mb-2">In this lesson you'll</h2>
        <ul style="list-style:none">${objectives}
        </ul>
      </div>
${body.html}
${markDone}
${done.html}
${pager}
    </article>
  </div>
` + courseFooter() + footer() + body.script + done.script + markScript + closePage();
}

function buildPrimer() {
  const p = course.primer;
  const first = course.lessons[0];
  const objectives = p.objectives.map(o => `
            <li style="display:flex;align-items:flex-start;gap:0.75rem;padding:0.35rem 0">
              <span style="flex-shrink:0;margin-top:0.15rem">${icon('check-circle', 18)}</span>
              <span>${escapeHtml(o)}</span>
            </li>`).join('');
  return htmlHead(`${p.title} | ${courseName}`, p.summary, lessonFile(p), { robots: 'noindex, nofollow' })
    + courseCss + navigation('') + courseGate()
    + courseHeader(
      `<a href="${coursePageFile()}" style="color:inherit;text-decoration:none">${escapeHtml(courseName)}</a> &middot; Before You Start`,
      p.title,
      p.summary,
      `
      <p class="text-sm text-white-70" style="margin-top:1rem">Prerequisite &middot; ${p.minutes} min &middot; <a href="#glossary" style="color:inherit">Jump to the glossary</a> &middot; Last verified ${escapeHtml(course.verifiedOn)}</p>`
    ) + `

  <div class="container section">
    <article class="max-w-3xl mx-auto">
      <div class="section-muted" style="padding:1.5rem 2rem;margin-bottom:1rem">
        <h2 class="text-sm font-bold uppercase tracking-wider mb-2">In this primer you'll</h2>
        <ul style="list-style:none">${objectives}
        </ul>
      </div>
${readingBody(p)}
        <nav aria-label="Lesson navigation" style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(0,0,0,0.1)">
          <a href="${coursePageFile()}" class="btn-outline">&larr; Course home</a>
          <a href="${lessonFile(first)}" class="btn-primary">Lesson 1: ${escapeHtml(first.title)} &rarr;</a>
        </nav>
    </article>
  </div>
` + courseFooter() + footer() + closePage();
}

function buildLessonHandout(lesson) {
  const h = lesson.handout;
  const n = lessonNumber(lesson);
  const prompts = lesson.steps.items.filter(it => it.prompt);
  return htmlHead(`${h.title} | ${courseName}`, `Prompts and a checklist from Lesson ${n} of the ${courseName} course.`, handoutFile(lesson), { robots: 'noindex, nofollow' })
    + courseCss
    + navigation('') + courseGate() + `

  <div class="container section">
    <article class="max-w-3xl mx-auto">
      <p class="text-xs uppercase tracking-widest text-primary font-bold">${escapeHtml(courseName)} &middot; Lesson ${n}</p>
      <h1 class="text-3xl font-heading font-bold" style="margin:0.5rem 0 1.5rem">${escapeHtml(h.title)}</h1>
      <div class="no-print flex gap-4" style="margin-bottom:2rem;flex-wrap:wrap">
        <button type="button" class="btn-primary" onclick="document.body.classList.add('print-handout');window.print();document.body.classList.remove('print-handout')">Print or Save as PDF</button>
        <a href="${lessonFile(lesson)}" class="btn-outline">&larr; Back to Lesson ${n}</a>
      </div>
      <h2 class="text-xl font-heading font-bold mb-4">${escapeHtml(h.checklistHeading)}</h2>
      <ol style="margin-left:1.25rem;margin-bottom:2rem">${h.checklist.map(x => `<li style="margin-bottom:0.4rem">${escapeHtml(x)}</li>`).join('')}</ol>
      <h2 class="text-xl font-heading font-bold mb-4">Prompts</h2>
      ${prompts.map(p => `<h3 class="font-bold" style="margin-top:1rem">${escapeHtml(p.title)}</h3>${promptBlock(p.prompt)}`).join('')}
      <p class="text-xs text-muted" style="margin-top:2rem">${escapeHtml(course.disclaimer)}</p>
    </article>
  </div>
` + footer() + closePage();
}

// One printed page. Blocks: { title, tone, text, list, steps, terms: [{ tone,
// term, text }], prompt }. Print it after editing: it must stay one page.
function buildCheatSheet() {
  const sheet = course.cheatSheet;
  const blocks = sheet.blocks.map(b => `
        <section class="cc-sheet-block${toneClass(b)}">
          <h2 class="font-heading">${escapeHtml(b.title)}</h2>${textP(b.text)}${b.steps ? `
          <ol>${b.steps.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ol>` : ''}${b.list ? `
          <ul>${b.list.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}${b.terms ? `
          <dl>${b.terms.map(t => `<dt${t.tone ? ` class="cc-term-${t.tone}"` : ''}>${escapeHtml(t.term)}</dt><dd>${escapeHtml(t.text)}</dd>`).join('')}</dl>` : ''}${b.prompt ? `
          <pre>${escapeHtml(b.prompt)}</pre>` : ''}
        </section>`).join('');
  return htmlHead(`Cheat Sheet | ${courseName}`, `The ${courseName} course on one printable page.`, cheatSheetFile(), { robots: 'noindex, nofollow' })
    + courseCss + `
  <style>
    .cc-sheet dt[class]::before { content:""; display:inline-block; width:0.7rem; height:0.7rem; margin-right:0.4rem; border-radius:2px; background:var(--tone) }
    .cc-term-go { --tone:#2f7d32 } .cc-term-care { --tone:#e0a800 } .cc-term-stop { --tone:var(--primary) }
    @page { size:letter; margin:0.4in }
    @media print {
      .nav, .footer, .no-print { display:none !important }
      .container.section { padding:0; max-width:none }
      .cc-sheet-page { max-width:none; zoom:0.79; print-color-adjust:exact; -webkit-print-color-adjust:exact }
      .cc-sheet-page h1 { font-size:1.6rem; margin:0.1rem 0 0.2rem !important }
      .cc-sheet-block { padding:0.6rem 0.85rem; margin-bottom:0.7rem }
    }
  </style>`
    + navigation('') + courseGate() + `

  <div class="container section">
    <article class="max-w-4xl mx-auto cc-sheet-page">
      <p class="text-xs uppercase tracking-widest text-primary font-bold">${escapeHtml(courseName)}</p>
      <h1 class="text-3xl font-heading font-bold" style="margin:0.5rem 0">${escapeHtml(sheet.title)}</h1>
      <p class="text-muted" style="margin-bottom:1rem">${escapeHtml(sheet.intro)}</p>
      <div class="no-print flex gap-4" style="margin-bottom:2rem;flex-wrap:wrap">
        <button type="button" class="btn-primary" onclick="window.print()">Print or Save as PDF</button>
        <a href="${coursePageFile()}" class="btn-outline">&larr; Back to Course Home</a>
      </div>
      <div class="cc-sheet">${blocks}
      </div>
      <p class="text-xs text-muted" style="margin-top:0.5rem">Last verified ${escapeHtml(course.verifiedOn)}. ${escapeHtml(sheet.note)}</p>
    </article>
  </div>
` + footer() + closePage();
}

return [
  { file: coursePageFile(), builder: buildCourseHome },
  { file: cheatSheetFile(), builder: buildCheatSheet },
  { file: lessonFile(course.primer), builder: buildPrimer },
  ...course.lessons.map((lesson, i) => ({ file: lessonFile(lesson), builder: () => buildLesson(lesson, i) })),
  ...handsOnLessons().map(lesson => ({ file: handoutFile(lesson), builder: () => buildLessonHandout(lesson) })),
];
}

function buildAbout() {
  const a = content.about;
  const cf = a.cofounder;

  const accomplishments = a.leader.accomplishments.map(acc =>
    `<div class="accomplishment">${escapeHtml(acc)}</div>`
  ).join('\n                    ');

  const highlights = cf.highlights.map(h =>
    `<div class="accomplishment">${escapeHtml(h)}</div>`
  ).join('\n                    ');

  return htmlHead(
    'About Our Wichita Fractional CFO Firm',
    'Make Bold Solutions is a Wichita, Kansas fractional CFO firm co-founded by Lesley and Mark Hazleton — both PricewaterhouseCoopers alumni — led by Lesley Hazleton, CPA, 2023 Wichita Business Journal CFO of the Year.',
    'about.html'
  ) + navigation('about.html') + `

  <div class="section-white page-header">
    <div class="container">
      <div class="max-w-4xl mx-auto">
        <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${escapeHtml(a.hero.label)}</span>
        <h1 class="text-4xl lg-text-6xl font-heading font-bold mb-10 leading-tight">
          ${escapeHtml(a.hero.headingLine1)}<br>${escapeHtml(a.hero.headingLine2)}
        </h1>
        <div class="prose">
          ${a.hero.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n          ')}
        </div>
        <div class="grid grid-3 mt-20" style="gap:3rem">
          ${a.stats.map(s => `
            <div class="text-center">
              <div class="text-5xl font-heading font-bold mb-2">${escapeHtml(s.value)}</div>
              <div class="text-sm font-bold uppercase tracking-widest text-muted">${escapeHtml(s.label)}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  </div>

  <section class="section-muted section">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-12 text-center">Leadership</h2>
      <div class="max-w-4xl mx-auto" style="display:flex;flex-direction:column;gap:2rem">

        <!-- Lesley Hazleton -->
        <div class="section-white" style="padding:2.5rem;border:1px solid var(--border);box-shadow:0 1px 3px rgba(0,0,0,0.08)">
          <div class="flex flex-col md-flex-row gap-10 items-start">
            <div class="flex-shrink-0">
              <img src="contacts/lesley-hazleton.jpg" alt="Lesley Hazleton, CPA" class="leader-avatar">
            </div>
            <div class="flex-grow">
              <h3 style="font-size:1.5rem;font-weight:700;margin-bottom:0.25rem">${escapeHtml(a.leader.name)}</h3>
              <p class="text-primary font-medium text-sm uppercase tracking-wider mb-1">${escapeHtml(a.leader.title)}</p>
              <p class="text-muted text-sm mb-4">${escapeHtml(a.leader.education)}</p>

              <div class="award-badge">
                ${icon('award', 20)}
                <div>
                  <span style="font-size:0.875rem;font-weight:700">${escapeHtml(a.leader.awardTitle)}</span>
                  <span class="text-xs text-muted" style="display:block">${escapeHtml(a.leader.awardDescription)}</span>
                </div>
              </div>

              ${a.leader.bio.map(p => `<p class="text-muted mb-4">${escapeHtml(p)}</p>`).join('\n              ')}

              <h4 style="font-weight:700;font-size:0.875rem;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.75rem;margin-top:1.5rem">Select Accomplishments</h4>
              <div style="display:flex;flex-direction:column;gap:0.5rem">
                ${accomplishments}
              </div>

              <div class="flex flex-wrap gap-4 mt-8">
                <a href="${content.site.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-outline text-sm">View LinkedIn Profile</a>
                <a href="cfo-of-the-year.html" class="btn-outline text-sm">CFO of the Year</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Mark Hazleton -->
        <div class="section-white" style="padding:2.5rem;border:1px solid var(--border);box-shadow:0 1px 3px rgba(0,0,0,0.08)">
          <div class="flex flex-col md-flex-row gap-10 items-start">
            <div class="flex-shrink-0">
              <img src="contacts/mark-hazleton.jpg" alt="Mark Hazleton" class="leader-avatar">
            </div>
            <div class="flex-grow">
              <h3 style="font-size:1.5rem;font-weight:700;margin-bottom:0.25rem">${escapeHtml(cf.name)}</h3>
              <p class="text-primary font-medium text-sm uppercase tracking-wider mb-4">${escapeHtml(cf.title)}</p>

              ${cf.bio.map(p => `<p class="text-muted mb-4">${escapeHtml(p)}</p>`).join('\n              ')}

              <h4 style="font-weight:700;font-size:0.875rem;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.75rem;margin-top:1.5rem">Highlights</h4>
              <div style="display:flex;flex-direction:column;gap:0.5rem">
                ${highlights}
              </div>

              <div class="flex flex-wrap gap-4 mt-8">
                <a href="${escapeAttr(cf.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn-outline text-sm">View LinkedIn Profile</a>
                <a href="${escapeAttr(cf.website)}" target="_blank" rel="noopener noreferrer" class="btn-outline text-sm">${escapeHtml(cf.websiteDisplay)}</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <section class="section-primary section text-center">
    <div class="container">
      <h2 class="text-3xl font-heading font-bold mb-8">${escapeHtml(a.cta.heading)}</h2>
      <p class="text-white-80 max-w-xl mx-auto mb-8">${escapeHtml(a.cta.description)}</p>
      <a href="${a.cta.ctaHref}" class="btn-white">${escapeHtml(a.cta.ctaLabel)}</a>
    </div>
  </section>` + footer() + closePage();
}

function buildCfoOfTheYear() {
  const c = content.cfoOfTheYear;

  const sections = c.article.sections.map(s => `
              <h3 class="text-xl font-heading font-bold mt-10 mb-3">${escapeHtml(s.heading)}</h3>
              ${s.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n              ')}`).join('');

  const quotes = c.quotes.map(q => `
                <div class="quote-box">
                  <p class="text-sm font-bold uppercase tracking-wider text-primary mb-2">${escapeHtml(q.topic)}</p>
                  <p class="text-muted" style="font-style:italic">"${escapeHtml(q.text)}"</p>
                </div>`).join('');

  return htmlHead(
    '2023 Wichita Business Journal CFO of the Year',
    'Lesley Hazleton, CPA of Make Bold Solutions was named the 2023 Wichita Business Journal CFO of the Year — recognized for outstanding financial leadership in Wichita, Kansas.',
    'cfo-of-the-year.html'
  ) + navigation('cfo-of-the-year.html') + `

  <div class="section-dark header-accent page-header">
    <div class="container" style="position:relative;z-index:1">
      <a href="about.html" style="color:rgba(255,255,255,0.6);font-size:0.875rem;font-weight:500;text-transform:uppercase;letter-spacing:0.05em;display:inline-flex;align-items:center;gap:0.5rem;margin-bottom:1.5rem">${icon('arrow-left', 16)} Back to About</a>
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
        <span style="color:var(--primary)">${icon('award', 40)}</span>
        <span class="text-primary font-bold tracking-widest uppercase text-sm">${escapeHtml(c.header.label)}</span>
      </div>
      <h1 class="text-4xl lg-text-6xl font-heading font-bold mb-6">${escapeHtml(c.header.heading)}</h1>
      <p class="text-xl text-white-80 max-w-2xl">${escapeHtml(c.header.description)}</p>
    </div>
  </div>

  <div class="container" style="padding-top:4rem;padding-bottom:5rem">
    <div class="max-w-3xl mx-auto">
      <div class="award-info mb-12">
        ${icon('award', 32)}
        <div>
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem">${escapeHtml(c.awardInfo.title)}</h2>
          ${c.awardInfo.paragraphs.map(p => `<p class="text-muted"${c.awardInfo.paragraphs.indexOf(p) > 0 ? ' style="margin-top:0.75rem"' : ''}>${escapeHtml(p)}</p>`).join('')}
        </div>
      </div>

      <article class="prose">
        <h2 class="text-2xl font-heading font-bold mb-4">${escapeHtml(c.article.introHeading)}</h2>
        <p>${escapeHtml(c.article.introParagraph)}</p>
        ${sections}
      </article>

      <div style="border-top:1px solid var(--border);margin-top:3rem;padding-top:3rem">
        <h3 class="text-xl font-heading font-bold mb-6">In Lesley's Own Words</h3>
        ${quotes}
      </div>

      <div class="flex flex-col sm-flex-row gap-4 mt-12">
        <a href="about.html" class="btn-primary">Learn More About Our Firm</a>
        <a href="contact.html" class="btn-outline">Schedule a Consultation</a>
      </div>
    </div>
  </div>` + footer() + closePage();
}

function buildContact() {
  const c = content.contact;

  const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;

  const profileCards = c.profiles.map(p => `
    <div style="background:#fff;border:1px solid #e5e7eb;border-radius:0.75rem;padding:2rem;display:flex;flex-direction:column;gap:1rem;box-shadow:0 2px 8px rgba(0,0,0,0.06)">
      <div style="display:flex;align-items:center;gap:${p.photo ? '1.25rem' : '0.75rem'}">
        ${p.photo
          ? `<img src="${escapeAttr(p.photo)}" alt="${escapeAttr(p.name)}" class="leader-avatar" style="width:5rem;height:5rem;flex-shrink:0">`
          : `<div style="width:2.5rem;height:2.5rem;background:var(--primary);border-radius:0.5rem;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">
          ${p.type === 'company' ? icon('briefcase', 18) : icon('user', 18)}
        </div>`}
        <div>
          <div style="font-weight:700;font-size:1.0625rem;color:var(--dark)">${escapeHtml(p.name)}</div>
          <div style="font-size:0.8125rem;color:var(--muted-fg);font-weight:500">${escapeHtml(p.title)}</div>
        </div>
      </div>
      <p style="font-size:0.9375rem;color:var(--muted-fg);line-height:1.6;margin:0">${escapeHtml(p.description)}</p>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem">
      <a href="${escapeAttr(p.href)}" target="_blank" rel="noopener noreferrer"
         style="display:inline-flex;align-items:center;gap:0.625rem;background:#0A66C2;color:#fff;font-weight:600;font-size:0.875rem;padding:0.625rem 1.25rem;border-radius:0.375rem;text-decoration:none;transition:opacity 0.2s"
         onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
        ${linkedinIcon}
        ${escapeHtml(p.label)}
      </a>
      ${p.card ? `<a href="${escapeAttr(p.card)}" class="btn-outline text-sm">View Contact Card</a>` : ''}
      </div>
    </div>`).join('\n');

  return htmlHead(
    'Connect with Make Bold Solutions',
    'Start a conversation with Make Bold Solutions on LinkedIn. Connect with Lesley Hazleton, CPA and Mark Hazleton — fractional CFO and financial leadership for growing businesses.',
    'contact.html'
  ) + navigation('contact.html') + `

  <div class="section-dark page-header header-accent">
    <div class="container" style="position:relative;z-index:1">
      <span class="text-primary font-bold tracking-widest uppercase text-sm mb-4" style="display:block">${escapeHtml(c.header.label)}</span>
      <h1 class="text-4xl lg-text-5xl font-heading font-bold mb-6">${escapeHtml(c.header.heading)}</h1>
      <p class="text-white-80 text-lg max-w-2xl">${escapeHtml(c.header.description)}</p>
    </div>
  </div>

  <section class="section">
    <div class="container" style="max-width:52rem">
      <div style="display:grid;grid-template-columns:1fr;gap:1.5rem">
        ${profileCards}
      </div>
      <p style="margin-top:2.5rem;text-align:center;font-size:0.9375rem;color:var(--muted-fg)">
        We look forward to connecting and learning about your business.
      </p>
    </div>
  </section>` + footer() + closePage();
}

function buildNotFound() {
  const nf = content.notFound;
  return htmlHead('Page Not Found', nf.description, '404.html', { robots: 'noindex, follow' }) + navigation('') + `

  <div class="not-found">
    <h1 class="text-4xl font-heading font-bold mb-4">${escapeHtml(nf.heading)}</h1>
    <p class="text-muted text-lg mb-8">${escapeHtml(nf.description)}</p>
    <a href="${nf.ctaHref}" class="btn-primary">${escapeHtml(nf.ctaLabel)}</a>
  </div>` + footer() + closePage();
}

// ─── Digital Business Cards ──────────────────────────────────────────────────

const cards = [
  {
    slug: 'markhazleton',
    name: 'Mark W. Hazleton',
    firstName: 'Mark',
    lastName: 'Hazleton',
    role: 'Owner',
    tagline: 'Solutions architect turning technology into tangible business results.',
    email: 'mark.hazleton@makeboldsolutions.com',
    phone: '+1-972-322-1066',
    phoneDisplay: '+1 972-322-1066',
    personalUrl: 'https://markhazleton.com',
    personalUrlDisplay: 'markhazleton.com',
    linkedin: 'https://www.linkedin.com/in/markhazleton/',
    photo: 'contacts/mark-hazleton.jpg',
    vcf: 'contacts/mark-hazleton.vcf',
  },
  {
    slug: 'lesleyhazleton',
    name: 'Lesley B. Hazleton',
    firstName: 'Lesley',
    lastName: 'Hazleton',
    role: 'Owner',
    tagline: 'Finance executive driving strategic growth, risk management, and operational excellence.',
    email: 'lesley.hazleton@makeboldsolutions.com',
    phone: '+1-972-322-1065',
    phoneDisplay: '+1 972-322-1065',
    personalUrl: 'https://lesleyhazleton.com',
    personalUrlDisplay: 'lesleyhazleton.com',
    linkedin: 'https://www.linkedin.com/in/lesleyhazleton/',
    photo: 'contacts/lesley-hazleton.jpg',
    vcf: 'contacts/lesley-hazleton.vcf',
  },
];

async function generateQrSvg(url) {
  return QRCode.toString(url, {
    type: 'svg',
    margin: 1,
    width: 160,
    errorCorrectionLevel: 'M',
    color: { dark: '#1E1E1E', light: '#FFFFFF' },
  });
}

async function buildCard(person) {
  const cardUrl = `${content.site.url}/${person.slug}/card/`;
  const metaDesc = `Connect with ${person.name}, ${person.role} of Make Bold Solutions.`;
  const qrSvg = await generateQrSvg(cardUrl);
  const schemaJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "name": person.name,
    "jobTitle": person.role,
    "image": `${content.site.url}/${person.photo}`,
    "email": person.email,
    "telephone": person.phone,
    "url": person.personalUrl,
    "sameAs": [person.linkedin, person.personalUrl],
    "worksFor": {
      "@type": "Organization",
      "name": "Make Bold Solutions",
      "url": content.site.url
    }
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1">
  <title>${escapeHtml(person.name)} — ${escapeHtml(person.role)} | Make Bold Solutions</title>
  <meta name="description" content="${escapeAttr(metaDesc)}">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${escapeAttr(cardUrl)}">

  <meta property="og:type" content="profile">
  <meta property="og:url" content="${escapeAttr(cardUrl)}">
  <meta property="og:site_name" content="Make Bold Solutions">
  <meta property="og:title" content="${escapeAttr(person.name)} — ${escapeAttr(person.role)}, Make Bold Solutions">
  <meta property="og:description" content="${escapeAttr(metaDesc)}">
  <meta property="og:image" content="${escapeAttr(content.site.url)}/${escapeAttr(person.photo)}">
  <meta property="og:image:alt" content="${escapeAttr(person.name)}">
  <meta property="og:locale" content="en_US">
  <meta property="profile:first_name" content="${escapeAttr(person.firstName)}">
  <meta property="profile:last_name" content="${escapeAttr(person.lastName)}">

  <meta name="twitter:card" content="summary">
  <meta name="twitter:url" content="${escapeAttr(cardUrl)}">
  <meta name="twitter:title" content="${escapeAttr(person.name)} — ${escapeAttr(person.role)}, Make Bold Solutions">
  <meta name="twitter:description" content="${escapeAttr(metaDesc)}">
  <meta name="twitter:image" content="${escapeAttr(content.site.url)}/${escapeAttr(person.photo)}">

  <script type="application/ld+json">${schemaJson}</script>

  <link rel="icon" type="image/png" href="/favicon.png">
  <meta name="theme-color" content="#982407">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="card-page">
    <div class="card-brand">
      <a href="/" aria-label="Make Bold Solutions home">
        <img src="/logo-nav.svg" alt="Make Bold Solutions" class="card-brand-logo">
      </a>
    </div>

    <div class="card-content">
      <img src="/${person.photo}" alt="${escapeAttr(person.name)}" width="160" height="160" fetchpriority="high" class="card-avatar">

      <h1 class="card-name">${escapeHtml(person.name)}</h1>
      <p class="card-role">${escapeHtml(person.role)}</p>
      <p class="card-org">Make Bold Solutions</p>
      <p class="card-tagline">${escapeHtml(person.tagline)}</p>
      <p class="card-hint">Tap, scan, or save my contact card.</p>

      <div class="card-actions">
        <a href="/${person.vcf}" class="card-cta-primary">${icon('users', 20)}Add to Contacts</a>
        <a href="${escapeAttr(person.linkedin)}" target="_blank" rel="noopener" class="card-cta-secondary">${icon('linkedin', 18)}Connect on LinkedIn</a>
        <button
          type="button"
          data-share-button
          data-share-title="${escapeAttr(person.name)} — Make Bold Solutions"
          data-share-text="${escapeAttr(person.name)}, ${escapeAttr(person.role)} at Make Bold Solutions"
          data-share-url="${escapeAttr(cardUrl)}"
          class="card-cta-tertiary"
        >${icon('external-link', 18)}<span class="card-cta-label">Share Contact</span></button>
      </div>

      <div class="card-qr-box">
        ${qrSvg}
        <p class="card-qr-caption">Scan to save this card</p>
      </div>

      <div class="card-info">
        <a href="mailto:${escapeAttr(person.email)}">${escapeHtml(person.email)}</a>
        <span>${escapeHtml(person.phoneDisplay)}</span>
        <a href="${escapeAttr(person.personalUrl)}" target="_blank" rel="noopener">${escapeHtml(person.personalUrlDisplay)}</a>
      </div>

      <a href="https://makeboldspark.com" target="_blank" rel="noopener" class="card-spark-link">${icon('zap', 14)}Also building Make Bold Spark ↗</a>
    </div>

    <footer class="card-footer">
      &copy; ${new Date().getFullYear()} <a href="/">Make Bold Solutions LLC</a>
    </footer>
  </main>
  <script>
  document.querySelectorAll('[data-share-button]').forEach(function (button) {
    button.addEventListener('click', async function () {
      var label = button.querySelector('.card-cta-label');
      var shareData = {
        title: button.dataset.shareTitle || document.title,
        text: button.dataset.shareText || '',
        url: button.dataset.shareUrl || window.location.href
      };
      if (navigator.share) {
        try { await navigator.share(shareData); return; } catch (e) { return; }
      }
      try {
        await navigator.clipboard.writeText(shareData.url);
        var original = label.textContent;
        label.textContent = 'Link copied!';
        setTimeout(function () { label.textContent = original; }, 2000);
      } catch (e) {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(shareData.title) + '&body=' + encodeURIComponent(shareData.url);
      }
    });
  });
  </script>
</body>
</html>`;
}

// ─── Build All Pages ─────────────────────────────────────────────────────────

const pages = [
  { file: 'index.html', builder: buildHome },
  { file: 'services-cfo.html', builder: buildServicesCfo },
  ...content.servicePages.map(page => ({
    file: `${page.slug}.html`,
    builder: () => buildServicePage(page)
  })),
  { file: 'about.html', builder: buildAbout },
  { file: 'cfo-of-the-year.html', builder: buildCfoOfTheYear },
  { file: 'contact.html', builder: buildContact },
  ...courses.flatMap(coursePages),
  { file: '404.html', builder: buildNotFound },
  ...cards.map(person => ({ file: `${person.slug}/card/index.html`, builder: () => buildCard(person) })),
];

console.log('Building static site...');
for (const page of pages) {
  const html = await page.builder();
  const outPath = join(docsDir, page.file);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf-8');
  console.log(`  ✓ ${page.file}`);
}
console.log(`\nDone! ${pages.length} pages built in docs/`);
