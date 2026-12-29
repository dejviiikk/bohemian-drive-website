# Web 0.0.4 — Our Fictional Region

Ověřeno 29. 12. 2026 nad produkčním sestavením webu. Změny jsou pouze v repozitáři bohemian-drive-website; hra ani distribuční balíčky se nemění.

## Obsah a veřejné soubory

- Hra 0.1.12 DEV, zdrojový commit `553e38d430faa71be76ea94327d155f39efe5d0b`, veřejný tag `v0.1.12`, vydání 29. 12. 2026 v 01:05:43 UTC.
- Importováno 22 dvojjazyčných novinek a úplný changelog. Statistiky ručně porovnány s README stejného commitu: 4 × 3 km, 37,1 km asfaltu, 15,8 km lesních/polních cest, 2,5 km pěších tras a 189 budov Javorova.
- Instalátor a ZIP znovu anonymně staženy. Skutečné velikosti a SHA-256 souhlasí s veřejnými GitHub digesty. Instalátor: 78 411 078 bajtů, `94a3d7e9699295b5d3f96a3591112e0a08385e5a94cd04be85918c86bc262e0e`. ZIP: 118 246 863 bajtů, `b738f59fcfc5b1a81891561d53892e6d2ee85ef68d7ca40478b1ff07d379bda9`.
- Vlastník dne 29. 12. 2026 výslovně potvrdil vyřešená práva a zveřejnění přímých odkazů na instalátor a ZIP pro `v0.1.12`. Konfigurace platí jen pro tento přesný tag. Úvodní CTA nyní vede přímo na ověřený instalátor a obě jazykové stránky Stažení nabízejí i přenosný ZIP; SHA-256 zůstává uvedený.
- Domovská stránka i FAQ používají jeden společný lokalizovaný text o jedné smyšlené oblasti Javorovsko, české inspiraci a odlišení od mapy skutečných míst.
- Vlastník schválil srovnávací podklady v repozitáři hry a zadal jejich dohledání. Nalezené `docs/images/0.1.12/{garage,lod,night-forest,night-road}.jpg` byly ověřeny proti Git LFS SHA-256 a velikostem commitu uvedeného výše. Původní JPG se kopírují beze změny, bez nového ořezu, barevných úprav nebo rekonstrukce. `content/comparisons.json` obsahuje jejich původ a otisky.
- Srovnání na CZ/EN úvodu jasně uvádí vlevo 0.1.11 a vpravo 0.1.12. Dva snímky jsou přímo viditelné, další dva pod nativním rozbalením, všechny lze otevřít ve stávající galerii. Zdrojové README potvrzuje stejnou kameru, čas, počasí a nastavení: 1920 × 1080, střední stíny a efekty, Vulkan, Quadro M2200. Web upozorňuje, že statický snímek neukazuje plynulost za jízdy. Původních osm fotografií si ponechává skutečné verze.

## Provedené kontroly

- `npm test`: všech 5 testů pravidel vydání a schválení tagů prošlo.
- `npm run build`: TypeScript, 14 statických stránek, Vite, kontrola 300 interních odkazů a souborových referencí a otisků všech čtyř původních srovnávacích JPG prošly.
- `npm run test:browser`: 42 kombinací 14 stránek při 375, 768 a 1440 px, 0 nálezů axe, 0 chyb JavaScriptu a HTTP, bez přetékání. Navigace, galerie, Escape a návrat fokusu, CZ/EN, jazyková preference, skip link, fragmenty novinek a obsah bez JavaScriptu prošly.
- `npm run test:theme`: výchozí tmavý režim, přepínání, zachování volby při reloadu i změně stránky a jazyka; dalších 14 axe auditů ve světlém režimu bez nálezů.
- `npm run test:support`: všech 14 stránek při 320 px bez přetékání; diagnostika, samostatné kontakty pro chyby a návrhy, skutečný video odkaz bez iframe a respektování schválení instalátoru. Nově ověřen text Javorovska v obou jazycích na home i v otevřeném FAQ. Při šířkách 320, 375 a 600 px a výšce 667 px je CTA nad hlavním záběrem, celé v prvním viewportu, přes dostupnou šířku a s výškou nejméně 44 px. Odkaz na informace o vydání vede na správnou jazykovou stránku.
- Cílené CZ/EN kontroly srovnání: dvě fotografie viditelné při otevření, čtyři po rozbalení, všechny obrázky načtené ve skutečných původních rozměrech. Galerie otevře správný JPG, Escape ji zavře a vrátí fokus na původní tlačítko. Rozbalený obsah nepřetéká.
- `npm run test:launch`: 10 kontrol klíčových stránek a šířek, schválení odkazů, SHA-256, sociální odkazy, statistiky a kontakty prošly.
- `node scripts/check-public.mjs`: bez nalezených tokenových vzorů, soukromých klíčů, osobních cest a osobních schránek.

## Vizuální kontrola a limity

Prohlédnuté skutečné výstupy headless Chromia: český home a nová srovnávací sekce při 375 a 1440 px. Mobilní blok stažení je před velkým snímkem, desktopová kompozice, oranžový akcent a dosavadní herní fotografie zůstávají zachované. Výstupy jsou v ignorovaném test-results/. Nejde o pixelový regresní test proti schválené sadě referenčních obrázků.

Neproběhl test samotné hry, úplný audit se čtečkou obrazovky ani měření reálného provozu. Automatické axe testy samy nepotvrzují úplnou přístupnost. Cloudflare Pages nadále sestavuje statické snapshoty bez přístupu ke zdrojům hry, tokenů, trackerů a GitHub Actions.
