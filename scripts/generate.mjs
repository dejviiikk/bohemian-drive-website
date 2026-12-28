import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import config from "../site.config.mjs";
import { copy } from "../content/copy.mjs";
import { validateRelease, downloadsEnabled } from "./release-policy.mjs";

const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const [news, source, images, release] = await Promise.all(
  [
    "content/news.json",
    "content/source.json",
    "content/images.json",
    "public/release.json",
  ].map(json),
);
validateRelease(release, config);
const canDownload = downloadsEnabled(release, config);
const verifiedInstaller = release.files.find(
  (x) => x.name === config.installerName,
);
const verifiedPortable = release.files.find((x) => x.name.endsWith(".zip"));
const number = (value, lang) =>
  new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB").format(value);
const socialLinks = Object.entries(config.social ?? {}).filter(([key, url]) => {
  if (!url) return false;
  const allowed = {
    youtube: ["www.youtube.com", "youtube.com"],
    instagram: ["www.instagram.com", "instagram.com"],
    tiktok: ["www.tiktok.com", "tiktok.com"],
  };
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" && allowed[key]?.includes(parsed.hostname)
    );
  } catch {
    return false;
  }
});
const socialNames = {
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok",
};

const routes = {
  cs: {
    home: "/",
    about: "/o-hre/",
    download: "/stazeni/",
    news: "/novinky/",
    support: "/podpora/",
    rights: "/prava/",
    privacy: "/soukromi/",
  },
  en: {
    home: "/en/",
    about: "/en/about/",
    download: "/en/download/",
    news: "/en/news/",
    support: "/en/support/",
    rights: "/en/rights/",
    privacy: "/en/privacy/",
  },
};
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
const date = (value, lang) =>
  new Intl.DateTimeFormat(lang === "cs" ? "cs-CZ" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
const mark = `<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 41 18 7M29 41 39 7"/><path class="road-line" d="m20 37 2-7m1-5 2-7m1-5 1-3"/></svg>`;
const arrow =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const windows =
  '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m3 5 8-1v7H3zm10-1 8-1v8h-8zM3 13h8v7l-8-1zm10 0h8v8l-8-1z"/></svg>';
const image = (name, lang, { eager = false, cls = "" } = {}) =>
  `<img class="${cls}" src="/images/${name}.webp" srcset="/images/${name}-640.webp 640w, /images/${name}.webp 1280w" sizes="(max-width: 700px) 100vw, 65vw" width="1280" height="720" alt="${esc(copy[lang].imageNames[name])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const photo = (name, lang, extra = "") =>
  `<figure class="photo ${extra}"><button class="photo-button" data-photo="/images/${name}.webp" data-caption="${esc(copy[lang].imageNames[name])} · ${images[name].version} DEV" aria-label="${esc(copy[lang].enlarge)}: ${esc(copy[lang].imageNames[name])}">${image(name, lang)}<span class="zoom" aria-hidden="true">＋</span></button><figcaption><span>${esc(copy[lang].imageNames[name])}</span><span>${images[name].version} DEV</span></figcaption></figure>`;
const link = (href, label, cls = "") =>
  `<a class="${cls}" href="${href}">${label}</a>`;

function stats(lang) {
  const c = copy[lang];
  const n = (value) =>
    new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB").format(value);
  const s = source.stats;
  return `<div class="stats">${[`${s.regionWidthKm * s.regionHeightKm}<small> km²</small>`, `${n(s.pavedRoadKm)}<small> km</small>`, `${n(s.tracksKm)}<small> km</small>`, `${n(s.footpathsKm)}<small> km</small>`].map((v, i) => `<div><strong>${v}</strong><span>${c.statsLabels[i]}</span></div>`).join("")}</div>`;
}
function newsCard(entry, lang, index) {
  const c = copy[lang];
  return `<a class="news-card" href="${routes[lang].news}#v${entry.version}"><div class="news-card-top"><span>${entry.version} DEV</span><time datetime="${entry.date}">${date(entry.date, lang)}</time></div><h3>${esc(entry.name[lang])}</h3><p>${esc(Object.values(entry.notes[lang]).flat()[0])}</p><span class="text-link">${c.fullEntry}${arrow}</span></a>`;
}
function home(lang) {
  const c = copy[lang],
    r = routes[lang];
  return `<section class="hero"><div class="hero-visual">${image("landscape", lang, { eager: true })}<span class="hero-caption">${c.screenshot} / 0.1.0 DEV</span></div><div class="hero-copy wrap"><p class="hero-byline">${lang === "cs" ? "Hra od Dejvax" : "A game by Dejvax"}</p><h1>BOHEMIAN<br>DRIVE<span class="title-dot">.</span></h1><p class="hero-tagline">${c.tagline}</p><p class="hero-intro">${c.intro}</p><div class="actions">${link(r.download, windows + c.download, "button primary")}${link(r.about, c.explore + arrow, "button secondary")}</div><div class="hero-status"><span class="status-dot"></span><span>${source.version} DEV</span><span>${c.dev}</span><span>Windows x64</span></div>${verifiedInstaller ? `<div class="hero-release"><span>${esc(release.version)} DEV</span><span>${c.published}: ${date(release.publishedAt, lang)}</span><span>${c.installerSize}: ${number(verifiedInstaller.size, lang)} ${c.bytes}</span></div><p class="hero-release-note">${c.releaseNotice}</p>` : ""}</div></section>
  <section class="world-section section wrap"><div class="world-copy"><p class="section-label">Javorovsko</p><h2>${c.homeWorld}</h2><p>${c.worldText}</p><p>${c.districtText.replace("{buildings}", source.stats.javorovBuildings)}</p>${link(r.about, c.worldLink + arrow, "text-link")}</div><div class="world-photo">${photo("village", lang)}<span class="place-tag">Hrádek / Javorovsko</span></div></section>
  <section class="region-strip"><div class="wrap">${stats(lang)}<p class="fine-print">${c.statsNote.replace("{version}", source.version + " DEV")}</p></div></section>
  <section class="section wrap"><div class="section-heading"><div><h2>${c.gameplay}</h2><p>${c.gameplayText}</p></div>${link(r.about + "#gallery", c.gallery + arrow, "text-link")}</div><div class="gallery home-gallery">${photo("forest", lang)}${photo("town", lang)}</div></section>
  <section class="news-section section"><div class="wrap"><div class="section-heading"><div><h2>${c.latest}</h2><p>${c.latestText}</p></div>${link(r.news, c.allNews + arrow, "text-link")}</div><div class="news-grid">${news
    .slice(0, 3)
    .map((n, i) => newsCard(n, lang, i))
    .join("")}</div></div></section>
  <section class="end-section wrap"><div>${mark}<h2>${canDownload ? c.releaseReady : c.endTitle}</h2><p>${canDownload ? `${esc(release.version)} · ${c.published}: ${date(release.publishedAt, lang)}.` : c.endText}</p></div>${link(r.download, (canDownload ? c.download : c.endLink) + arrow, "button secondary")}</section>`;
}
function pageHead(label, heading, intro) {
  return `<div class="page-head wrap"><p class="section-label">${label}</p><h1>${heading}</h1>${intro ? `<p class="page-intro">${intro}</p>` : ""}</div>`;
}
function about(lang) {
  const c = copy[lang];
  return `${pageHead(c.aboutTitle, c.aboutLead, c.aboutIntro)}<div class="wrap wide-picture">${photo("landscape", lang)}<p class="fine-print">${c.prototype}</p></div><section class="section wrap"><div class="feature-grid">${[[c.districtTitle, c.districtText.replace("{buildings}", source.stats.javorovBuildings)], ...c.features].map(([title, text]) => `<article class="feature"><h2>${title}</h2><p>${text}</p></article>`).join("")}</div></section><section class="region-strip"><div class="wrap"><h2>${c.regionTitle}</h2>${stats(lang)}<p class="fine-print">${c.statsNote.replace("{version}", source.version + " DEV")}</p></div></section><section class="section wrap" id="gallery"><div class="section-heading"><div><h2>${c.gallery}</h2><p>${c.gameplayText}</p></div></div><div class="gallery">${["town", "forest", "cockpit", "character", "night", "map"].map((n) => photo(n, lang)).join("")}</div><p class="technology">${c.technology}</p></section>`;
}
function download(lang) {
  const c = copy[lang];
  const installer = verifiedInstaller;
  const number = (value) =>
    new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB").format(value);
  return `${pageHead(c.downloadTitle, c.downloadLead, c.downloadIntro)}<div class="wrap download-layout"><section class="download-panel" aria-labelledby="download-status"><div class="download-platform">${windows}<span>Windows 10 / 11 x64</span></div><h2 id="download-status">${release.available ? esc(release.version) : c.pending}</h2><p>${release.available ? `${release.prerelease ? c.preRelease : c.publicRelease} · ${date(release.publishedAt, lang)}` : c.pendingText}</p><dl class="release-facts"><div><dt>${c.releaseVersion}</dt><dd>${release.available ? esc(release.version) : c.notPublished}</dd></div><div><dt>${c.releaseDate}</dt><dd>${release.available ? date(release.publishedAt, lang) : "—"}</dd></div><div><dt>${c.installerSize}</dt><dd>${installer ? `${number(installer.size)} ${c.bytes}` : "—"}</dd></div></dl>${installer && canDownload ? link(esc(installer.url), windows + c.download, "button primary") : `<button class="button primary" disabled>${windows}${c.download}</button><p class="fine-print">${release.available ? c.rightsPending : c.notAvailable}</p>`}${verifiedPortable && canDownload ? link(esc(verifiedPortable.url), c.portable + arrow, "button secondary portable-download") : ""}<p class="release-notice">${c.releaseNotice}</p><p class="development-line">${c.current}: <strong>${source.version} DEV</strong></p></section><aside class="requirements"><h2>${c.requirements}</h2><p>${c.requirementsText}</p><p>${c.hardware}</p>${link(routes[lang].support, c.supportTitle + arrow, "text-link")}</aside></div><section class="section wrap two-columns"><div><h2>${c.installTitle}</h2><ol class="install-steps">${c.installSteps.map((text) => `<li>${text}</li>`).join("")}</ol>${!release.available ? `<p class="fine-print">${c.installNote}</p>` : ""}</div><div><h2>${c.updatesTitle}</h2><p>${c.updatesText}</p><h2 class="subheading">${c.integrity}</h2>${release.available ? release.files.map((file) => `<div class="verified-file">${canDownload ? `<a href="${esc(file.url)}">${esc(file.name)}</a>` : `<span>${esc(file.name)}</span>`}<p>${number(file.size)} ${c.bytes}</p><p class="hash"><span>SHA-256</span><code>${esc(file.sha256)}</code></p></div>`).join("") + `<p class="fine-print">${c.checked}: ${date(release.verifiedAt, lang)}</p>` : `<p>${c.integrityPending}</p>`}</div></section>`;
}
function updates(lang) {
  const c = copy[lang];
  return `${pageHead(c.newsTitle, c.newsLead, c.newsIntro)}<div class="wrap news-layout"><nav class="version-index" aria-label="${c.newsTitle}"><span>${lang === "cs" ? "Verze" : "Versions"}</span>${news.map((n) => `<a href="#v${n.version}">${n.version}<small>DEV</small></a>`).join("")}</nav><div class="changelog">${news
    .map(
      (entry, i) =>
        `<article class="release-entry" id="v${entry.version}"><header><div class="news-card-top"><span>${entry.version} DEV</span><time datetime="${entry.date}">${date(entry.date, lang)}</time></div><h2>${esc(entry.name[lang])}</h2></header><details ${i < 2 ? "open" : ""}><summary>${c.fullEntry}</summary>${Object.entries(
          entry.notes[lang],
        )
          .filter(([, items]) => items.length)
          .map(
            ([group, items]) =>
              `<h3>${c.noteGroups[group] ?? esc(group)}</h3><ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`,
          )
          .join("")}</details></article>`,
    )
    .join(
      "",
    )}<p><a href="/changelog.txt">${c.sourceArchive}</a></p><p class="fine-print">${lang === "cs" ? "Zdroj: assets/news a CHANGELOG.md hry." : "Source: the game’s assets/news and CHANGELOG.md."} ${c.checked}: ${date(source.checkedAt, lang)}.</p></div></div>`;
}
function support(lang) {
  const c = copy[lang];
  return `${pageHead(c.supportTitle, c.supportLead, c.supportIntro)}<div class="wrap support-layout"><div class="faq-list">${c.faqs.map(([q, a], i) => `<details class="faq" ${i === 0 ? "open" : ""}><summary>${q}<span aria-hidden="true">＋</span></summary><p>${esc(a)}</p></details>`).join("")}</div><aside class="help-panel"><h2>${c.reportTitle}</h2><p>${c.reportText}</p>${link(config.gameIssuesUrl, c.reportLink + arrow, "button secondary")}<p>${link(config.issuesUrl, lang === "cs" ? "Nahlásit chybu webu" : "Report a website bug", "text-link")}</p></aside></div>`;
}
function rights(lang) {
  const c = copy[lang];
  return `${pageHead(c.rightsTitle, c.rightsLead, "")}<div class="wrap prose">${c.rightsParagraphs.map((p) => `<p>${p}</p>`).join("")}<section class="contact-panel"><h2>${c.rightsContact}</h2>${config.rightsEmail ? `<p><a href="mailto:${esc(config.rightsEmail)}">${esc(config.rightsEmail)}</a></p>` : `<p>${c.noEmail}</p>`}${link(config.rightsRequestUrl, c.rightsLink + arrow, "text-link")}${config.rightsPrivateUrl ? `<p>${link(esc(config.rightsPrivateUrl), c.privateContact + arrow, "text-link")}</p>` : !config.rightsEmail ? `<p class="fine-print">${c.noPrivateContact}</p>` : ""}</section><p class="fine-print">${c.copyright}</p></div>`;
}
function privacy(lang) {
  const c = copy[lang];
  return `${pageHead(c.privacyTitle, c.privacyLead, "")}<div class="wrap prose">${c.privacySections.map(([title, text]) => `<section><h2>${title}</h2><p>${text}</p></section>`).join("")}<button class="button secondary" data-clear-language>${c.clearLanguage}</button><p role="status" data-clear-status data-message="${c.cleared}"></p><p><a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a> · <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a></p></div>`;
}
function layout(lang, page, body) {
  const c = copy[lang],
    r = routes[lang],
    other = lang === "cs" ? "en" : "cs";
  const title =
    page === "home" ? c.homeTitle : `${c[page + "Title"]} — Bohemian Drive`;
  const description =
    page === "home"
      ? c.intro
      : (c[page + "Intro"] ??
        (page === "rights"
          ? c.rightsParagraphs[0]
          : page === "privacy"
            ? c.privacySections[0][1]
            : c.intro));
  const canonical = config.siteUrl + r[page];
  const nav = ["home", "about", "download", "news", "support"];
  return `<!doctype html><html lang="${lang}" data-page="${page}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#191d1b"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="cs" href="${config.siteUrl + routes.cs[page]}"><link rel="alternate" hreflang="en" href="${config.siteUrl + routes.en[page]}"><link rel="alternate" hreflang="x-default" href="${config.siteUrl + routes.cs[page]}"><meta property="og:type" content="website"><meta property="og:site_name" content="Bohemian Drive"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${lang === "cs" ? "cs_CZ" : "en_GB"}"><meta property="og:image" content="${config.siteUrl}/images/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Bohemian Drive — ${c.dev}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/barlow-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/src/style.css"><script type="module" src="/src/main.ts"></script></head><body><a class="skip-link" href="#main">${c.skip}</a><header class="site-header"><div class="nav-wrap wrap"><a class="brand" href="${r.home}" aria-label="Bohemian Drive — ${c.nav[0]}">${mark}<span>BOHEMIAN<br>DRIVE</span></a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${c.menu}"><span></span><span></span></button><nav id="main-nav" class="main-nav" aria-label="${lang === "cs" ? "Hlavní navigace" : "Main navigation"}">${nav.map((key, i) => `<a href="${r[key]}"${page === key ? ' aria-current="page"' : ""}>${c.nav[i]}</a>`).join("")}</nav><div class="language-switch" aria-label="${lang === "cs" ? "Jazyk" : "Language"}"><a href="${routes.cs[page]}" lang="cs" hreflang="cs" data-lang="cs"${lang === "cs" ? ' aria-current="true"' : ""}>CZ</a><span>/</span><a href="${routes.en[page]}" lang="en" hreflang="en" data-lang="en"${lang === "en" ? ' aria-current="true"' : ""}>EN</a></div></div></header><main id="main" tabindex="-1">${body}</main><footer class="site-footer"><div class="wrap footer-top"><div><a class="brand" href="${r.home}">${mark}<span>BOHEMIAN<br>DRIVE</span></a><p>${c.footerText}</p>${socialLinks.length ? `<nav class="social-links" aria-label="${c.socialTitle}">${socialLinks.map(([key, url]) => link(esc(url), socialNames[key])).join("")}</nav>` : ""}</div><nav aria-label="${lang === "cs" ? "Další odkazy" : "More links"}">${link(r.rights, c.rightsShort)}${link(r.privacy, c.privacyShort)}${link(config.websiteRepo, "GitHub")}${link(r.support, c.supportTitle)}</nav></div><div class="wrap footer-bottom"><span>© 2026 Dejvax. ${c.madeBy}</span><span>${c.websiteVersion}</span></div></footer><dialog class="lightbox" aria-label="${c.gallery}"><button class="lightbox-close" aria-label="${c.close}">×</button><img width="1280" height="720" alt=""><p></p></dialog></body></html>`;
}
const renderers = {
  home,
  about,
  download,
  news: updates,
  support,
  rights,
  privacy,
};
await mkdir(".generated/src", { recursive: true });
await Promise.all(
  ["style.css", "main.ts"].map((name) =>
    copyFile(`src/${name}`, `.generated/src/${name}`),
  ),
);
for (const lang of ["cs", "en"]) {
  for (const [page, route] of Object.entries(routes[lang])) {
    const path = resolve(".generated", "." + route);
    await mkdir(path, { recursive: true });
    await writeFile(
      `${path}/index.html`,
      layout(lang, page, renderers[page](lang)),
    );
  }
}
await copyFile("content/CHANGELOG.md", "public/changelog.txt");
await writeFile(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`,
);
await writeFile(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${Object.keys(
    routes.cs,
  )
    .flatMap((page) =>
      ["cs", "en"].map(
        (lang) =>
          `<url><loc>${config.siteUrl + routes[lang][page]}</loc>${["cs", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${config.siteUrl + routes[l][page]}"/>`).join("")}</url>`,
      ),
    )
    .join("")}</urlset>\n`,
);
await writeFile(
  "public/404.html",
  `<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 — Bohemian Drive</title><body><h1>404 — Tady cesta končí. / End of the road.</h1><p><a href="/">Zpět na hlavní stránku</a> / <a href="/en/">Back to home</a></p></body></html>`,
);
console.log(
  `Generated 14 pages; game ${source.version} DEV; public download ${release.available ? "verified" : "pending"}.`,
);
