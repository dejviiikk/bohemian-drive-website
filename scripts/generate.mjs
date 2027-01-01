import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import config from "../site.config.mjs";
import { copy } from "../content/copy.mjs";
import { editorial } from "../content/editorial.mjs";
import { homePage, aboutPage, supportPage, sendToPC } from "./presentation.mjs";
for (const lang of ["cs", "en"]) Object.assign(copy[lang], editorial[lang]);
const media = JSON.parse(await readFile("content/media.json", "utf8"));
import { validateRelease, downloadsEnabled } from "./release-policy.mjs";

const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const [publishedNews, source, images, release] = await Promise.all(
  [
    "content/news.json",
    "content/source.json",
    "content/images.json",
    "public/release.json",
  ].map(json),
);
const candidatePath = process.env.BD_PRIVATE_CANDIDATE;
const candidate = candidatePath ? JSON.parse(await readFile(candidatePath, "utf8")) : null;
if (candidate && (candidate.visibility !== "private" || !/^\d+\.\d+\.\d+$/.test(candidate.entry?.version) || !candidate.entry?.notes?.cs || !candidate.entry?.notes?.en)) {
  throw new Error("Invalid private candidate content");
}
const news = candidate ? [candidate.entry, ...publishedNews.filter((x) => x.version !== candidate.entry.version)] : publishedNews;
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
const mark = `<img class="brand-mark game-logo" src="/game-logo.png" width="48" height="48" alt="" aria-hidden="true">`;
const arrow =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const windows =
  '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m3 5 8-1v7H3zm10-1 8-1v8h-8zM3 13h8v7l-8-1zm10 0h8v8l-8-1z"/></svg>';
