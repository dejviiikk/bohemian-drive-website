# Bohemian Drive — Official Website 0.0.9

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

- Snapshot hry a jeho commit jsou v `content/source.json`. Web 0.0.9 navazuje na web 0.0.8; novinky a metadata odpovídají vydané hře 0.4.2.
- Novinky pochází přímo z dvojjazyčných `assets/news/*.json`. Úplný changelog hry se nezveřejňuje, protože ve starších verzích jmenuje skutečné značky.
- Mapa a obsah jsou ověřené proti README/changelogu, nikoli odhadnuté z obrázků. Neuvádíme neověřený výkon ani smyšlené minimální HW požadavky.
- Třicet autentických snímků: dva z 0.4.2 (policejní stanice a radar), pět z 0.4.0 (dodávka, balíky, restaurace, taxi a tuning), sedm z 0.3.0 (hlavní nádraží, vlak, přejezd, Zádolí, sníh, Dravan Káně a mapa), čtyři z 0.2.2 a dvanáct z 0.2.0. Každý snímek uvádí svou verzi; původ a zdrojový commit jsou v `content/images.json`. Převod WebP mění pouze kompresi a rozlišení.
- Vlastník dne 28. 12. 2026 schválil zveřejnění vybraných screenshotů a informací ze soukromého repozitáře. Zdrojový kód hry se nekopíruje.
- Veřejný repozitář `bohemian-drive-downloads` obsahuje ověřené vydání 0.4.2. SHA-256 a velikosti jsou v `public/release.json`. Soukromé release se nepoužívají. Aktuální produkční cyklus má oprávnění ke zveřejnění hry a nasazení webu pro `v0.4.2`. Schválení v `downloadRightsApproval` platí pouze pro tento tag.

## Synchronizace novinek při aktualizaci hry

Cloudflare build nepotřebuje přístup do soukromého repozitáře. Obsah se synchronizuje u vývojáře, zkontroluje a commitne:

```sh
npm run update
npm test
npm run build
```

`sync:content` vyžaduje místní přihlášení GitHub CLI `gh` s přístupem ke hře. Načítá jeden konkrétní commit vzdálené větve `main` a pouze schválené novinky a vybrané obrázky. Běžná synchronizace nemění schválené obrázky. Pro změnu obrázků použij `npm run sync:content -- --images --local-images C:/cesta/k/bohemian-drive --image-ref 63af992651d4dbc982f600fb02f6616a85436a4f` a potom převeď změněné snímky stejným nastavením jako v `scripts/optimize-images.py` (WebP 86, náhled do 640 × 360 při kvalitě 82). Při výměně jen části snímků převáděj pouze tyto soubory; ostatní obrázky včetně `og.jpg` ponech. Celý skript regeneruje také Open Graph. `--image-ref` připíná obrazové podklady ke commitu z `VERSION.txt` vydaného ZIPu; bez parametru se použije ověřený commit obsahu. Obrázky v LFS čte z místní hry a ověřuje jejich SHA-256 a velikost proti LFS pointeru daného commitu; předtím ve hře proveď `git lfs pull`. Nenačítá místní nepushnuté novinky. Nic z místního přihlášení se neukládá na web.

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
- `content/news.json`, `source.json`, `images.json`: schválené zdrojové podklady.
- `scripts/generate.mjs`: statické HTML, SEO, sitemap a robots.
- `src/style.css`, `src/main.ts`: vzhled a malé progresivní interakce.
- `src/share.ts`: systémové sdílení odkazu, Clipboard API a ruční kopírování; generátor jej kopíruje do `.generated/src` spolu s hlavním skriptem.
- `public/images`, `public/fonts`: lokální optimalizované obrázky a licencovaná písma.
- `.generated/`, `dist/`: generované a ignorované soubory.
- `tests/`: pravidla release a funkční prohlížečové kontroly.

© 2026 Dejvax. Texty, herní snímky a značka Bohemian Drive: všechna práva vyhrazena. Cizí ochranné známky patří příslušným vlastníkům; web nedeklaruje jejich souhlas ani sponzorství. Písma Manrope a Barlow Condensed jsou distribuována pod přiloženými SIL Open Font License. Žádná licence k cizím značkám se neuděluje.

## Mobilní sdílení a testování 0.0.6

Sdílená adresa vzniká ze `siteUrl` a jazykové cesty Stažení při buildu, nikoli z aktuálního `location.href`. Nikdy proto neobsahuje parametry příchozího odkazu, fragment ani doménu náhledového deploymentu. Web nečte cílovou aplikaci, příjemce ani e-mail a neukládá údaj o sdílení. Stavové zprávy se překládají v `content/editorial.mjs` a oznamují přes `role="status"`.

`npm run test:mobile` simuluje nativní sdílení, zrušení, odmítnutí, nepodporované API a chybu schránky. Testuje čisté adresy, klávesnicové spuštění, návrat fokusu, ručně označenou adresu, ZIP, správný tag, návod a SHA-256 v CZ/EN při 390 px i desktopu; ukládá snímky do `test-results/0.0.6`. Nativní dialog telefonu a doručení do jiné aplikace je nutné ověřit na skutečném zařízení. Pro sdílení a Clipboard API je potřeba zabezpečený kontext (HTTPS nebo lokální náhled).

Verze 0.0.6 byla po výslovném souhlasu vlastníka sloučena přes PR #4 a ověřena na produkci. Podle zadání vlastníka vyžaduje zveřejnění přes `main` jeho souhlas; náhled větve není produkční zveřejnění. Pro změnu přímých odkazů musí souhlas výslovně zahrnovat konkrétní herní tag. Po schváleném sloučení ověř produkční web.

## Schválení konkrétního vydání a sociální profily

`npm run update` aktualizuje obsah, statistiky a veřejná metadata, ale nikdy nemění `downloadRightsApproval`. Pro nové vydání je nutné výslovné potvrzení vlastníka pro konkrétní tag. Bez shody tagu a platného data `downloadsEnabled` odstraní všechny přímé odkazy na balíčky z HTML a tlačítko zůstane zakázané. Tím se odděluje technické ověření souboru od potvrzení práv. Pokud soubor na GitHubu po schválení nahradíš, zopakuj kontrolu i schválení.

Sociální odkazy jsou v `social` v site.config.mjs. Zobrazují se jen neprázdné HTTPS adresy správné služby. Žádné widgety ani sledovací skripty se nenačítají. Open Graph používá obrázek ze skutečného gameplaye 0.2.0, s označením vývojového prototypu.
