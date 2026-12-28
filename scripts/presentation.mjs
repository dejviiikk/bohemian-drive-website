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
    newsCard,
    media,
    socialLinks,
    socialNames,
    esc,
    arrow,
  } = ctx;
  const primary =
    canDownload && verifiedInstaller
      ? link(esc(verifiedInstaller.url), c.download, "button primary")
      : link(r.download, c.download, "button primary");
  return `<section class="hero">
    <div class="hero-heading wrap"><div><p class="hero-byline">${c.freeWindows}</p><h1>BOHEMIAN DRIVE</h1></div><p class="hero-summary">${c.summary}</p></div>
    <div class="hero-scene">${image("landscape", lang, { eager: true })}<div class="download-ticket"><p class="ticket-title">${c.tagline}</p><p>${c.intro}</p><div class="actions">${primary}${link(r.about, c.explore, "text-link")}</div><p class="platform-note">${c.mobilePlatform}</p></div></div>
    <div class="hero-bottom wrap"><p>${c.screenshot} / ${ctx.images.landscape.version} DEV</p><div class="hero-status">${source.version} DEV <span>Windows x64</span></div>${verifiedInstaller ? `<p class="hero-release">${c.published}: ${date(release.publishedAt, lang)} <span>${number(verifiedInstaller.size, lang)} ${c.bytes}</span></p>` : ""}</div>
  </section>
  <section class="city-story section wrap"><div class="story-photo">${photo("town", lang)}</div><div class="story-copy"><h2>${c.cityHeading}</h2><p>${c.cityIntro}</p><p class="city-detail">${c.districtText.replace("{buildings}", source.stats.javorovBuildings)}</p>${link(r.about, c.worldLink, "text-link")}</div></section>
  <section class="country-story"><div class="country-copy"><h2>${c.countryHeading}</h2><p>${c.countryIntro}</p><p class="country-distance">${number(source.stats.tracksKm, lang)} km <span>${c.statsLabels[2]}</span></p></div>${photo("forest", lang)}</section>
  <section class="driving-story section wrap"><div><h2>${c.drivingHeading}</h2><p class="driving-intro">${c.carsText}</p><dl class="activities">${c.activities.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join("")}</dl>${link(r.about + "#gallery", c.gallery, "text-link")}</div><div class="driving-photo">${photo("cockpit", lang)}<p class="fine-print">${c.prototype}</p></div></section>
  <section class="updates-section section"><div class="wrap updates-layout"><div><h2>${c.latest}</h2>${link(r.news, c.allNews, "text-link")}</div><div class="news-grid">${news
    .slice(0, 3)
    .map((entry, i) => newsCard(entry, lang, i))
    .join("")}</div></div></section>
  <section class="media-section section wrap" id="media"><div class="media-intro"><h2>${c.mediaHeading}</h2><p>${c.mediaIntro}</p></div><div class="media-layout"><div class="video-list">${media.videos.map((video) => `<article class="video-feature"><a class="video-link" href="${esc(video.url)}">${image("landscape", lang)}<span class="video-action">${c.watchVideo}${arrow}</span></a><h3><a href="${esc(video.url)}">${esc(video.title)}</a></h3><p class="fine-print">${c.videoImageNote}</p></article>`).join("")}</div><nav class="social-directory" aria-label="${c.socialTitle}">${socialLinks.map(([key, url]) => `<a href="${esc(url)}"><strong>${socialNames[key]}</strong><span>${c.socialDescriptions[key]}</span>${arrow}</a>`).join("")}</nav></div></section>
  <section class="home-help"><div class="wrap"><h2>${c.supportLead}</h2><p>${c.supportIntro}</p>${link(r.support, c.supportTitle, "button secondary")}</div></section>`;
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
      .join("")}</div></section>
    <section id="diagnostics" class="help-section"><h2>${c.diagnosticsTitle}</h2><ol class="diagnostic-steps">${c.diagnosticSteps.map((text) => `<li>${esc(text)}</li>`).join("")}</ol><code class="data-path">%APPDATA%\\BohemianDrive</code><p>${c.savesHelp}</p></section>
    <section id="report" class="help-section"><h2>${c.reportLink}</h2><p>${c.reportIntro}</p>${link(config.gameIssuesUrl, c.reportLink, "button secondary")}<h3>${c.suggestionTitle}</h3><p>${c.suggestionText}</p>${link(config.suggestionsUrl, c.suggestionLink, "text-link")}<p class="fine-print">${link(config.issuesUrl, lang === "cs" ? "Problém se samotným webem" : "A problem with this website")} · ${link(r.rights, c.rightsShort)}</p></section>
  </div></div>`;
}