const image = (name, lang, { eager = false, cls = "" } = {}) =>
  `<img class="${cls}" src="/images/${name}.webp" srcset="/images/${name}-640.webp 640w, /images/${name}.webp 1280w" sizes="${eager ? "100vw" : "(max-width: 700px) 100vw, 65vw"}" width="1280" height="720" alt="${esc(copy[lang].imageNames[name])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const photo = (name, lang, extra = "") =>
  `<figure class="photo ${extra}"><button class="photo-button" data-photo="/images/${name}.webp" data-caption="${esc(copy[lang].imageNames[name])} · ${images[name].version} DEV" aria-label="${esc(copy[lang].enlarge)}: ${esc(copy[lang].imageNames[name])}">${image(name, lang)}<span class="zoom" aria-hidden="true">＋</span></button><figcaption><span>${esc(copy[lang].imageNames[name])}</span><span>${images[name].version} DEV</span></figcaption></figure>`;
const link = (href, label, cls = "") =>
  `<a class="${cls}" href="${href}">${label}</a>`;

function stats(lang) {
  const c = copy[lang];
  const n = (value) =>
    new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB").format(value);
  const s = source.stats;
  return `<div class="stats">${[`${n(Math.round(s.regionWidthKm * s.regionHeightKm * 10) / 10)}<small> km²</small>`, `${n(s.pavedRoadKm)}<small> km</small>`, `${n(s.tracksKm)}<small> km</small>`, `${n(s.footpathsKm)}<small> km</small>`].map((v, i) => `<div><strong>${v}</strong><span>${c.statsLabels[i]}</span></div>`).join("")}</div>`;
}
// News of a version that players cannot download yet are always marked.
const unreleased = (entry) =>
  entry.version.localeCompare(release.version.replace(/^v/, ""), undefined, {
    numeric: true,
  }) > 0;
function newsCard(entry, lang, index) {
  const c = copy[lang];
  return `<a class="news-card" href="${routes[lang].news}#v${entry.version}"><div class="news-card-top"><span>${entry.version} DEV</span><time datetime="${entry.date}">${date(entry.date, lang)}</time></div><h3>${esc(entry.name[lang])}</h3><p>${esc(Object.values(entry.notes[lang]).flat()[0])}</p><span class="text-link">${c.fullEntry}${arrow}</span></a>`;
}
function context(lang) {
  return {
    c: copy[lang],
    r: routes[lang],
    lang,
    source,
    release,
    canDownload,
    verifiedInstaller,
    verifiedPortable,
    images,
    news,
    media,
    socialLinks,
    socialNames,
    config,
    unreleased,
    image,
    photo,
    link,
    date,
    number,
    esc,
    newsCard,
    arrow,
    stats,
    pageHead,
  };
}
function home(lang) {
  return homePage(context(lang));
}
function pageHead(label, heading, intro) {
  return `<div class="page-head wrap"><h1>${heading}</h1>${intro ? `<p class="page-intro">${intro}</p>` : ""}</div>`;
}
function about(lang) {
  return aboutPage(context(lang));
}
function download(lang) {
  const c = copy[lang];
  const installer = verifiedInstaller;
  const number = (value) =>
    new Intl.NumberFormat(lang === "cs" ? "cs-CZ" : "en-GB").format(value);
  return `${pageHead(c.downloadTitle, c.downloadLead, c.downloadIntro)}<div class="wrap download-layout"><section class="download-panel" aria-labelledby="download-status"><div class="download-platform">${windows}<span>Windows 10 / 11 x64</span></div><h2 id="download-status">${release.available ? esc(release.version) : c.pending}</h2><p>${release.available ? `${release.prerelease ? c.preRelease : c.publicRelease} · ${date(release.publishedAt, lang)}` : c.pendingText}</p><dl class="release-facts"><div><dt>${c.releaseVersion}</dt><dd>${release.available ? esc(release.version) : c.notPublished}</dd></div><div><dt>${c.releaseDate}</dt><dd>${release.available ? date(release.publishedAt, lang) : "—"}</dd></div><div><dt>${c.installerSize}</dt><dd>${installer ? `${number(installer.size)} ${c.bytes}` : "—"}</dd></div></dl>${sendToPC(context(lang))}${installer && canDownload ? link(esc(installer.url), windows + c.download, "button primary desktop-download") : `<button class="button primary desktop-download" disabled>${windows}${c.download}</button><p class="fine-print">${release.available ? c.rightsPending : c.notAvailable}</p>`}${verifiedPortable && canDownload ? link(esc(verifiedPortable.url), c.portable + arrow, "button secondary portable-download") : ""}<p class="release-notice">${c.releaseNotice}</p><p class="development-line">${c.current}: <strong>${source.version} DEV</strong></p></section><aside class="requirements"><h2>${c.requirements}</h2><p>${c.requirementsText}</p><p>${c.hardware}</p>${link(routes[lang].support, c.supportTitle + arrow, "text-link")}</aside></div><section class="section wrap two-columns"><div id="getting-started"><h2>${c.installTitle}</h2><ol class="install-steps">${c.installSteps.map((text) => `<li>${text}</li>`).join("")}</ol>${!release.available ? `<p class="fine-print">${c.installNote}</p>` : ""}<p>${c.zipHelp}</p><p>${c.hashHowTo}</p><pre class="verify-command"><code>Get-FileHash -Algorithm SHA256 .\\BohemianDrive-Setup.exe</code></pre>${installer ? `<p class="hash"><span>SHA-256 · ${esc(installer.name)}</span><code>${esc(installer.sha256)}</code></p>` : ""}${link(config.gameIssuesUrl, c.startReport + arrow, "start-report")}</div><div><h2>${c.updatesTitle}</h2><p>${c.updatesText}</p><h2 class="subheading">${c.integrity}</h2>${release.available ? release.files.map((file) => `<div class="verified-file">${canDownload ? `<a href="${esc(file.url)}">${esc(file.name)}</a>` : `<span>${esc(file.name)}</span>`}<p>${number(file.size)} ${c.bytes}</p><p class="hash"><span>SHA-256</span><code>${esc(file.sha256)}</code></p></div>`).join("") + `<p class="fine-print">${c.checked}: ${date(release.verifiedAt, lang)}</p>` : `<p>${c.integrityPending}</p>`}</div></section>`;
}
function updates(lang) {
  const c = copy[lang];
  return `${pageHead(c.newsTitle, c.newsLead, c.newsIntro)}<div class="wrap news-layout"><nav class="version-index" aria-label="${c.newsTitle}"><span>${lang === "cs" ? "Verze" : "Versions"}</span>${news.map((n) => `<a href="#v${n.version}">${n.version}<small>DEV</small></a>`).join("")}</nav><div class="changelog">${news
    .map(
      (entry, i) =>
        `<article class="release-entry" id="v${entry.version}"><header><div class="news-card-top"><span>${entry.version} DEV${unreleased(entry) ? ` · ${c.unreleased}` : ""}</span><time datetime="${entry.date}">${date(entry.date, lang)}</time></div><h2>${esc(entry.name[lang])}</h2></header><details ${i < 2 ? "open" : ""}><summary>${c.fullEntry}</summary>${Object.entries(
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
    )}<p class="fine-print">${lang === "cs" ? "Zdroj: assets/news hry." : "Source: the game’s assets/news."} ${c.checked}: ${date(source.checkedAt, lang)}.</p></div></div>`;
}
function support(lang) {
  return supportPage(context(lang));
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
  if (candidate) {
    const heading = lang === "cs" ? "NEVEŘEJNÝ NÁHLED" : "PRIVATE PREVIEW";
    const notice = lang === "cs" ? "Tato verze není vydaná. Odkazy ke stažení stále vedou na poslední veřejnou verzi." : "This version is not released. Download links still refer to the latest public release.";
    body = `<aside class="wrap release-notice" aria-label="${heading}"><p><strong>${heading} · ${esc(candidate.entry.version)}</strong></p><p>${notice}</p></aside>` + body;
  }
  const nav = ["home", "about", "download", "news", "support"];
  return `<!doctype html><html lang="${lang}" data-page="${page}" data-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#202321"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="cs" href="${config.siteUrl + routes.cs[page]}"><link rel="alternate" hreflang="en" href="${config.siteUrl + routes.en[page]}"><link rel="alternate" hreflang="x-default" href="${config.siteUrl + routes.cs[page]}"><meta property="og:type" content="website"><meta property="og:site_name" content="Bohemian Drive"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${lang === "cs" ? "cs_CZ" : "en_GB"}"><meta property="og:image" content="${config.siteUrl}/images/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Bohemian Drive — ${c.dev}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/game-icon.ico" type="image/x-icon"><link rel="preload" href="/fonts/barlow-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin><script src="/theme.js"></script><link rel="stylesheet" href="/src/style.css"><script type="module" src="/src/main.ts"></script></head><body><a class="skip-link" href="#main">${c.skip}</a><header class="site-header"><div class="nav-wrap wrap"><a class="brand" href="${r.home}" aria-label="Bohemian Drive — ${c.nav[0]}">${mark}<span>BOHEMIAN DRIVE</span></a><button class="theme-toggle" aria-pressed="true" aria-label="${lang === "cs" ? "Přepnout na světlý režim" : "Switch to light mode"}" data-label-light="${lang === "cs" ? "Přepnout na světlý režim" : "Switch to light mode"}" data-label-dark="${lang === "cs" ? "Přepnout na tmavý režim" : "Switch to dark mode"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg></button><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${c.menu}"><span></span><span></span></button><nav id="main-nav" class="main-nav" aria-label="${lang === "cs" ? "Hlavní navigace" : "Main navigation"}">${nav.map((key, i) => `<a href="${r[key]}"${page === key ? ' aria-current="page"' : ""}>${c.nav[i]}</a>`).join("")}</nav><div class="language-switch" aria-label="${lang === "cs" ? "Jazyk" : "Language"}"><a href="${routes.cs[page]}" lang="cs" hreflang="cs" data-lang="cs"${lang === "cs" ? ' aria-current="true"' : ""}>CZ</a><span>/</span><a href="${routes.en[page]}" lang="en" hreflang="en" data-lang="en"${lang === "en" ? ' aria-current="true"' : ""}>EN</a></div></div></header><main id="main" tabindex="-1">${body}</main><footer class="site-footer"><div class="wrap footer-top"><div><a class="brand" href="${r.home}">${mark}<span>BOHEMIAN DRIVE</span></a><p>${c.footerText}</p>${socialLinks.length ? `<nav class="social-links" aria-label="${c.socialTitle}">${socialLinks.map(([key, url]) => link(esc(url), socialNames[key])).join("")}</nav>` : ""}</div><nav aria-label="${lang === "cs" ? "Další odkazy" : "More links"}">${link(r.rights, c.rightsShort)}${link(r.privacy, c.privacyShort)}${link(config.websiteRepo, "GitHub")}${link(r.support, c.supportTitle)}</nav></div><div class="wrap footer-bottom"><span>© 2026 Dejvax. ${c.madeBy}</span><span>${c.websiteVersion}</span></div></footer><dialog class="lightbox" aria-label="${c.gallery}"><button class="lightbox-close" aria-label="${c.close}">×</button><img width="1280" height="720" alt=""><p></p></dialog></body></html>`;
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
await writeFile("public/theme.js", await readFile("src/theme.ts"));
await mkdir(".generated/src", { recursive: true });
await Promise.all(
  ["style.css", "refresh.css", "main.ts", "share.ts"].map((name) =>
    copyFile(`src/${name}`, `.generated/src/${name}`),
  ),
);
for (const lang of ["cs", "en"]) {
  for (const [page, route] of Object.entries(routes[lang])) {
    const path = resolve(".generated", "." + route);
    await mkdir(path, { recursive: true });
    await writeFile(
      `${path}/index.html`,
      layout(lang, page, renderers[page](lang)).replace(
        '<meta name="robots" content="index,follow">',
        `<meta name="robots" content="${candidate ? "noindex,nofollow" : "index,follow"}">`,
      ),
    );
  }
}
await writeFile(
  "public/robots.txt",
  candidate ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`,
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
