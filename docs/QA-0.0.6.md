# Web 0.0.6 — Odkaz z telefonu do počítače

Připraveno 29. 12. 2026 na větvi `feat/0.0.6` z veřejné verze webu 0.0.5. Produkční nasazení vyžaduje souhlas vlastníka se sloučením PR.

## Rozsah

- CZ/EN úvod a Stažení při šířkách do 600 px nabízí systémové sdílení čisté jazykové adresy Stažení. Neodesílá e-maily, nepřidává měřicí parametry, nevolá žádnou externí službu a neukládá příjemce ani údaje o sdílení.
- Clipboard API slouží jako záloha, s pravdivým potvrzením úspěchu. Zamítnutá nebo nepodporovaná schránka nabídne označený, popsaný vstup k ručnímu kopírování. Zrušení nativního sdílení nic nekopíruje. Fokus se po dokončení vrací na aktivované tlačítko, nebo na ruční adresu.
- Windows PC je uvedený přímo u akce. Mobil má vedlejší přímý ZIP; desktop a prohlížeč bez JavaScriptu mají nadále přímý instalátor. Všechny balíčkové URL jsou omezené na schválený `v0.2.0`.
- Návod „Jak hru spustit“ uvádí oficiální zdroj, nepodepsaný program, kontrolu SHA-256 před spuštěním, instalaci a spuštění zástupcem. Neobsahuje pokyny k vypínání ochrany. Ukazuje skutečný SHA-256 instalátoru a čtecí příkaz `Get-FileHash -Algorithm SHA256 .\BohemianDrive-Setup.exe`.
- Formulář chyby vede na `bohemian-drive-downloads/issues/new?template=bug-report.yml`.
- Veřejná hra `v0.2.1` byla nalezena, ale volitelná synchronizace není součástí tohoto PR: neexistuje nové výslovné schválení tagu. `downloadRightsApproval` i `public/release.json` zůstávají beze změny. Snímky hry a statistiky se nemění.

## Ověření

- `npm test`: všech 5 jednotkových testů pravidel vydání.
- `npm run build`: TypeScript, Vite, 14 statických stránek a 300 interních odkazů a souborových referencí.
- `npm run test:mobile`: CZ/EN při 390 px a 1440 px, 8 auditů výchozího rozložení a 4 audity ručního kopírování. Nativní sdílení je simulované; kontroluje se přesný obsah bez příchozích parametrů, úspěch, zrušení a odmítnutí. Ověřená záloha bez podpory share API, odmítnutá schránka a výběr ruční adresy, ovládání klávesou Enter, návrat fokusu, správné odkazy na instalátor/ZIP, návod, kontrolní součet, formulář chyby a funkčnost bez JavaScriptu.
- Samostatně prošel skutečný zápis přes Clipboard API v headless Chromiu s povolenou schránkou a zpětné čtení přesné kanonické adresy. Nešlo pouze o simulovanou schránku.
- Existující `test:support`: všech 14 stránek při 320 px a cílené funkce podpory, mobilního CTA, CZ/EN, galerie a navigace.
- Existující `test:theme`: zachování motivu a 14 axe auditů světlého motivu.
- Existující `test:launch`: 10 kontrol stránek a šířek, axe, kontrolní součty, schválené odkazy, sociální a podpůrné kontakty.
- Existující `test:browser`: 42 kombinací stránek při 375, 768 a 1440 px, kontrola obrázků, axe, chyb JS/HTTP, menu, galerie, přepínání jazyka, klávesnicového skip linku a obsahu bez JS.

## Snímky a limity

Snímky v `docs/screenshots/0.0.6/` pocházejí z headless Chromia: CZ/EN úvod při 390 px a CZ/EN stránka Stažení při 390 a 1440 px. Vizuálně zkontrolované rozložení mobilního úvodu, návodu a desktopového Stažení. Jde o výstupy webu se skutečnými existujícími obrázky hry.

Nativní sdílecí dialog iOS/Android, volba cílové aplikace a skutečné doručení odkazu do počítače nebyly ověřeny na fyzickém telefonu. Simulace ověřuje chování webu, nikoli funkčnost aplikací operačního systému. Neproběhl úplný audit se čtečkou obrazovky; axe sám nezaručuje úplnou přístupnost. Produkční web se před souhlasem vlastníka nemění.
