# Bohemian Drive — Official Website 0.0.4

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

- Hra: **0.1.12 DEV**, vzdálená větev `main`, commit `553e38d430faa71be76ea94327d155f39efe5d0b`. Místní nepushnutý obsah se nepoužívá.
- Dvacet dva novinek pochází z `assets/news`; celý changelog včetně hotfixu 0.0.3 je přiložený. Statistiky mapy jsou automaticky načtené z README hry: 12 km², 37,1 km asfaltu, 15,8 km lesních/polních cest, 2,5 km pěších tras a 189 budov Javorova.
- Osm autentických screenshotů, u každého skutečná verze. Vlastník schválil jejich zveřejnění 28. 12. 2026. Zdrojový kód hry se nekopíruje.
- Instalátor a ZIP 0.1.12 jsou anonymně stažené a ověřené proti přesné velikosti a SHA-256 z GitHub Releases. Schválení přímých odkazů se řídí přesným tagem v `downloadRightsApproval`; technické ověření jej nemění. Web nepřidává tvrzení o licencích konkrétních firem.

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

Open Graph používá přibalený obrázek `/images/og.jpg` (1200 × 630), připravený z autentického gameplaye 0.1.0 a označený jako vývojový prototyp. Sociální profily se nenačítají jako widgety; jde o obyčejné odkazy bez sledovacích skriptů.

Podrobné postupy, zdroje, pravidla ověřování a struktura jsou v [docs/MAINTENANCE.md](docs/MAINTENANCE.md).

© 2026 Dejvax. Všechna práva vyhrazena. Cizí ochranné známky patří příslušným vlastníkům; jejich souhlas ani sponzorství se nedeklarují. Písma Manrope a Barlow Condensed jsou distribuována s přiloženými SIL OFL licencemi.

## Web 0.0.4 — Our Fictional Region

Domovská stránka a FAQ v češtině i angličtině vysvětlují, že Javorovsko je jedna smyšlená česká oblast, nikoli mapa skutečných míst. Vzhled 0.0.3 zůstává zachovaný. Na telefonu je stávající blok stažení nad hlavním herním záběrem, s tlačítkem přes celou šířku a dostupnými informacemi o vydání. Hra zůstává určená pro Windows.

Obsah a oba veřejné balíčky jsou synchronizované s 0.1.12 DEV. Vlastník dne 29. 12. 2026 výslovně schválil tag `v0.1.12` a přímé odkazy na instalátor i ZIP. Schválení se dál omezuje na tento přesný tag a nepřenáší se automaticky na další vydání.

Domovská stránka obsahuje čtyři schválená autentická srovnání z `docs/images/0.1.12` hry: vrata lakovny, noční les, vzdálené křoviny a noční silnici. První dvě jsou přímo viditelná, další dvě lze rozbalit. Vlevo je 0.1.11, vpravo 0.1.12; české i anglické popisky vysvětlují podmínky pořízení. Původní JPG se publikují beze změny a lze je zvětšit. Původ, rozměry a SHA-256 jsou v `content/comparisons.json`; build kontroluje shodu všech čtyř souborů s ověřenými originály.

Ověření této verze je v [docs/QA-0.0.4.md](docs/QA-0.0.4.md).

## Web 0.0.3 — Visual Overhaul & Player Support

Celkově přepracované rozložení domovské stránky, O hře i podpory a jednotný nový vzhled všech 14 CZ/EN stránek. Autentické záběry mají jasně uvedené své původní verze; snímek 0.1.0 není vydáván za aktuální gameplay 0.1.11. Přímý úvodní odkaz na instalátor podléhá stejnému schválení jako stránka Stažení.

`content/editorial.mjs` obsahuje nové prezentační a podpůrné texty. `scripts/presentation.mjs` obsahuje obrazové kompozice; generování metadat, rout a ověřování souborů zůstává původní. `src/theme.ts` se při buildu kopíruje do `public/theme.js` jako malý synchronní skript před CSS; nevyžaduje další závislost. Nový prohlížeč dostane tmavý režim i bez dostupného localStorage.

`content/media.json` obsahuje skutečný veřejný odkaz na video, ověřený přes oficiální YouTube feed kanálu 28. 12. 2026. Obrázek u odkazu je výslovně označený doprovodný screenshot, nikoli vydávaný za thumbnail konkrétního videa. Žádné YouTube iframe, cookies ani API klíče se nepřidávají.

Podpora přidává instalaci pro nové hráče, úvodní jízdu 0.1.11, diagnostiku přes Esc → Systém, logy při nefunkčním spuštění a samostatný návrh na zlepšení. Hlášení chyby směřuje do existujícího veřejného `bug-report.yml`; žádosti o práva zůstávají oddělené.

Ověření: `npm test`, `npm run test:browser`, `npm run test:theme`, `npm run test:support`, případně cílený `npm run test:launch` nad běžícím produkčním náhledem. Přesný rozsah, výsledky a limity jsou v [docs/QA-0.0.3.md](docs/QA-0.0.3.md).
