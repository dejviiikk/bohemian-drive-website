# Bohemian Drive — Official Website 0.0.4

Oficiální statický web hry od Dejvax. Čeština a angličtina, 14 předgenerovaných stránek, TypeScript a Vite. Bez backendu, analytiky, cookies a GitHub Actions. Cloudflare Pages je propojené s GitHubem. Push do main spouští automatické produkční nasazení; jeho výsledek se ověřuje přes Cloudflare Pages check v GitHubu a veřejný web.

## Lokálně

Node.js 22.12+ (doporučeno 22 LTS) a npm:

```sh
npm ci
npm run dev
```

Produkční sestavení a kontroly:

```sh
npm test
npm run build
npm run preview
```

Build vytvoří `dist/`. Náhled běží standardně na `http://127.0.0.1:4173`. `npm run test:browser` nad běžícím náhledem prověří všechny stránky při šířkách 375, 768 a 1440 px, axe, jazyky, galerii, menu a stahování. Pro instalaci testovacího prohlížeče použij `npx playwright install chromium`. Testy používají headless okno. Proti jinému lokálnímu náhledu lze nastavit `TEST_URL`. Výstupy patří do ignorovaného `test-results/`.

## Cloudflare Pages — přesné nastavení

Projekt bohemian-drive již vlastník připojil a schválil další deploymenty. Nastavení níže slouží pro kontrolu existujícího projektu.

