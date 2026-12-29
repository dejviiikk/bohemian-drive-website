# Web 0.0.4 — Our Fictional Region

Ověřeno 29. 12. 2026 nad produkčním sestavením webu. Změny jsou pouze v repozitáři bohemian-drive-website; hra ani distribuční balíčky se nemění.

## Obsah a veřejné soubory

- Hra 0.1.12 DEV, zdrojový commit `553e38d430faa71be76ea94327d155f39efe5d0b`, veřejný tag `v0.1.12`, vydání 29. 12. 2026 v 01:05:43 UTC.
- Importováno 22 dvojjazyčných novinek a úplný changelog. Statistiky ručně porovnány s README stejného commitu: 4 × 3 km, 37,1 km asfaltu, 15,8 km lesních/polních cest, 2,5 km pěších tras a 189 budov Javorova.
- Instalátor a ZIP znovu anonymně staženy. Skutečné velikosti a SHA-256 souhlasí s veřejnými GitHub digesty. Instalátor: 78 411 078 bajtů, `94a3d7e9699295b5d3f96a3591112e0a08385e5a94cd04be85918c86bc262e0e`. ZIP: 118 246 863 bajtů, `b738f59fcfc5b1a81891561d53892e6d2ee85ef68d7ca40478b1ff07d379bda9`.
- Schvalování přesných release tagů je zachované. Bez výslovného potvrzení `v0.1.12` se schválení `v0.1.11` nepřenáší: úvodní CTA vede na lokální stránku Stažení a přímé odkazy v HTML chybějí. Kontrolní součty zůstávají dostupné.
- Domovská stránka i FAQ používají jeden společný lokalizovaný text o jedné smyšlené oblasti Javorovsko, české inspiraci a odlišení od mapy skutečných míst.
- V původním repozitáři jsou autentická srovnání `docs/images/0.1.12/{garage,lod,night-forest,night-road}.jpg` a popis stejné kamery, času, počasí a nastavení. Na web nebyla importována bez samostatného potvrzení zveřejnění. Původních osm schválených snímků si ponechává skutečné verze.

## Provedené kontroly

- `npm test`: všech 5 testů pravidel vydání a schválení tagů prošlo.
- `npm run build`: TypeScript, 14 statických stránek, Vite a kontrola 286 interních odkazů a souborových referencí prošly.
- `npm run test:browser`: 42 kombinací 14 stránek při 375, 768 a 1440 px, 0 nálezů axe, 0 chyb JavaScriptu a HTTP, bez přetékání. Navigace, galerie, Escape a návrat fokusu, CZ/EN, jazyková preference, skip link, fragmenty novinek a obsah bez JavaScriptu prošly.
- `npm run test:theme`: výchozí tmavý režim, přepínání, zachování volby při reloadu i změně stránky a jazyka; dalších 14 axe auditů ve světlém režimu bez nálezů.
- `npm run test:support`: všech 14 stránek při 320 px bez přetékání; diagnostika, samostatné kontakty pro chyby a návrhy, skutečný video odkaz bez iframe a respektování schválení instalátoru. Nově ověřen text Javorovska v obou jazycích na home i v otevřeném FAQ. Při šířkách 320, 375 a 600 px a výšce 667 px je CTA nad hlavním záběrem, celé v prvním viewportu, přes dostupnou šířku a s výškou nejméně 44 px. Odkaz na informace o vydání vede na správnou jazykovou stránku.
- `npm run test:launch`: 10 kontrol klíčových stránek a šířek, schválení odkazů, SHA-256, sociální odkazy, statistiky a kontakty prošly.
- `node scripts/check-public.mjs`: bez nalezených tokenových vzorů, soukromých klíčů, osobních cest a osobních schránek.

## Vizuální kontrola a limity

Prohlédnuté skutečné výstupy headless Chromia: český home při 375 a 1440 px. Mobilní blok stažení je před velkým snímkem, desktopová kompozice, oranžový akcent a dosavadní herní fotografie zůstávají zachované. Výstupy jsou v ignorovaném test-results/. Nejde o pixelový regresní test proti schválené sadě referenčních obrázků.

Neproběhl test samotné hry, úplný audit se čtečkou obrazovky ani měření reálného provozu. Automatické axe testy samy nepotvrzují úplnou přístupnost. Cloudflare Pages nadále sestavuje statické snapshoty bez přístupu ke zdrojům hry, tokenů, trackerů a GitHub Actions.
