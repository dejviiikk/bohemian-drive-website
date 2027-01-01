# Bohemian Drive — Official Website 0.0.9

## Neveřejný kandidát 0.4.1

Při lokálním ověřování lze před existujícím `npm run build` nastavit proměnnou
`BD_PRIVATE_CANDIDATE` na absolutní cestu k `content/candidate-0.4.1.json`.
Generátor potom přidá kandidátní novinky, viditelné označení neveřejného náhledu
a `noindex,nofollow`; robots.txt zakáže indexaci. Bez této proměnné se kandidát
do běžného webu nepřidává. Veřejný `release.json`, jeho hashe a odkazy ke stažení
zůstávají na skutečně vydané verzi 0.4.0. Kandidátní sestavení nenasazovat.

Oficiální web hry od Dejvax. Čeština i angličtina, 14 statických stránek, skutečné herní screenshoty a novinky z ověřeného zdrojového commitu. Nová obrazová kompozice, oranžový akcent a tmavý režim jako výchozí s volitelným světlým motivem. TypeScript + Vite, bez backendu, trackerů, cookies a GitHub Actions.

## Lokální spuštění

Node.js 22.12+ (doporučeno 22 LTS):

```sh
npm ci
npm run dev
```

Kontroly a produkční sestavení:

```sh
npm test
npm run build
npm run preview
```

Výstup: `dist/`. Náhled: `http://127.0.0.1:4173`. Pro prohlížečové testy nad běžícím náhledem nainstaluj Chromium pomocí `npx playwright install chromium` a spusť `npm run test:browser`.

## Cloudflare Pages

**Cloudflare Pages je připojené k GitHubu.** Vlastník propojení nastavil a povolil další deploymenty. Push do `main` spustí automatický build a nasazení. Výsledek kontroluj v GitHub checku Cloudflare Pages a na https://bohemian-drive.pages.dev/. Níže je referenční nastavení existujícího projektu.

Cloudflare → **Workers & Pages → Create application → Pages → Connect to Git** (případně **Import an existing Git repository**):

