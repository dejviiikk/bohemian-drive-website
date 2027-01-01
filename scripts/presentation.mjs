// Image-led page compositions. Shared navigation, metadata and release checks stay in generate.mjs.
export function sendToPC({ c, r, config, esc }) {
  const url = esc(config.siteUrl + r.download);
  return `<div class="mobile-share" data-send-to-pc data-share-url="${url}" data-share-done="${esc(c.shareDone)}" data-share-cancelled="${esc(c.shareCancelled)}" data-copied="${esc(c.linkCopied)}" data-copy-manually="${esc(c.copyManually)}"><p class="mobile-platform">${c.mobilePlatform}</p><button type="button" class="button primary" data-share-link>${c.sendToPC}</button><button type="button" class="share-copy" data-copy-link>${c.copyLink}</button><p class="share-status" role="status" aria-live="polite" aria-atomic="true"></p><label class="share-manual" hidden>${c.downloadAddress}<input type="url" readonly value="${url}" spellcheck="false" autocomplete="off"></label></div>`;
}

export function homePage(ctx) {
  const {
    c,
    r,
    lang,
    source,
    release,
    canDownload,
    verifiedInstaller,
    image,
    photo,
    link,
    date,
    number,
    news,
    media,
    socialLinks,
    socialNames,
    esc,
    arrow,
  } = ctx;
  const t =
    lang === "cs"
      ? {
          about: "České silnice. Vlastní trasa.",
          intro:
            "Bohemian Drive je nezávislý automobilový simulátor od Dejvax. Projeď smyšlené Javorovsko, vystup z auta a rozhlédni se. Trasu i tempo si vybíráš sám.",
          world: "Kam dneska?",
          city: "Javorov",
          forest: "Lesní cesty",
          drive: "Za volantem",
          see: "Více o hře",
          shots: "Vybrat herní záběr",
          shotLabels: ["Krajina", "Javorov", "Noc"],
          news: "Co přibylo ve hře",
          all: "Celý changelog",
          support: "Potřebuješ s něčím pomoct?",
          help: "Instalace, spuštění, logy a hlášení chyby.",
          watch: "Záběry ze hry",
          prototype: "Vývojový prototyp. Skutečné herní záběry.",
          free: "Nezávislý český simulátor. Zdarma pro Windows 10 / 11 x64.",
        }
      : {
          about: "Czech roads. Your own route.",
          intro:
            "Bohemian Drive is an independent driving simulator by Dejvax. Drive through fictional Javorovsko, leave the car and look around. Choose your own route and pace.",
          world: "Where to today?",
          city: "Javorov",
          forest: "Forest roads",
          drive: "Behind the wheel",
          see: "More about the game",
          shots: "Choose an in-game screenshot",
          shotLabels: ["Countryside", "Javorov", "Night"],
          news: "New in the game",
          all: "Full changelog",
          support: "Need a hand?",
          help: "Installation, launch problems, logs and bug reports.",
          watch: "From the game",
          prototype: "Development prototype. Actual gameplay screenshots.",
          free: "Independent Czech driving simulator. Free for Windows 10 / 11 x64.",
        };
  const primary =
    canDownload && verifiedInstaller
      ? link(esc(verifiedInstaller.url), c.download, "button primary desktop-download")
      : link(r.download, c.download, "button primary desktop-download");
  const portable = ctx.verifiedPortable && canDownload
    ? link(esc(ctx.verifiedPortable.url), c.portable, "mobile-zip") : "";
  const shotNames = ["landscape", "town", "night"];
  return `<section class="hero front-hero">
    <div class="front-scene">${image("landscape", lang, { eager: true, cls: "front-scene-image" })}<div class="front-wordmark"><h1><span>BOHEMIAN</span><span>DRIVE</span></h1></div><div class="front-shot-controls" role="group" aria-label="${t.shots}">${shotNames.map((name, i) => `<button type="button" class="scene-choice" data-scene="${name}" data-scene-alt="${esc(c.imageNames[name])}" data-scene-version="${ctx.images[name].version}" aria-pressed="${i === 0}">${t.shotLabels[i]}</button>`).join("")}</div><p class="front-shot-caption"><span data-scene-caption>${ctx.images.landscape.version} DEV</span> / ${c.screenshot}</p></div>
    <div class="front-launch wrap"><div><p class="front-tagline">${c.tagline}</p><p class="front-platform">${t.free}</p></div><div class="front-download">${sendToPC(ctx)}${primary}${portable}${link(r.download, c.endLink, "front-release-link")}${link(r.download + "#getting-started", c.startLink, "front-start-link")}</div></div>
    <div class="front-release wrap"><span class="hero-status">${release.version.replace(/^v/, "")} DEV</span>${verifiedInstaller ? `<span class="hero-release">${c.published}: ${date(release.publishedAt, lang)} / ${number(verifiedInstaller.size, lang)} ${c.bytes}</span>` : ""}<span>${c.mobilePlatform}</span></div>
  </section>
  <section class="front-intro wrap"><h2>${t.about}</h2><div><p>${c.regionText}</p>${link(r.about, t.see, "text-link")}</div></section>
  <section class="front-places wrap" aria-label="${t.world}"><div class="front-location front-location-town">${photo("town", lang)}<div><h2>${t.city}</h2><p>${c.cityIntro}</p></div></div><div class="front-location front-location-forest">${photo("forest", lang)}<div><h2>${t.forest}</h2><p>${c.countryIntro}</p></div></div><div class="front-location front-location-drive">${photo("cockpit", lang)}<div><h2>${t.drive}</h2><p>${c.carsText}</p></div></div></section>
  <section class="front-activities wrap"><dl>${c.activities.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join("")}</dl><p>${c.prototype}</p></section>
  <section class="front-news"><div class="wrap"><div class="front-section-head"><h2>${t.news}</h2>${link(r.news, t.all, "text-link")}</div><div class="front-news-list">${news
    .slice(0, 3)
    .map(
      (entry, i) =>
        `<a href="${r.news}#v${entry.version}" class="front-news-entry"><span>${entry.version} DEV${ctx.unreleased(entry) ? ` · ${c.unreleased}` : ""}</span><h3>${esc(entry.name[lang])}</h3><time datetime="${entry.date}">${date(entry.date, lang)}</time>${arrow}</a>`,
    )
    .join("")}</div></div></section>
  ${lineupSection(ctx)}
  <section class="front-media wrap"><div class="front-video"><h2>${t.watch}</h2>${media.videos.map((video) => `<a class="front-video-link" href="${esc(video.url)}">${image("landscape", lang)}<span>${c.watchVideo}${arrow}</span></a><p class="front-video-title">${esc(video.title)}</p><p class="fine-print">${c.videoImageNote}</p>`).join("")}</div><div class="front-social"><p>${c.mediaIntro}</p><nav aria-label="${c.socialTitle}">${socialLinks.map(([key, url]) => `<a href="${esc(url)}">${socialNames[key]}${arrow}</a>`).join("")}</nav><div class="front-help"><h2>${t.support}</h2><p>${t.help}</p>${link(r.support, c.supportTitle, "text-link")}</div></div></section>`;
}

