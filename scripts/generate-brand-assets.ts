import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "public", "assets");
const LOGOS_DIR = path.join(ASSETS_DIR, "logos");
const FAVICONS_DIR = path.join(ASSETS_DIR, "favicons");
const SOCIAL_DIR = path.join(ASSETS_DIR, "social");
const ILLUSTRATIONS_DIR = path.join(ASSETS_DIR, "illustrations");
const PROJECTS_DIR = path.join(ASSETS_DIR, "projects");
const CERTIFICATES_DIR = path.join(ASSETS_DIR, "certificates");

function ensureDirs() {
  for (const dir of [
    LOGOS_DIR,
    FAVICONS_DIR,
    SOCIAL_DIR,
    ILLUSTRATIONS_DIR,
    PROJECTS_DIR,
    CERTIFICATES_DIR,
  ]) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function renderSvgToPng(svg: string, width: number): Buffer {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: { loadSystemFonts: true, defaultFontFamily: "Segoe UI" },
  });
  return Buffer.from(resvg.render().asPng());
}

/**
 * Builds a standard Windows/Browser ICO container embedding PNG frames.
 */
function buildIcoFromPngs(frames: { size: number; data: Buffer }[]): Buffer {
  const headerSize = 6;
  const dirEntrySize = 16;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type: ICO
  header.writeUInt16LE(frames.length, 4);

  let offset = headerSize + dirEntrySize * frames.length;
  const entries: Buffer[] = [];
  for (const frame of frames) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(frame.size >= 256 ? 0 : frame.size, 0);
    entry.writeUInt8(frame.size >= 256 ? 0 : frame.size, 1);
    entry.writeUInt8(0, 2); // Palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(frame.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += frame.data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...frames.map((f) => f.data)]);
}

/**
 * Original CS Monogram Mark:
 * Geometric rounded hexagon/shield frame with interlocking C & S paths
 * and precision digital connectivity nodes in #0B1F3A, #2563EB, and #00D4FF.
 */
function csMonogramInner(scale = 1, tx = 0, ty = 0): string {
  return `
  <g transform="translate(${tx}, ${ty}) scale(${scale})">
    <defs>
      <linearGradient id="csoftBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2563EB"/>
        <stop offset="100%" stop-color="#00D4FF"/>
      </linearGradient>
      <linearGradient id="csoftNavyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0B1F3A"/>
        <stop offset="100%" stop-color="#1E3A8A"/>
      </linearGradient>
    </defs>
    <!-- Precision geometric container -->
    <rect x="6" y="6" width="88" height="88" rx="22" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5"/>
    <rect x="12" y="12" width="76" height="76" rx="17" fill="#EFF6FF"/>
    <!-- Subtle circuit grid -->
    <path d="M24 32 H34 M66 68 H76 M50 18 V24 M50 76 V82" stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Outer C letterform -->
    <path d="M58 29 C48 24, 34 26, 28 36 C22 46, 22 54, 28 64 C34 74, 48 76, 58 71"
          fill="none" stroke="url(#csoftNavyGrad)" stroke-width="8.5" stroke-linecap="round"/>
    <!-- Interlocking S / digital flow wave -->
    <path d="M68 36 C64 31, 52 31, 47 37 C42 43, 47 49, 55 50 C63 51, 69 57, 64 64 C59 71, 46 71, 41 66"
          fill="none" stroke="url(#csoftBlueGrad)" stroke-width="7.2" stroke-linecap="round"/>
    <!-- Digital connectivity nodes -->
    <circle cx="60" cy="29" r="4.2" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.5"/>
    <circle cx="69" cy="36" r="4" fill="#00D4FF" stroke="#FFFFFF" stroke-width="1.5"/>
    <circle cx="40" cy="66" r="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.5"/>
  </g>`;
}

