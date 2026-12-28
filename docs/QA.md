# Ověření webu 0.0.1

Ověřeno 28. 12. 2026 nad lokálním **produkčním buildem**, nikoli veřejným nasazením. Zdroj hry: commit `975bfb6be458e486df3f266eb22fee9514c4fe46`, 0.1.8 DEV.

- Produkční sestavení: TypeScript + generování 14 HTML stránek + Vite + kontrola **262 interních odkazů a souborových referencí**.
- Jednotkové testy pravidel pro veřejné release: **4 prošly**. Pokrývají soukromé repozitáře, drafty, cizí URL, nehotové soubory, chybějící instalátor, chybné kontrolní součty a zakázání souborů v připravovaném vydání.
- Prohlížečové testy v Chromiu: všech **14 stránek při šířkách 375, 768 a 1440 px**, celkem **42 kontrol**. Žádné vodorovné přetékání stránky, chyby JavaScriptu ani HTTP chyby.
- Axe: v uvedených 42 kontrolách **0 nálezů** pro pravidla WCAG A/AA včetně 2.1 a 2.2. Automatický audit nepředstavuje úplný ruční audit přístupnosti nebo ověření čtečkou obrazovky.
- Interakce: mobilní menu, přechod na O hře, otevření galerie, Escape, návrat fokusu na snímek, přepnutí jazyka na odpovídající stránku, uchování jazyka po návratu na `/`, smazání uložené volby, klávesnicový přeskočovací odkaz, rozbalení starší novinky pomocí fragmentu URL.
- Stažení: zakázané tlačítko a **0 aktivních odkazů** na soubory release, dokud není ověřený veřejný instalátor.
- Bez JavaScriptu: skutečné HTML texty O hře, Novinek a Stažení zůstávají dostupné. Mobilní navigace má CSS fallback.
- Obrázky: osm autentických snímků, konverze WebP ve dvou velikostech; původní LFS soubory byly ověřené proti SHA-256 a velikosti ze vzdáleného commitu hry. U snímků je skutečná vývojová verze.
- Vizuálně zkontrolován desktopový i mobilní vzhled, včetně stažení. Snímky tří šířek jsou výstupem testu v ignorovaném `test-results/`; není k dispozici starší baseline pro tvrzení o vizuální regresi. Porovnání s předchozím vydáním je proto nevyhodnotitelné.
- `npm install` / audit: žádné známé zranitelnosti. Runtime nepoužívá externí JS framework ani knihovnu.

Reprodukce: `npm ci`, `npm test`, `npm run build`, `npx playwright install chromium`, `npm run preview` a v druhém terminálu `npm run test:browser`. Testy běží bez viditelného okna. Prohlížečový report a screenshoty se zapisují do `test-results/`.

Limity: neproběhlo veřejné nasazení ani audit skutečného provozu Cloudflare. Dostupnost plánovaného Pages jména není ověřená rezervací. HTTP hlavičky z `_headers` aplikuje až Cloudflare, nikoli vývojový náhled Vite. Webové metriky z reálného provozu a kompletní ruční test čtečkou obrazovky nejsou součástí tohoto ověření.
