// Image-led page compositions. Shared navigation, metadata and release checks stay in generate.mjs.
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
      ? link(esc(verifiedInstaller.url), c.download, "button primary")
      : link(r.download, c.download, "button primary");
  const shotNames = ["landscape", "town", "night"];
  return `<section class="hero front-hero">
    <div class="front-scene">${image("landscape", lang, { eager: true, cls: "front-scene-image" })}<div class="front-wordmark"><h1><span>BOHEMIAN</span><span>DRIVE</span></h1></div><div class="front-shot-controls" role="group" aria-label="${t.shots}">${shotNames.map((name, i) => `<button type="button" class="scene-choice" data-scene="${name}" data-scene-alt="${esc(c.imageNames[name])}" data-scene-version="${ctx.images[name].version}" aria-pressed="${i === 0}">${t.shotLabels[i]}</button>`).join("")}</div><p class="front-shot-caption"><span data-scene-caption>${ctx.images.landscape.version} DEV</span> / ${c.screenshot}</p></div>
    <div class="front-launch wrap"><div><p class="front-tagline">${c.tagline}</p><p class="front-platform">${t.free}</p></div><div class="front-download">${primary}${link(r.download, c.endLink, "front-release-link")}</div></div>
    <div class="front-release wrap"><span class="hero-status">${source.version} DEV</span>${verifiedInstaller ? `<span class="hero-release">${c.published}: ${date(release.publishedAt, lang)} / ${number(verifiedInstaller.size, lang)} ${c.bytes}</span>` : ""}<span>${c.mobilePlatform}</span></div>
  </section>
  <section class="front-intro wrap"><h2>${t.about}</h2><div><p>${c.regionText}</p>${link(r.about, t.see, "text-link")}</div></section>
  <section class="front-places wrap" aria-label="${t.world}"><div class="front-location front-location-town">${photo("town", lang)}<div><h2>${t.city}</h2><p>${c.cityIntro}</p></div></div><div class="front-location front-location-forest">${photo("forest", lang)}<div><h2>${t.forest}</h2><p>${c.countryIntro}</p></div></div><div class="front-location front-location-drive">${photo("cockpit", lang)}<div><h2>${t.drive}</h2><p>${c.carsText}</p></div></div></section>
  <section class="front-activities wrap"><dl>${c.activities.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join("")}</dl><p>${c.prototype}</p></section>
  <section class="front-news"><div class="wrap"><div class="front-section-head"><h2>${t.news}</h2>${link(r.news, t.all, "text-link")}</div><div class="front-news-list">${news
    .slice(0, 3)
    .map(
      (entry, i) =>
        `<a href="${r.news}#v${entry.version}" class="front-news-entry"><span>${entry.version} DEV</span><h3>${esc(entry.name[lang])}</h3><time datetime="${entry.date}">${date(entry.date, lang)}</time>${arrow}</a>`,
    )
    .join("")}</div></div></section>
  ${comparisonSection(ctx)}
  <section class="front-media wrap"><div class="front-video"><h2>${t.watch}</h2>${media.videos.map((video) => `<a class="front-video-link" href="${esc(video.url)}">${image("landscape", lang)}<span>${c.watchVideo}${arrow}</span></a><p class="front-video-title">${esc(video.title)}</p><p class="fine-print">${c.videoImageNote}</p>`).join("")}</div><div class="front-social"><p>${c.mediaIntro}</p><nav aria-label="${c.socialTitle}">${socialLinks.map(([key, url]) => `<a href="${esc(url)}">${socialNames[key]}${arrow}</a>`).join("")}</nav><div class="front-help"><h2>${t.support}</h2><p>${t.help}</p>${link(r.support, c.supportTitle, "text-link")}</div></div></section>`;
}

