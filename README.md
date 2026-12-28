# Bohemian Drive — Official Website 0.0.1

Oficiální web hry od Dejvax. Čeština i angličtina, 14 statických stránek, skutečné herní screenshoty a novinky z ověřeného zdrojového commitu. TypeScript + Vite, bez backendu, trackerů, cookies a GitHub Actions.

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

**Web zatím není nasazený.** Vytvoření projektu s prvním buildem jej zveřejní, proto níže uvedené nastavení použij až při zamýšleném nasazení.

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

Pokud je jméno volné, vznikne **https://bohemian-drive.pages.dev** bez registrace domény. Jméno není rezervované. Pokud zvolíš jiné, uprav `siteUrl` v `site.config.mjs`; canonical, hreflang, Open Graph i sitemap se vygenerují znovu. **Save and Deploy** proveď teprve při požadovaném zveřejnění.

## Obsah a vydání

- Hra: **0.1.8 DEV**, vzdálená větev `main`, commit `975bfb6be458e486df3f266eb22fee9514c4fe46`. Místní nepushnutý obsah se nepoužívá.
- Osmnáct novinek pochází z `assets/news`; celý changelog včetně hotfixu 0.0.3 je přiložený. Statistiky mapy jsou z dokumentace hry.
- Osm autentických screenshotů, u každého skutečná verze. Vlastník schválil jejich zveřejnění 28. 12. 2026. Zdrojový kód hry se nekopíruje.
- Veřejný instalátor zatím neexistuje. Stahování je zakázané; plánovaná URL se nevydává za funkční.

Aktualizace obsahu probíhá lokálně u vývojáře a následným commitem:

```sh
npm run sync:content -- --local-images C:/cesta/k/bohemian-drive
python scripts/optimize-images.py
npm run sync:release
npm test
npm run build
```

Synchronizace obsahu potřebuje místní GitHub CLI s přístupem ke hře, stažené LFS snímky a Python s Pillow. Běžný build na Cloudflare nic z toho nepotřebuje. Před publikací zkontroluj texty a statistiky. Veřejná vydání ověřuje `sync:release` **anonymně** v nakonfigurovaném repozitáři: veřejnost, datum, soubory, přesné bajty a skutečný SHA-256. Balíčky se neukládají do webu. Metadata jsou statický snapshot; po změně či odstranění release synchronizaci zopakuj.

Konfigurace domény, repozitářů a kontaktu: `site.config.mjs`. `rightsEmail` ponech prázdný, dokud není skutečná schválená schránka; mezitím fungují Issues webu. Lokalizace: `content/copy.mjs`. Volba jazyka zůstává pouze v prohlížeči (`bd-language`) a lze ji smazat na stránce soukromí.

Podrobné postupy, zdroje, pravidla ověřování a struktura jsou v [docs/MAINTENANCE.md](docs/MAINTENANCE.md).

© 2026 Dejvax. Všechna práva vyhrazena. Cizí ochranné známky patří příslušným vlastníkům; jejich souhlas ani sponzorství se nedeklarují. Písma Manrope a Barlow Condensed jsou distribuována s přiloženými SIL OFL licencemi.