| Pole | Hodnota |
| --- | --- |
| GitHub repository | `dejviiikk/bohemian-drive-website` |
| Project name | `bohemian-drive` |
| Production branch | `main` |
| Framework preset | `None` |
| Root directory | kořen repozitáře; nechat prázdné nebo `/` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` pro Production i Preview |

Žádné tokeny, Functions, deploy command ani GitHub Actions. Cloudflare Web Analytics nech vypnuté. Soubory `_headers`, `404.html`, sitemap a robots jsou součástí buildu.

Pokud je jméno volné, vznikne **https://bohemian-drive.pages.dev** bez registrace domény. Jméno není rezervované. Pokud zvolíš jiné, uprav `siteUrl` v `site.config.mjs`; canonical, hreflang, Open Graph i sitemap se vygenerují znovu. Existující projekt znovu nezakládej. Pro další deployment stačí ověřené změny pushnout do `main`.

## Obsah a vydání

- Hra: **0.4.0 DEV**; větev a commit snímku jsou v `content/source.json`. Místní nepushnutý obsah se nepoužívá.
- Novinky (27 verzí) pocházejí z `assets/news`. Statistiky mapy jsou automaticky načtené z README hry: 5,6 × 3 km, 50,8 km asfaltu, 20,2 km lesních/polních cest, 2,9 km pěších tras a 303 budov Javorova.
- Dvacet osm autentických snímků: pět z 0.4.0 (dodávka, balíky, restaurace, taxi a tuning), sedm z 0.3.0 (hlavní nádraží, vlak, přejezd, Zádolí, sníh, Dravan Káně a mapa), čtyři z 0.2.2 a dvanáct z 0.2.0. Každý snímek uvádí svou verzi; původ a zdrojový commit jsou v `content/images.json`. Zdrojový kód hry se nekopíruje.
- Instalátor a ZIP 0.3.0 jsou anonymně stažené a ověřené proti přesné velikosti a SHA-256 z GitHub Releases. Vlastník dne 30. 12. 2026 výslovně schválil přímé odkazy pro `v0.3.0`. Schválení v `downloadRightsApproval` platí pouze pro tento tag.

Aktualizace obsahu probíhá lokálně u vývojáře a následným commitem:

```sh
npm run update
npm test
npm run build
```

`npm run update` jedním příkazem načte z jednoho vzdáleného commitu verzi hry, celý changelog, dvojjazyčné novinky a statistiky mapy, anonymně stáhne veřejné balíčky pro ověření metadat a vygeneruje HTML. Potřebuje pouze místní GitHub CLI s přístupem ke zdrojům hry; token se nekopíruje do webu. Obrázky se při běžné aktualizaci znovu nestahují. Běžný Cloudflare build používá commitnuté snapshoty, bez přihlášení.

**Potvrzení práv se nikdy neuděluje automaticky.** `downloadRightsApproval` v `site.config.mjs` platí pouze pro uvedený tag. Nová verze se synchronizuje včetně metadat, ale přímá tlačítka zůstanou zakázaná, dokud vlastník nepotvrdí příslušnou verzi a není aktualizován schválený tag a datum. Odebrání potvrzení skryje všechny přímé odkazy v HTML; informace a kontrolní součty mohou zůstat viditelné.

Před publikací zkontroluj diff. Při změně formátu README synchronizace skončí chybou namísto odhadu statistik. Samostatně lze spustit `npm run sync:content` nebo `npm run sync:release`. Ověřování balíčků používá **anonymní** přístup, přesné URL, počet bajtů a skutečný SHA-256; balíčky se neukládají do webu. Metadata jsou statický snapshot; po změně či odstranění release synchronizaci zopakuj.

Konfigurace domény, repozitářů, práv a kontaktů je v `site.config.mjs`. `social` obsahuje skutečné YouTube, Instagram a TikTok profily; prázdné nebo neplatné odkazy se nezobrazují. Herní chyby směřují do Issues `bohemian-drive-downloads`, chyby webu do Issues webu a vlastníci práv do existujícího formuláře `rights-request.yml`. `rightsEmail` a `rightsPrivateUrl` zůstávají prázdné, dokud nejsou skutečné schválené kontakty. URL neveřejného kanálu je veřejná kontaktní adresa, nikoli místo pro heslo či soukromý klíč. Žádosti přes GitHub jsou veřejné. Lokalizace: `content/copy.mjs`. Volba jazyka (`bd-language`) i motivu (`bd-theme`) zůstává pouze v prohlížeči. Výchozí režim je tmavý. Jazyk lze smazat na stránce soukromí; oba údaje odstraní vymazání dat webu v prohlížeči.

Open Graph používá přibalený obrázek `/images/og.jpg` (1200 × 630), připravený z autentického gameplaye 0.2.0 a označený jako vývojový prototyp. Sociální profily se nenačítají jako widgety; jde o obyčejné odkazy bez sledovacích skriptů.

Podrobné postupy, zdroje, pravidla ověřování a struktura jsou v [docs/MAINTENANCE.md](docs/MAINTENANCE.md).

© 2026 Dejvax. Všechna práva vyhrazena. Cizí ochranné známky patří příslušným vlastníkům; jejich souhlas ani sponzorství se nedeklarují. Písma Manrope a Barlow Condensed jsou distribuována s přiloženými SIL OFL licencemi.

## Web 0.0.9 — Hra 0.4.0

Web ukazuje hru 0.4.0: náhodné zakázky, dodávku Dravan Orlovec, restaurace, do kterých se dá vejít, tuning Vačkárna, nálepky a vlastní značky.

Ověření a omezení: [docs/QA-0.0.9.md](docs/QA-0.0.9.md).

## Web 0.0.8 — Hra 0.3.0, Auto nereaguje, krátké FAQ

Web ukazuje veřejnou hru 0.3.0: novinky, čísla mapy, šest aut, železnici, Zádolí, taxi, sníh a filmový režim. Podpora má v češtině i angličtině nový oddíl „Auto nereaguje nebo motor vytáčí“ a otázky o hře oddělené od potíží se spuštěním.

Ověření a omezení: [docs/QA-0.0.8.md](docs/QA-0.0.8.md).

## Web 0.0.7 — FAQ a snímky 0.2.2

Podpora v češtině i angličtině odpovídá na mobilní hraní, volant, Steam a prohlížeč, cenu a hlášení chyby. Novinky pocházejí výhradně z `assets/news`; metadata a přímé odkazy odpovídají vydání 0.2.2 DEV „Opravy z komentářů“ / „Fixes from the Comments“ z 29. 12. 2026. Čtyři nové fotografie `assets/textures/loading_1.jpg` až `loading_4.jpg` jsou ověřené proti LFS pointerům commitu `63af992651d4dbc982f600fb02f6616a85436a4f`, uvedeného ve vydaném ZIPu. Ostatní snímky a Open Graph zůstávají z 0.2.0.

Ověření a omezení: [docs/QA-0.0.7.md](docs/QA-0.0.7.md).

## Web 0.0.6 — Odkaz z telefonu do počítače

Na úvodu a stránce Stažení se při šířce do 600 px s JavaScriptem nabízí hlavní tlačítko „Pošli si to do počítače“ / „Send it to your computer“. Volá systémové `navigator.share` s čistou adresou příslušné jazykové stránky Stažení. Při nepodporovaném nebo odmítnutém sdílení zkusí Clipboard API; úspěch potvrdí přes živou stavovou zprávu. Zrušení sdílení nic nekopíruje. Pokud schránka není dostupná, nabídne označenou adresu k ručnímu kopírování. Samostatné „Kopírovat odkaz“ funguje i při dostupném systémovém sdílení.

Viditelně uvádí Windows PC, přímý ZIP zůstává vedlejší odkaz. Desktop a prohlížeč bez JavaScriptu dál dostávají přímý schválený instalátor. Žádné e-maily, parametry kampaní ani externí služba se nepřidávají. Stránka Stažení obsahuje návod ke spuštění, pravdivé upozornění na nepodepsaný program, příkaz `Get-FileHash`, skutečný otisk instalátoru a odkaz na formulář hlášení chyby hry.

Web 0.0.6 byl původně zveřejněný s `v0.2.0`. Po samostatném výslovném schválení vlastníka dne 29. 12. 2026 jsou novinky i veřejné soubory synchronizované s `v0.2.1`; ověření je v [docs/QA-game-0.2.1.md](docs/QA-game-0.2.1.md). Podrobnosti mobilních testů, limity ověření telefonu a původní snímky jsou v [docs/QA-0.0.6.md](docs/QA-0.0.6.md). Cílenou kontrolu spustíš příkazem `npm run test:mobile` nad běžícím náhledem.

## Web 0.0.4 — Our Fictional Region

Domovská stránka a FAQ v češtině i angličtině vysvětlují, že Javorovsko je jedna smyšlená česká oblast, nikoli mapa skutečných míst. Vzhled 0.0.3 zůstává zachovaný. Na telefonu je stávající blok stažení nad hlavním herním záběrem, s tlačítkem přes celou šířku a dostupnými informacemi o vydání. Hra zůstává určená pro Windows.

Obsah a oba veřejné balíčky jsou synchronizované s 0.2.0 DEV. Vlastník dne 29. 12. 2026 výslovně schválil tag `v0.2.0` a přímé odkazy na instalátor i ZIP. Schválení se dál omezuje na tento přesný tag a nepřenáší se automaticky na další vydání.

Domovská stránka ukazuje pět vlastních aut hry (Dravan Raroh, Poštolka a Luňák, Karvela Nerio a Bresna). Všechny snímky jsou z verze 0.2.0 a pocházejí z `docs/images/0.2.0` hry; původ je v `content/images.json`. Starší snímky a srovnání, na kterých byly skutečné značky, web od verze 0.0.5 neobsahuje. Novinky verzí novějších než veřejné vydání jsou označené „Zatím nevydáno“.

Ověření této verze je v [docs/QA-0.0.4.md](docs/QA-0.0.4.md).

## Web 0.0.3 — Visual Overhaul & Player Support

Celkově přepracované rozložení domovské stránky, O hře i podpory a jednotný nový vzhled všech 14 CZ/EN stránek. Autentické záběry mají jasně uvedené své původní verze; snímek 0.1.0 není vydáván za aktuální gameplay 0.1.11. Přímý úvodní odkaz na instalátor podléhá stejnému schválení jako stránka Stažení.

`content/editorial.mjs` obsahuje nové prezentační a podpůrné texty. `scripts/presentation.mjs` obsahuje obrazové kompozice; generování metadat, rout a ověřování souborů zůstává původní. `src/theme.ts` se při buildu kopíruje do `public/theme.js` jako malý synchronní skript před CSS; nevyžaduje další závislost. Nový prohlížeč dostane tmavý režim i bez dostupného localStorage.

`content/media.json` obsahuje skutečný veřejný odkaz na video, ověřený přes oficiální YouTube feed kanálu 28. 12. 2026. Obrázek u odkazu je výslovně označený doprovodný screenshot, nikoli vydávaný za thumbnail konkrétního videa. Žádné YouTube iframe, cookies ani API klíče se nepřidávají.

Podpora přidává instalaci pro nové hráče, úvodní jízdu 0.1.11, diagnostiku přes Esc → Systém, logy při nefunkčním spuštění a samostatný návrh na zlepšení. Hlášení chyby směřuje do existujícího veřejného `bug-report.yml`; žádosti o práva zůstávají oddělené.

Ověření: `npm test`, `npm run test:browser`, `npm run test:theme`, `npm run test:support`, případně cílený `npm run test:launch` nad běžícím produkčním náhledem. Přesný rozsah, výsledky a limity jsou v [docs/QA-0.0.3.md](docs/QA-0.0.3.md).