function comparisonSection({ c, comparisons, esc }) {
  const versions = `${comparisons.beforeVersion} → ${comparisons.afterVersion} DEV`;
  const figure = (file) => {
    const caption = c.comparisonLabels[file.id];
    const alt = `${c.comparisonIntro} ${caption}`;
    return `<figure class="photo comparison-photo"><button class="photo-button" data-photo="${file.url}" data-caption="${esc(caption)} · ${versions}" aria-label="${esc(c.enlarge)}: ${esc(caption)}"><img src="${file.url}" width="${file.width}" height="${file.height}" loading="lazy" decoding="async" alt="${esc(alt)}"><span class="zoom" aria-hidden="true">＋</span></button><figcaption><span>${esc(caption)}</span><span>${versions} · <a href="${file.url}">${c.comparisonOriginal}</a></span></figcaption></figure>`;
  };
  return `<section class="front-comparisons section wrap" id="graphics-comparison" aria-labelledby="comparison-title"><div class="section-heading"><h2 id="comparison-title">${c.comparisonTitle}</h2><p>${c.comparisonIntro}</p></div><div class="comparison-list">${comparisons.files.slice(0, 2).map(figure).join("")}</div><details class="comparison-more"><summary>${c.comparisonMore}</summary><div class="comparison-list">${comparisons.files.slice(2).map(figure).join("")}</div></details><p class="fine-print">${c.comparisonConditions}</p></section>`;
}

export function aboutPage(ctx) {
  const { c, r, lang, source, photo, pageHead, link, stats } = ctx;
  return `${pageHead(c.aboutTitle, c.aboutLead, c.aboutIntro)}<div class="wrap about-opener">${photo("village", lang)}<p class="fine-print">${c.prototype}</p></div>
  <section class="section wrap about-spread"><div class="about-summary"><h2>${c.cityHeading}</h2><p>${c.worldText}</p><p>${c.districtText.replace("{buildings}", source.stats.javorovBuildings)}</p></div><div class="about-facts"><h2>${c.regionTitle}</h2>${stats(lang)}<p class="fine-print">${c.statsNote.replace("{version}", source.version + " DEV")}</p></div></section>
  <section class="about-driving section"><div class="wrap"><div class="about-driving-heading"><h2>${c.drivingHeading}</h2><p>${c.carsText}</p></div>${photo("cockpit", lang)}<div class="feature-grid">${c.features.map(([title, text]) => `<article class="feature"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
  <section class="section wrap" id="gallery"><div class="section-heading"><h2>${c.gallery}</h2><p>${c.gameplayText}</p></div><div class="gallery">${["town", "forest", "character", "night", "map", "landscape"].map((name) => photo(name, lang)).join("")}</div><p class="technology">${c.technology}</p><div class="actions">${link(r.download, c.download, "button primary")}</div></section>`;
}

export function supportPage(ctx) {
  const { c, r, lang, config, pageHead, link, esc } = ctx;
  return `${pageHead(c.supportTitle, c.supportLead, c.supportIntro)}<div class="wrap support-guide"><nav class="help-index" aria-label="${c.supportTitle}">${["install", "launch", "diagnostics", "report"].map((id, i) => link("#" + id, c.helpNav[i])).join("")}</nav><div class="help-content">
    <section id="install" class="help-section"><h2>${c.installHelpTitle}</h2><ol class="guide-steps">${c.installHelp.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol>${link(r.download, c.download, "button primary")}<p class="help-note">${c.zipHelp}</p><h3>${c.updatesTitle}</h3><p>${c.updatesHelp}</p></section>
    <section id="launch" class="help-section"><h2>${c.helpNav[1]}</h2><aside class="known-issue"><h3>${c.knownTitle}</h3><p>${c.knownText}</p></aside><div class="faq-list">${c.faqs
      .slice(0, 5)
      .map(
        ([q, a], i) =>
          `<details class="faq" ${i === 0 ? "open" : ""}><summary>${q}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`,
      )
      .join("")}</div><details class="faq region-faq"><summary>${c.regionQuestion}<span aria-hidden="true">+</span></summary><p>${esc(c.regionText)}</p></details></section>
    <section id="diagnostics" class="help-section"><h2>${c.diagnosticsTitle}</h2><ol class="diagnostic-steps">${c.diagnosticSteps.map((text) => `<li>${esc(text)}</li>`).join("")}</ol><code class="data-path">%APPDATA%\\BohemianDrive</code><p>${c.savesHelp}</p></section>
    <section id="report" class="help-section"><h2>${c.reportLink}</h2><p>${c.reportIntro}</p>${link(config.gameIssuesUrl, c.reportLink, "button secondary")}<h3>${c.suggestionTitle}</h3><p>${c.suggestionText}</p>${link(config.suggestionsUrl, c.suggestionLink, "text-link")}<p class="fine-print">${link(config.issuesUrl, lang === "cs" ? "Problém se samotným webem" : "A problem with this website")} · ${link(r.rights, c.rightsShort)}</p></section>
  </div></div>`;
}