function buildLogoAssets() {
  // 1. Icon-only transparent SVG
  const iconOnlySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
  ${csMonogramInner(1, 0, 0)}
</svg>`;

  // 2. CS Monogram badge SVG (rich framed emblem)
  const monogramSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600">
  <rect width="240" height="240" rx="48" fill="#FFFFFF"/>
  <rect x="8" y="8" width="224" height="224" rx="42" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  ${csMonogramInner(1.65, 37.5, 26)}
  <text x="120" y="208" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2.5" fill="#0B1F3A">CSOFT IT</text>
</svg>`;

  // 3. Compact Logo (transparent bg)
  const compactSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 100" width="520" height="200">
  ${csMonogramInner(0.84, 4, 8)}
  <text x="102" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.5" fill="#0B1F3A">CSoft</text>
  <text x="104" y="76" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="2.4" fill="#2563EB">IT SOLUTIONS</text>
</svg>`;

  // 4. Primary Horizontal Logo (transparent bg)
  const horizontalSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 100" width="880" height="200">
  ${csMonogramInner(0.84, 4, 8)}
  <text x="102" y="52" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.6" fill="#0B1F3A">CSoft <tspan fill="#2563EB">IT Solutions</tspan></text>
  <text x="104" y="75" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" letter-spacing="0.6" fill="#64748B">TURNING IDEAS INTO DIGITAL SOLUTIONS</text>
</svg>`;

  // 5. Logo for white background (solid white card with subtle border)
  const whiteBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 132" width="960" height="264">
  <rect width="480" height="132" rx="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  ${csMonogramInner(0.84, 24, 24)}
  <text x="122" y="68" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.6" fill="#0B1F3A">CSoft <tspan fill="#2563EB">IT Solutions</tspan></text>
  <text x="124" y="91" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" letter-spacing="0.6" fill="#64748B">DESIGN. DEVELOP. MANAGE. GROW.</text>
</svg>`;

  // 6. Header logo (tight horizontal lockup)
  const headerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 76" width="640" height="152">
  ${csMonogramInner(0.68, 2, 4)}
  <text x="80" y="40" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" letter-spacing="-0.4" fill="#0B1F3A">CSoft <tspan fill="#2563EB">IT Solutions</tspan></text>
  <text x="81" y="58" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" letter-spacing="1.2" fill="#64748B">DESIGN • DEVELOP • MANAGE • GROW</text>
</svg>`;

  // 7. Social media branding square avatar
  const socialSquareSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024">
  <defs>
    <linearGradient id="socialBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#socialBg)"/>
  <circle cx="256" cy="224" r="168" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>
  ${csMonogramInner(2.35, 138.5, 106.5)}
  <text x="256" y="438" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="800" fill="#0B1F3A">CSoft <tspan fill="#2563EB">IT Solutions</tspan></text>
  <text x="256" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" letter-spacing="1.5" fill="#64748B">DIGITAL SOLUTIONS &amp; SOFTWARE</text>
</svg>`;

  const logoFiles: [string, string, number][] = [
    ["logo-icon-only", iconOnlySvg, 512],
    ["logo-transparent", horizontalSvg, 1200],
    ["logo-primary-horizontal", horizontalSvg, 1200],
    ["logo-white-bg", whiteBgSvg, 1200],
    ["logo-compact", compactSvg, 800],
    ["logo-monogram-cs", monogramSvg, 800],
    ["logo-header", headerSvg, 640],
    ["logo-social-square", socialSquareSvg, 1024],
  ];

  for (const [name, svg, pngWidth] of logoFiles) {
    fs.writeFileSync(path.join(LOGOS_DIR, `${name}.svg`), svg, "utf8");
    fs.writeFileSync(path.join(LOGOS_DIR, `${name}.png`), renderSvgToPng(svg, pngWidth));
  }

  return iconOnlySvg;
}

function buildFaviconPackage(iconSvg: string) {
  // Public root favicon.svg
  fs.writeFileSync(path.join(ROOT, "public", "favicon.svg"), iconSvg, "utf8");

  const sizes = [16, 32, 48, 150, 180, 192, 512];
  const buffers: Record<number, Buffer> = {};
  for (const size of sizes) {
    buffers[size] = renderSvgToPng(iconSvg, size);
  }

  fs.writeFileSync(path.join(FAVICONS_DIR, "favicon-16x16.png"), buffers[16]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "favicon-32x32.png"), buffers[32]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "favicon-48x48.png"), buffers[48]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "browser-icon-150x150.png"), buffers[150]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "apple-touch-icon.png"), buffers[180]);
  fs.writeFileSync(path.join(ROOT, "public", "apple-touch-icon.png"), buffers[180]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "icon-192x192.png"), buffers[192]);
  fs.writeFileSync(path.join(FAVICONS_DIR, "icon-512x512.png"), buffers[512]);

  const icoBuffer = buildIcoFromPngs([
    { size: 16, data: buffers[16] },
    { size: 32, data: buffers[32] },
    { size: 48, data: buffers[48] },
  ]);
  fs.writeFileSync(path.join(ROOT, "public", "favicon.ico"), icoBuffer);
  fs.writeFileSync(path.join(FAVICONS_DIR, "favicon.ico"), icoBuffer);

  const manifest = {
    name: "CSoft IT Solutions",
    short_name: "CSoft IT",
    description: "Turning Ideas into Digital Solutions. Software Development, Web Applications, AI Integration & Digital Solutions by Balwant Kaur Sundarani.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#2563EB",
    icons: [
      { src: "/assets/favicons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/favicons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
  fs.writeFileSync(path.join(ROOT, "public", "site.webmanifest"), JSON.stringify(manifest, null, 2), "utf8");

  const browserConfig = `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="/assets/favicons/browser-icon-150x150.png"/>
      <TileColor>#FFFFFF</TileColor>
    </tile>
  </msapplication>
</browserconfig>
`;
  fs.writeFileSync(path.join(ROOT, "public", "browserconfig.xml"), browserConfig, "utf8");
}

function buildSocialAssets() {
  // LinkedIn Banner 1584x396
  const linkedinBanner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1584 396" width="1584" height="396">
  <defs>
    <linearGradient id="liBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F4F7FA"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="1584" height="396" fill="url(#liBg)"/>
  <!-- Architectural grid -->
  <g stroke="#E2E8F0" stroke-width="1" opacity="0.8">
    <line x1="0" y1="99" x2="1584" y2="99"/>
    <line x1="0" y1="198" x2="1584" y2="198"/>
    <line x1="0" y1="297" x2="1584" y2="297"/>
    <line x1="396" y1="0" x2="396" y2="396"/>
    <line x1="792" y1="0" x2="792" y2="396"/>
    <line x1="1188" y1="0" x2="1188" y2="396"/>
  </g>
  <circle cx="1390" cy="198" r="240" fill="#EFF6FF" stroke="#DBEAFE" stroke-width="2"/>
  <circle cx="1390" cy="198" r="160" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  ${csMonogramInner(1.45, 1317, 125)}
  <rect x="420" y="72" width="210" height="34" rx="17" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
  <text x="525" y="94" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#2563EB">CSOFT IT SOLUTIONS</text>
  <text x="420" y="165" font-family="Segoe UI, Arial, sans-serif" font-size="46" font-weight="800" fill="#0B1F3A">Turning Ideas into Digital Solutions.</text>
  <text x="420" y="218" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#64748B">Balwant Kaur Sundarani  •  System Analyst cum Developer &amp; Senior Software Developer</text>
  <text x="420" y="275" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="#2563EB">DESIGN. DEVELOP. MANAGE. GROW.</text>
  <rect x="420" y="305" width="160" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="500" y="328" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#0B1F3A">Web &amp; .NET / PHP</text>
  <rect x="594" y="305" width="160" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="674" y="328" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#0B1F3A">Database &amp; APIs</text>
  <rect x="768" y="305" width="160" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="848" y="328" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#0B1F3A">AI &amp; Automation</text>
  <rect x="942" y="305" width="180" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="1032" y="328" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#0B1F3A">LMS &amp; Maintenance</text>
</svg>`;

  // 1200x630 Open Graph / Website Preview / Social Share Banner
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="ogBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F4F7FA"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="36" y="36" width="1128" height="10" rx="5" fill="#2563EB"/>
  ${csMonogramInner(1.05, 86, 86)}
  <text x="208" y="130" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="800" fill="#0B1F3A">CSoft <tspan fill="#2563EB">IT Solutions</tspan></text>
  <text x="210" y="162" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" letter-spacing="1.6" fill="#64748B">BALWANT KAUR SUNDARANI</text>

  <text x="90" y="268" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="800" fill="#0B1F3A">Turning Ideas into</text>
  <text x="90" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="800" fill="#2563EB">Digital Solutions.</text>
  <text x="90" y="388" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#64748B">Web Applications • Software Engineering • Databases • AI Integration • LMS</text>

  <!-- Right side abstract software architecture card -->
  <rect x="780" y="210" width="330" height="295" rx="20" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="802" y="234" width="286" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="826" cy="256" r="7" fill="#2563EB"/>
  <circle cx="848" cy="256" r="7" fill="#00D4FF"/>
  <rect x="870" y="249" width="150" height="14" rx="7" fill="#EFF6FF"/>
  <rect x="802" y="294" width="136" height="90" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="820" y="314" width="76" height="10" rx="5" fill="#2563EB"/>
  <rect x="820" y="334" width="100" height="8" rx="4" fill="#CBD5E1"/>
  <rect x="820" y="352" width="84" height="8" rx="4" fill="#CBD5E1"/>
  <rect x="952" y="294" width="136" height="90" rx="12" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
  <rect x="970" y="314" width="76" height="10" rx="5" fill="#0B1F3A"/>
  <rect x="970" y="334" width="100" height="8" rx="4" fill="#93C5FD"/>
  <rect x="970" y="352" width="84" height="8" rx="4" fill="#93C5FD"/>
  <rect x="802" y="398" width="286" height="84" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <path d="M826 456 L870 430 L918 446 L972 418 L1060 436" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="972" cy="418" r="6" fill="#00D4FF" stroke="#2563EB" stroke-width="2"/>

  <rect x="90" y="458" width="440" height="48" rx="12" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
  <text x="310" y="488" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="1.6" fill="#2563EB">DESIGN. DEVELOP. MANAGE. GROW.</text>
</svg>`;

  const brandedCoverSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <rect width="1600" height="900" fill="#FFFFFF"/>
  <rect x="48" y="48" width="1504" height="804" rx="36" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <circle cx="1280" cy="450" r="300" fill="#EFF6FF" stroke="#DBEAFE" stroke-width="2"/>
  ${csMonogramInner(2.2, 1170, 340)}
  <text x="120" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="3" fill="#2563EB">CSOFT IT SOLUTIONS</text>
  <text x="120" y="350" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="800" fill="#0B1F3A">Turning Ideas into</text>
  <text x="120" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="800" fill="#2563EB">Digital Solutions.</text>
  <text x="120" y="520" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" fill="#64748B">Balwant Kaur Sundarani — System Analyst cum Developer</text>
  <text x="120" y="690" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="2.5" fill="#0B1F3A">DESIGN. DEVELOP. MANAGE. GROW.</text>
</svg>`;

  const socialItems: [string, string, number][] = [
    ["linkedin-banner", linkedinBanner, 1584],
    ["og-image", ogSvg, 1200],
    ["social-share-banner", ogSvg, 1200],
    ["website-preview", ogSvg, 1200],
    ["branded-cover", brandedCoverSvg, 1600],
  ];

  for (const [name, svg, width] of socialItems) {
    fs.writeFileSync(path.join(SOCIAL_DIR, `${name}.svg`), svg, "utf8");
    fs.writeFileSync(path.join(SOCIAL_DIR, `${name}.png`), renderSvgToPng(svg, width));
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function makeIllustrationSvg(
  title: string,
  subtitle: string,
  centerMarkup: string
): string {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
  <defs>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="640" height="420" rx="24" fill="url(#cardGrad)" stroke="#E2E8F0" stroke-width="2"/>
  <g stroke="#E2E8F0" stroke-width="1" opacity="0.6">
    <line x1="0" y1="105" x2="640" y2="105"/>
    <line x1="0" y1="210" x2="640" y2="210"/>
    <line x1="0" y1="315" x2="640" y2="315"/>
    <line x1="160" y1="0" x2="160" y2="420"/>
    <line x1="320" y1="0" x2="320" y2="420"/>
    <line x1="480" y1="0" x2="480" y2="420"/>
  </g>
  ${centerMarkup}
  <rect x="32" y="344" width="576" height="52" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="58" cy="370" r="8" fill="#2563EB"/>
  <circle cx="58" cy="370" r="3.5" fill="#00D4FF"/>
  <text x="80" y="368" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0B1F3A">${safeTitle}</text>
  <text x="80" y="385" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="500" fill="#64748B">${safeSubtitle}</text>
</svg>`;
}

function buildIllustrations() {
  // Hero architectural graphic
  const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540" width="720" height="540">
  <rect width="720" height="540" rx="28" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <circle cx="560" cy="140" r="110" fill="#EFF6FF"/>
  <circle cx="160" cy="400" r="95" fill="#EFF6FF"/>
  <!-- Main Application Window -->
  <rect x="52" y="48" width="616" height="390" rx="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="52" y="48" width="616" height="44" rx="20" fill="#F8FAFC"/>
  <line x1="52" y1="92" x2="668" y2="92" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="82" cy="70" r="6" fill="#CBD5E1"/>
  <circle cx="102" cy="70" r="6" fill="#CBD5E1"/>
  <circle cx="122" cy="70" r="6" fill="#2563EB"/>
  <rect x="160" y="61" width="240" height="18" rx="9" fill="#EFF6FF"/>

  <!-- Left Architecture Sidebar -->
  <rect x="76" y="114" width="160" height="298" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="94" y="134" width="124" height="32" rx="8" fill="#2563EB"/>
  <text x="156" y="155" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">System Core</text>
  <rect x="94" y="180" width="124" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="156" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0B1F3A">Web &amp; APIs</text>
  <rect x="94" y="220" width="124" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="156" y="238" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0B1F3A">SQL / Oracle</text>
  <rect x="94" y="260" width="124" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="156" y="278" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0B1F3A">AI Workflows</text>
  <rect x="94" y="300" width="124" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="156" y="318" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0B1F3A">LMS / Moodle</text>

  <!-- Code & Architecture Cards -->
  <rect x="258" y="114" width="386" height="138" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
  <text x="280" y="144" font-family="Consolas, monospace" font-size="13" font-weight="700" fill="#2563EB">// CSoft Digital Architecture</text>
  <text x="280" y="170" font-family="Consolas, monospace" font-size="12.5" fill="#0B1F3A">const stack = ["Next.js", "ASP.NET Core", "PHP"];</text>
  <text x="280" y="194" font-family="Consolas, monospace" font-size="12.5" fill="#0B1F3A">const data  = ["PostgreSQL", "SQL Server", "MySQL"];</text>
  <text x="280" y="218" font-family="Consolas, monospace" font-size="12.5" fill="#2563EB">deploySolution({ security: "strict", theme: "light" });</text>

  <!-- Bottom Nodes -->
  <rect x="258" y="270" width="184" height="142" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="300" cy="312" r="20" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
  <path d="M292 312 L298 318 L310 305" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
  <text x="280" y="356" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0B1F3A">REST APIs &amp; Cloud</text>
  <text x="280" y="378" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#64748B">Scalable Integrations</text>

  <rect x="460" y="270" width="184" height="142" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="502" cy="312" r="20" fill="#EFF6FF" stroke="#00D4FF" stroke-width="2"/>
  <circle cx="502" cy="312" r="7" fill="#2563EB"/>
  <text x="482" y="356" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0B1F3A">AI &amp; Automation</text>
  <text x="482" y="378" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#64748B">Intelligent Workflows</text>

  <!-- Bottom Tagline Bar -->
  <rect x="52" y="458" width="616" height="44" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="360" y="485" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1.8" fill="#2563EB">CSOFT IT SOLUTIONS  •  DESIGN. DEVELOP. MANAGE. GROW.</text>
</svg>`;
  fs.writeFileSync(path.join(ILLUSTRATIONS_DIR, "hero-digital-architecture.svg"), heroSvg, "utf8");
  fs.writeFileSync(path.join(ILLUSTRATIONS_DIR, "hero-digital-architecture.png"), renderSvgToPng(heroSvg, 1080));

  const illustrations: { slug: string; title: string; subtitle: string; body: string }[] = [
    {
      slug: "software-development",
      title: "Software Engineering",
      subtitle: "ASP.NET Core MVC, C#, PHP & Enterprise Architecture",
      body: `
        <rect x="110" y="54" width="420" height="256" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="110" y="54" width="420" height="38" rx="18" fill="#F8FAFC"/>
        <circle cx="138" cy="73" r="5" fill="#CBD5E1"/><circle cx="156" cy="73" r="5" fill="#CBD5E1"/><circle cx="174" cy="73" r="5" fill="#2563EB"/>
        <path d="M210 155 L176 185 L210 215" fill="none" stroke="#2563EB" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M265 155 L299 185 L265 215" fill="none" stroke="#00D4FF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="248" y1="148" x2="226" y2="222" stroke="#0B1F3A" stroke-width="6" stroke-linecap="round"/>
        <rect x="334" y="132" width="166" height="20" rx="6" fill="#EFF6FF"/>
        <rect x="334" y="166" width="136" height="14" rx="5" fill="#E2E8F0"/>
        <rect x="334" y="192" width="152" height="14" rx="5" fill="#E2E8F0"/>
        <rect x="334" y="218" width="110" height="14" rx="5" fill="#BFDBFE"/>
      `,
    },
    {
      slug: "web-development",
      title: "Modern Web Development",
      subtitle: "Responsive Websites, Portals & Custom Web Applications",
      body: `
        <rect x="86" y="48" width="400" height="260" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="108" y="84" width="356" height="92" rx="12" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="108" y="194" width="168" height="90" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="296" y="194" width="168" height="90" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="432" y="112" width="124" height="204" rx="18" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
        <rect x="450" y="138" width="88" height="62" rx="8" fill="#EFF6FF"/>
        <rect x="450" y="214" width="88" height="12" rx="6" fill="#0B1F3A"/>
        <rect x="450" y="236" width="66" height="10" rx="5" fill="#CBD5E1"/>
        <rect x="450" y="264" width="88" height="28" rx="8" fill="#2563EB"/>
      `,
    },
    {
      slug: "database-systems",
      title: "Database Solutions",
      subtitle: "PostgreSQL, Microsoft SQL Server, MySQL & Oracle",
      body: `
        <g transform="translate(210, 52)">
          <ellipse cx="110" cy="36" rx="96" ry="28" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
          <path d="M14 36 V100 C14 116, 206 116, 206 100 V36" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
          <ellipse cx="110" cy="100" rx="96" ry="26" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
          <path d="M14 100 V164 C14 180, 206 180, 206 164 V100" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
          <ellipse cx="110" cy="164" rx="96" ry="26" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
          <path d="M14 164 V228 C14 244, 206 244, 206 228 V164" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
          <circle cx="172" cy="72" r="7" fill="#00D4FF"/>
          <circle cx="172" cy="136" r="7" fill="#2563EB"/>
          <circle cx="172" cy="200" r="7" fill="#00D4FF"/>
        </g>
      `,
    },
    {
      slug: "ai-integration",
      title: "AI & Intelligent Systems",
      subtitle: "OpenAI API Integration, Assistants & Smart Workflows",
      body: `
        <circle cx="320" cy="182" r="96" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="320" cy="182" r="58" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
        <circle cx="320" cy="182" r="18" fill="#2563EB"/>
        <line x1="320" y1="86" x2="320" y2="124" stroke="#00D4FF" stroke-width="3"/>
        <line x1="320" y1="240" x2="320" y2="278" stroke="#00D4FF" stroke-width="3"/>
        <line x1="224" y1="182" x2="262" y2="182" stroke="#2563EB" stroke-width="3"/>
        <line x1="378" y1="182" x2="416" y2="182" stroke="#2563EB" stroke-width="3"/>
        <circle cx="204" cy="120" r="18" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
        <circle cx="436" cy="120" r="18" fill="#FFFFFF" stroke="#00D4FF" stroke-width="2"/>
        <circle cx="204" cy="244" r="18" fill="#FFFFFF" stroke="#00D4FF" stroke-width="2"/>
        <circle cx="436" cy="244" r="18" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
        <line x1="220" y1="130" x2="274" y2="156" stroke="#93C5FD" stroke-width="2"/>
        <line x1="420" y1="130" x2="366" y2="156" stroke="#93C5FD" stroke-width="2"/>
        <line x1="220" y1="234" x2="274" y2="208" stroke="#93C5FD" stroke-width="2"/>
        <line x1="420" y1="234" x2="366" y2="208" stroke="#93C5FD" stroke-width="2"/>
      `,
    },
    {
      slug: "automation",
      title: "Workflow Automation",
      subtitle: "CRM Automation, Messaging & Business Processes",
      body: `
        <rect x="86" y="136" width="120" height="88" rx="16" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
        <rect x="260" y="96" width="120" height="88" rx="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
        <rect x="260" y="208" width="120" height="88" rx="16" fill="#FFFFFF" stroke="#00D4FF" stroke-width="2.5"/>
        <rect x="434" y="136" width="120" height="88" rx="16" fill="#0B1F3A"/>
        <path d="M206 180 H232 V140 H260 M232 180 V252 H260 M380 140 H408 V180 H434 M380 252 H408 V180" fill="none" stroke="#2563EB" stroke-width="3"/>
        <text x="146" y="185" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0B1F3A">Trigger</text>
        <text x="320" y="145" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#2563EB">Process</text>
        <text x="320" y="257" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0B1F3A">Validate</text>
        <text x="494" y="185" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">Deliver</text>
      `,
    },
    {
      slug: "mobile-development",
      title: "Mobile App Development",
      subtitle: "Android, Flutter, Dart & Cross-Platform Xamarin",
      body: `
        <rect x="234" y="42" width="172" height="278" rx="26" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="3"/>
        <rect x="286" y="56" width="68" height="8" rx="4" fill="#E2E8F0"/>
        <rect x="252" y="78" width="136" height="72" rx="12" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="252" y="164" width="62" height="62" rx="12" fill="#2563EB"/>
        <rect x="326" y="164" width="62" height="62" rx="12" fill="#F4F7FA" stroke="#E2E8F0"/>
        <rect x="252" y="240" width="136" height="54" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <circle cx="283" cy="195" r="14" fill="#00D4FF"/>
      `,
    },
    {
      slug: "lms-platforms",
      title: "LMS & Moodle Platforms",
      subtitle: "Academic Course Delivery, Configuration & Support",
      body: `
        <rect x="92" y="56" width="456" height="252" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="92" y="56" width="456" height="48" rx="18" fill="#EFF6FF"/>
        <text x="120" y="86" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#2563EB">Academic Learning Portal</text>
        <rect x="116" y="122" width="196" height="74" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="328" y="122" width="196" height="74" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="116" y="210" width="196" height="74" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="328" y="210" width="196" height="74" rx="12" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="134" y="140" width="90" height="10" rx="5" fill="#2563EB"/>
        <rect x="346" y="140" width="90" height="10" rx="5" fill="#0B1F3A"/>
        <rect x="134" y="228" width="90" height="10" rx="5" fill="#0B1F3A"/>
        <rect x="346" y="228" width="90" height="10" rx="5" fill="#2563EB"/>
      `,
    },
    {
      slug: "website-management",
      title: "Website Management & Care",
      subtitle: "Updates, Backups, Security, Monitoring & Support",
      body: `
        <path d="M320 56 L432 100 V184 C432 248, 384 294, 320 314 C256 294, 208 248, 208 184 V100 Z"
              fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
        <path d="M320 78 L410 114 V182 C410 234, 372 272, 320 290 C268 272, 230 234, 230 182 V114 Z"
              fill="#EFF6FF"/>
        <path d="M282 184 L308 210 L362 152" fill="none" stroke="#2563EB" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      `,
    },
    {
      slug: "cloud-hosting",
      title: "Hosting & Deployment",
      subtitle: "Server Configuration, Domains, SSL & Migration",
      body: `
        <path d="M210 248 H442 C476 248, 502 224, 502 192 C502 162, 480 138, 448 136 C438 92, 398 62, 350 62 C300 62, 258 94, 248 140 C210 144, 180 172, 180 206 C180 230, 194 248, 210 248 Z"
              fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
        <rect x="234" y="170" width="172" height="36" rx="10" fill="#EFF6FF" stroke="#BFDBFE"/>
        <circle cx="260" cy="188" r="6" fill="#00D4FF"/>
        <circle cx="280" cy="188" r="6" fill="#2563EB"/>
        <rect x="300" y="182" width="84" height="12" rx="6" fill="#2563EB"/>
        <line x1="320" y1="248" x2="320" y2="296" stroke="#2563EB" stroke-width="3"/>
        <circle cx="320" cy="304" r="10" fill="#00D4FF" stroke="#2563EB" stroke-width="2"/>
      `,
    },
    {
      slug: "api-integration",
      title: "API Development & Integration",
      subtitle: "REST APIs, Web Services & Third-Party Connectors",
      body: `
        <rect x="96" y="128" width="128" height="108" rx="18" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="2.5"/>
        <rect x="416" y="128" width="128" height="108" rx="18" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
        <circle cx="320" cy="182" r="46" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
        <text x="320" y="188" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#2563EB">REST</text>
        <line x1="224" y1="182" x2="274" y2="182" stroke="#00D4FF" stroke-width="4"/>
        <line x1="366" y1="182" x2="416" y2="182" stroke="#2563EB" stroke-width="4"/>
        <text x="160" y="187" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0B1F3A">Client App</text>
        <text x="480" y="187" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#2563EB">Backend</text>
      `,
    },
  ];

  for (const item of illustrations) {
    const svg = makeIllustrationSvg(item.title, item.subtitle, item.body);
    fs.writeFileSync(path.join(ILLUSTRATIONS_DIR, `${item.slug}.svg`), svg, "utf8");
    fs.writeFileSync(path.join(ILLUSTRATIONS_DIR, `${item.slug}.png`), renderSvgToPng(svg, 960));
  }
}

function buildProjectAndCertificatePlaceholders() {
  // LearningPlex illustrative interface mockup (clearly labeled non-fabricated wireframe)
  const learningplexSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" width="1200" height="720">
  <rect width="1200" height="720" rx="24" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <!-- Desktop Browser Mockup -->
  <rect x="44" y="44" width="840" height="580" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="44" y="44" width="840" height="46" rx="18" fill="#F8FAFC"/>
  <line x1="44" y1="90" x2="884" y2="90" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="76" cy="67" r="6" fill="#CBD5E1"/><circle cx="96" cy="67" r="6" fill="#CBD5E1"/><circle cx="116" cy="67" r="6" fill="#2563EB"/>
  <rect x="152" y="57" width="440" height="20" rx="10" fill="#EFF6FF"/>
  <text x="172" y="71" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#2563EB">learningplex.gsfcuniversity.in — Illustrative LMS Architecture Preview</text>
  <!-- LMS Header -->
  <rect x="72" y="112" width="784" height="74" rx="14" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="100" y="146" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#0B1F3A">LearningPlex — GSFC University LMS</text>
  <text x="100" y="170" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="500" fill="#64748B">Moodle-Based Digital Learning Environment  •  Illustrative Preview (Upload Official Screenshots in CMS)</text>
  <!-- Course Cards -->
  <rect x="72" y="206" width="246" height="176" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="90" y="224" width="210" height="56" rx="10" fill="#EFF6FF"/>
  <rect x="90" y="294" width="160" height="12" rx="6" fill="#0B1F3A"/>
  <rect x="90" y="316" width="196" height="10" rx="5" fill="#CBD5E1"/>
  <rect x="90" y="336" width="140" height="10" rx="5" fill="#CBD5E1"/>

  <rect x="341" y="206" width="246" height="176" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="359" y="224" width="210" height="56" rx="10" fill="#EFF6FF"/>
  <rect x="359" y="294" width="160" height="12" rx="6" fill="#2563EB"/>
  <rect x="359" y="316" width="196" height="10" rx="5" fill="#CBD5E1"/>
  <rect x="359" y="336" width="140" height="10" rx="5" fill="#CBD5E1"/>

  <rect x="610" y="206" width="246" height="176" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="628" y="224" width="210" height="56" rx="10" fill="#EFF6FF"/>
  <rect x="628" y="294" width="160" height="12" rx="6" fill="#0B1F3A"/>
  <rect x="628" y="316" width="196" height="10" rx="5" fill="#CBD5E1"/>
  <rect x="628" y="336" width="140" height="10" rx="5" fill="#CBD5E1"/>

  <rect x="72" y="402" width="784" height="196" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="100" y="438" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#0B1F3A">Academic Delivery &amp; Technical Coordination</text>
  <rect x="100" y="458" width="350" height="12" rx="6" fill="#CBD5E1"/>
  <rect x="100" y="482" width="490" height="12" rx="6" fill="#CBD5E1"/>
  <rect x="100" y="506" width="410" height="12" rx="6" fill="#CBD5E1"/>

  <!-- Mobile LMS Preview -->
  <rect x="916" y="130" width="240" height="494" rx="34" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="4"/>
  <rect x="992" y="150" width="88" height="10" rx="5" fill="#E2E8F0"/>
  <rect x="938" y="180" width="196" height="84" rx="14" fill="#2563EB"/>
  <text x="956" y="216" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">LearningPlex</text>
  <text x="956" y="238" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#DBEAFE">Responsive Mobile View</text>
  <rect x="938" y="282" width="196" height="86" rx="12" fill="#EFF6FF" stroke="#BFDBFE"/>
  <rect x="938" y="384" width="196" height="86" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <rect x="938" y="486" width="196" height="86" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>

  <text x="600" y="675" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#64748B">ILLUSTRATIVE SYSTEM MOCKUP — OFFICIAL SCREENSHOTS CAN BE UPLOADED VIA MASTER ADMIN CMS</text>
</svg>`;

  const shabdPlaceholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <rect width="960" height="540" rx="22" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="48" y="48" width="864" height="444" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="84" y="84" width="220" height="32" rx="16" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="194" y="105" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#2563EB">PROJECT VISUAL PLACEHOLDER</text>
  <text x="84" y="172" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#0B1F3A">Shabd Power</text>
  <text x="84" y="206" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="500" fill="#64748B">Online News &amp; Digital Publishing Platform</text>
  <rect x="84" y="246" width="380" height="196" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <rect x="488" y="246" width="388" height="90" rx="14" fill="#EFF6FF" stroke="#BFDBFE"/>
  <rect x="488" y="352" width="388" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="480" y="476" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#64748B">Placeholder visual — upload genuine project screenshots in CMS</text>
</svg>`;

  const dmsPlaceholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <rect width="960" height="540" rx="22" fill="#F4F7FA" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="48" y="48" width="864" height="444" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="84" y="84" width="220" height="32" rx="16" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="194" y="105" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#2563EB">PROJECT VISUAL PLACEHOLDER</text>
  <text x="84" y="172" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#0B1F3A">Document Management System</text>
  <text x="84" y="206" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="500" fill="#64748B">Digital Document Workflow &amp; Structured Archival Solution</text>
  <rect x="84" y="246" width="246" height="196" rx="14" fill="#EFF6FF" stroke="#BFDBFE"/>
  <rect x="354" y="246" width="246" height="196" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <rect x="624" y="246" width="252" height="196" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="480" y="476" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#64748B">Placeholder visual — upload genuine project screenshots in CMS</text>
</svg>`;

  // Clearly labeled non-fabricated certificate placeholder (NO fake seal, signature, or fabricated certificate image)
  const certPlaceholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" width="960" height="640">
  <rect width="960" height="640" rx="24" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="10 8"/>
  <rect x="48" y="48" width="864" height="544" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="330" y="110" width="300" height="36" rx="18" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="480" y="133" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#2563EB">CERTIFICATE PLACEHOLDER</text>
  <text x="480" y="230" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#0B1F3A">Certificate of Appreciation</text>
  <text x="480" y="272" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#2563EB">LearningPlex LMS Development &amp; Launch</text>
  <text x="480" y="328" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="500" fill="#64748B">Issuing Organization: GSFC University  •  Date: September 3, 2026</text>
  <rect x="180" y="380" width="600" height="112" rx="14" fill="#F4F7FA" stroke="#E2E8F0"/>
  <text x="480" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0B1F3A">Official Certificate Scan Not Yet Uploaded</text>
  <text x="480" y="456" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" fill="#64748B">Master Admin can upload and publish the authentic certificate image from /admin/certificates</text>
</svg>`;

  const files: [string, string, string, number][] = [
    [PROJECTS_DIR, "learningplex-showcase", learningplexSvg, 1200],
    [PROJECTS_DIR, "shabd-power-placeholder", shabdPlaceholderSvg, 960],
    [PROJECTS_DIR, "document-management-placeholder", dmsPlaceholderSvg, 960],
    [CERTIFICATES_DIR, "learningplex-certificate-placeholder", certPlaceholderSvg, 960],
  ];

  for (const [dir, name, svg, width] of files) {
    fs.writeFileSync(path.join(dir, `${name}.svg`), svg, "utf8");
    fs.writeFileSync(path.join(dir, `${name}.png`), renderSvgToPng(svg, width));
  }
}

async function main() {
  ensureDirs();
  const iconSvg = buildLogoAssets();
  buildFaviconPackage(iconSvg);
  buildSocialAssets();
  buildIllustrations();
  buildProjectAndCertificatePlaceholders();
  console.log("Successfully generated CSoft IT Solutions complete branding kit and assets.");
}

main().catch((err) => {
  console.error("Failed to generate brand assets:", err);
  process.exit(1);
});