1. Cloudflare Dashboard → **Workers & Pages → Create application → Pages → Connect to Git** (v některých verzích rozhraní **Import an existing Git repository**).
2. Připoj GitHub repozitář **dejviiikk/bohemian-drive-website**.
3. Project name: **bohemian-drive**. Pokud je volné, vznikne `https://bohemian-drive.pages.dev`. Doména se neregistruje. Dostupnost názvu není rezervovaná ani zaručená.
4. Production branch: **main**.
5. Framework preset: **None**.
6. Root directory: **/** (kořen repozitáře; případně pole nech prázdné).
7. Build command: **npm run build**.
8. Build output directory: **dist**.
9. Environment variable: **NODE_VERSION = 22** pro Production i Preview. Node 22.12+ je vyžadován Vite.
10. Žádné tokeny, API klíče, build hooks, Functions ani deploy command. Závislosti Cloudflare nainstaluje podle `package-lock.json`. Soubory `_headers`, `404.html`, sitemap a robots jsou součástí buildu.
11. Cloudflare Web Analytics nech vypnuté. Nenastavuj vlastní cookies nebo marketingové integrace bez úpravy informace o soukromí.
12. Teprve **Save and Deploy** web veřejně publikuje. Při aktualizaci existujícího projektu stačí push do main; nezakládej duplicitní projekt.

Pokud je jméno Pages projektu zabrané, zvol jiné a změň `siteUrl` v `site.config.mjs` před buildem. Tím se současně opraví canonical, hreflang, Open Graph, sitemap a robots. Git integrace Pages provádí vlastní buildy, nepoužívá GitHub Actions. Odkazy s koncovým lomítkem fungují jako skutečné statické stránky; `404.html` brání nechtěnému SPA fallbacku.

Alternativa Workers Static Assets: použij tentýž `dist/` jako assets directory. Web sám Workers ani Pages projekt nevytváří.

## Co je skutečně ověřené

- Snapshot zdrojové větve `main`: `553e38d430faa71be76ea94327d155f39efe5d0b`, hra **0.1.12 DEV**. Podrobnosti jsou v `content/source.json`.
- Dvacet dva novinek pochází přímo z dvojjazyčných `assets/news/*.json`; úplný `CHANGELOG.md` je archivován v `content/CHANGELOG.md` a dostupný jako `/changelog.txt`. Zahrnuje i zvukový hotfix 0.0.3.
- Mapa a obsah jsou ověřené proti README/changelogu, nikoli odhadnuté z obrázků. Neuvádíme neověřený výkon ani smyšlené minimální HW požadavky.
- Osm skutečných screenshotů z verzí 0.0.6–0.1.3. Verze je uvedená u každého snímku. Převod WebP mění pouze kompresi a rozlišení; netvoří nový gameplay. Zdrojové cesty jsou v `content/images.json`.
- Vlastník dne 28. 12. 2026 schválil zveřejnění vybraných screenshotů a informací ze soukromého repozitáře. Zdrojový kód hry se nekopíruje.
- Veřejný repozitář `bohemian-drive-downloads` obsahuje ověřené vydání 0.1.12. SHA-256 a velikosti jsou v `public/release.json`. Soukromé release se nepoužívají. Vlastník výslovně schválil přímé odkazy pro `v0.1.12` dne 29. 12. 2026. Potvrzení v `site.config.mjs` platí pouze pro tento tag.
- Čtyři srovnávací JPG z `docs/images/0.1.12` stejného zdrojového commitu jsou samostatně schválené vlastníkem 29. 12. 2026. `content/comparisons.json` zaznamenává původ, verze, rozměry, velikosti a SHA-256. Místní soubory byly ověřené proti Git LFS pointerům vzdáleného commitu; veřejné kopie jsou beze změny. Build ověřuje jejich otisky. Při další synchronizaci se tyto fotografie nemění automaticky; nová srovnání musí mít doložený původ a schválení.

## Synchronizace novinek při aktualizaci hry

Cloudflare build nepotřebuje přístup do soukromého repozitáře. Obsah se synchronizuje u vývojáře, zkontroluje a commitne:

```sh
npm run update
npm test
npm run build
```

`sync:content` vyžaduje místní přihlášení GitHub CLI `gh` s přístupem ke hře. Načítá jeden konkrétní commit vzdálené větve `main` a pouze schválené novinky, changelog a vybrané obrázky. Běžná synchronizace nemění schválené obrázky. Pro změnu obrázků použij `npm run sync:content -- --images --local-images C:/cesta/k/bohemian-drive` a potom `python scripts/optimize-images.py`. Obrázky v LFS čte z místní hry a ověřuje jejich SHA-256 a velikost proti LFS pointeru daného commitu; předtím ve hře proveď `git lfs pull`. Nenačítá místní nepushnuté novinky. Nic z místního přihlášení se neukládá na web.

Před zveřejněním nové verze zkontroluj ručně statistiky v `content/source.json`, popisy funkcí, podporu a případnou změnu chování aktualizací v `content/copy.mjs`. Záměrně se nepokoušíme odvozovat právní souhlasy a HW podporu automaticky. Obrazový pipeline potřebuje Python a Pillow (`python -m pip install Pillow`); běžný Cloudflare build je nepotřebuje. Písma jsou již přibalená včetně OFL licencí; `scripts/fetch-fonts.py` slouží pouze k jejich opětovnému získání.

## Veřejné soubory hry a release.json

Konfigurace je v `site.config.mjs`. Plánovaný odkaz:

`https://github.com/dejviiikk/bohemian-drive-downloads/releases/latest/download/BohemianDrive-Setup.exe`

Ověřené a schválené soubory mají přímé odkazy na neměnný tag konkrétního vydání; plánovaná latest URL zůstává konfigurační hodnotou. Web při stavu `available: false` zobrazuje **Připravujeme veřejnou verzi**, zakázané tlačítko a žádné vymyšlené datum, velikost či kontrolní součet.

Po skutečném zveřejnění instalátoru:

```sh
npm run sync:release
npm test
npm run build
git add public/release.json
git commit -m "content: verify public game release"
git push
```

Skript používá výhradně **anonymní** veřejné GitHub API, ověří veřejnost repozitáře, vybere nejnovější publikované vydání podle `published_at` (včetně pre-release), odmítne draft, ověří přesné URL souborů v konfigurovaném repozitáři a stáhne soubory proudově pro výpočet skutečného SHA-256. Porovná počet bajtů a případný GitHub digest. Povinný je `BohemianDrive-Setup.exe`, volitelný ZIP odpovídá `portablePattern`. Instalační soubory se na disk webu ani do `dist` neukládají. Bez instalátoru zůstává stránka nedostupná ke stažení. Chyba sítě nastaví bezpečný nedostupný stav a skript skončí s chybou; takový výsledek nepublikuj bez prověření.

`public/release.json` je lokální veřejný snapshot pro build, ne dynamické API. Po změně, smazání nebo znepřístupnění release spusť synchronizaci a nový build; statický web nemůže pozdější změny GitHubu zjistit sám. Běžný build nevolá soukromá API a nevyžaduje token. Zpřístupnění stažení nesmí vzniknout ručním vyplněním neověřených metadat.

## Kontakty a soukromí

`rightsEmail` je záměrně prázdný. Nastav pouze skutečně funkční a schválenou adresu. Pro vlastníky práv je připojen existující veřejný formulář rights-request.yml v bohemian-drive-downloads; herní chyby používají samostatný obecný formulář Issues tohoto distribučního repozitáře. Chyby webu zůstávají v Issues webu. Volitelné rightsPrivateUrl je adresa skutečného schváleného neveřejného kanálu pro firmy, nikdy heslo nebo token. Dokud je prázdné, odkaz se nezobrazí.

Volba jazyka se ukládá jen v `localStorage` pod `bd-language`, s možností smazání na stránce soukromí. Explicitní jazykové adresy mají přednost; návštěva `/` sleduje uloženou angličtinu. Při blokovaném úložišti zůstává přepínání funkční.

Součástí webu je CSP pro statické soubory, zákaz vkládání do cizích rámců, zákaz přístupu ke kameře/mikrofonu/poloze a žádné externě načítané fonty nebo trackery. Po nasazení hosting zpracovává běžné technické požadavky podle zásad Cloudflare. Pokud zapneš další služby, aktualizuj text soukromí.

## Struktura

- `content/copy.mjs`: úplné CZ/EN texty.
- `content/news.json`, `source.json`, `images.json`, `CHANGELOG.md`: schválené zdrojové podklady.
- `content/comparisons.json`: schválená srovnání 0.1.11 / 0.1.12 a otisky původních JPG.
- `scripts/generate.mjs`: statické HTML, SEO, sitemap a robots.
- `src/style.css`, `src/main.ts`: vzhled a malé progresivní interakce.
- `public/images`, `public/fonts`: lokální optimalizované obrázky a licencovaná písma.
- `.generated/`, `dist/`: generované a ignorované soubory.
- `tests/`: pravidla release a funkční prohlížečové kontroly.

© 2026 Dejvax. Texty, herní snímky a značka Bohemian Drive: všechna práva vyhrazena. Cizí ochranné známky patří příslušným vlastníkům; web nedeklaruje jejich souhlas ani sponzorství. Písma Manrope a Barlow Condensed jsou distribuována pod přiloženými SIL Open Font License. Žádná licence k cizím značkám se neuděluje.

## Schválení konkrétního vydání a sociální profily

`npm run update` aktualizuje obsah, statistiky a veřejná metadata, ale nikdy nemění `downloadRightsApproval`. Pro nové vydání je nutné výslovné potvrzení vlastníka pro konkrétní tag. Bez shody tagu a platného data `downloadsEnabled` odstraní všechny přímé odkazy na balíčky z HTML a tlačítko zůstane zakázané. Tím se odděluje technické ověření souboru od potvrzení práv. Pokud soubor na GitHubu po schválení nahradíš, zopakuj kontrolu i schválení.

Sociální odkazy jsou v `social` v site.config.mjs. Zobrazují se jen neprázdné HTTPS adresy správné služby. Žádné widgety ani sledovací skripty se nenačítají. Open Graph používá schválený obrázek ze skutečného gameplaye 0.1.0, s označením vývojového prototypu.