const CARS = ["raroh", "postolka", "nerio", "lunak", "bresna", "kane", "orlovec"];

function lineupSection({ c, lang, photo }) {
  return `<section class="front-lineup section wrap" id="cars" aria-labelledby="lineup-title"><div class="section-heading"><h2 id="lineup-title">${c.lineupTitle}</h2><p>${c.lineupIntro}</p></div><div class="lineup">${CARS.map((name) => `<div class="lineup-car">${photo(name, lang)}<p>${c.lineup[name]}</p></div>`).join("")}</div></section>`;
}

export function aboutPage(ctx) {
  const { c, r, lang, source, photo, pageHead, link, stats } = ctx;
  return `${pageHead(c.aboutTitle, c.aboutLead, c.aboutIntro)}<div class="wrap about-opener">${photo("upice", lang)}<p class="fine-print">${c.prototype}</p></div>
  <section class="section wrap about-spread"><div class="about-summary"><h2>${c.cityHeading}</h2><p>${c.worldText}</p><p>${c.districtText.replace("{buildings}", source.stats.javorovBuildings)}</p></div><div class="about-facts"><h2>${c.regionTitle}</h2>${stats(lang)}<p class="fine-print">${c.statsNote.replace("{version}", source.version + " DEV")}</p></div></section>
  <section class="about-driving section"><div class="wrap"><div class="about-driving-heading"><h2>${c.drivingHeading}</h2><p>${c.carsText}</p></div>${photo("cockpit", lang)}<div class="feature-grid">${c.features.map(([title, text]) => `<article class="feature"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
  <section class="section wrap" id="gallery"><div class="section-heading"><h2>${c.gallery}</h2><p>${c.gameplayText}</p></div><div class="gallery">${["police_station", "speed_camera", "parcels", "restaurant", "taxi", "tuning", "station", "train", "zadoli", "winter", "crossing", "town", "upice", "motorway", "shop", "service", "forest", "character", "night", "map"].map((name) => photo(name, lang)).join("")}</div><p class="technology">${c.technology}</p><div class="actions">${link(r.download, c.download, "button primary")}</div></section>`;
}

export function supportPage(ctx) {
  const { c, r, lang, config, pageHead, link, esc } = ctx;
  // The first five questions are about launching, the sixth (logs) is covered by diagnostics, the rest is about the game.
  const faqs = (list, open = false) =>
    list
      .map(
        ([q, a, destination], i) =>
          `<details class="faq" ${open && i === 0 ? "open" : ""}><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}${destination === "gameIssuesUrl" ? " " + link(config.gameIssuesUrl, c.reportLink) : ""}</p></details>`,
      )
      .join("");
  return `${pageHead(c.supportTitle, c.supportLead, c.supportIntro)}<div class="wrap support-guide"><nav class="help-index" aria-label="${c.supportTitle}">${["install", "launch", "controls", "faq", "diagnostics", "report"].map((id, i) => link("#" + id, [c.helpNav[0], c.helpNav[1], c.controlsNav, c.shortFaqNav, c.helpNav[2], c.helpNav[3]][i])).join("")}</nav><div class="help-content">
    <section id="install" class="help-section"><h2>${c.installHelpTitle}</h2><ol class="guide-steps">${c.installHelp.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol>${link(r.download, c.download, "button primary")}<p class="help-note">${c.zipHelp}</p><h3>${c.updatesTitle}</h3><p>${c.updatesHelp}</p></section>
    <section id="launch" class="help-section"><h2>${c.helpNav[1]}</h2><aside class="known-issue"><h3>${c.knownTitle}</h3><p>${c.knownText}</p></aside><div class="faq-list">${faqs(c.faqs.slice(0, 5), true)}</div></section>
    <section id="controls" class="help-section"><h2>${c.controlsTitle}</h2><p>${esc(c.controlsIntro)}</p><ol class="diagnostic-steps">${c.controlsSteps.map((text) => `<li>${esc(text)}</li>`).join("")}</ol>${link("#report", c.reportLink, "text-link")}</section>
    <section id="faq" class="help-section"><h2>${c.shortFaqTitle}</h2><div class="faq-list">${faqs(c.faqs.slice(6))}</div><details class="faq region-faq"><summary>${c.regionQuestion}<span aria-hidden="true">+</span></summary><p>${esc(c.regionText)}</p></details><details class="faq brands-faq"><summary>${c.brandsQuestion}<span aria-hidden="true">+</span></summary><p>${esc(c.brandsText)}</p></details></section>
    <section id="diagnostics" class="help-section"><h2>${c.diagnosticsTitle}</h2><ol class="diagnostic-steps">${c.diagnosticSteps.map((text) => `<li>${esc(text)}</li>`).join("")}</ol><code class="data-path">%APPDATA%\\BohemianDrive</code><p>${c.savesHelp}</p></section>
    <section id="report" class="help-section"><h2>${c.reportLink}</h2><p>${c.reportIntro}</p>${link(config.gameIssuesUrl, c.reportLink, "button secondary")}<h3>${c.suggestionTitle}</h3><p>${c.suggestionText}</p>${link(config.suggestionsUrl, c.suggestionLink, "text-link")}<p class="fine-print">${link(config.issuesUrl, lang === "cs" ? "Problém se samotným webem" : "A problem with this website")} · ${link(r.rights, c.rightsShort)}</p></section>
  </div></div>`;
}
