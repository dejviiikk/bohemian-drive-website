# Web 0.0.3 — Visual Overhaul & Player Support

Ověřeno 28. 12. 2026 nad produkčním sestavením. Práce a commity jsou výhradně v repozitáři bohemian-drive-website. Repozitář hry ani marketingu se neměnil. Nepoužil se Computer Use ani GitHub Actions.

## Podklady a vydání

- Hra: veřejné vydání `v0.1.11`, ve zdrojích commit `61c7319264233656c1391cce9354e52f8f721151`.
- Importováno 21 dvojjazyčných novinek, úplný changelog a statistiky: 12 km², 37,1 km asfaltu, 15,8 km lesních/polních cest, 2,5 km pěších tras a 189 budov Javorova. Tři ověřená vozidla zůstávají Octavia II, Fabia II a Focus.
- Anonymní stažení obou balíčků, skutečný počet bajtů a vypočtený SHA-256 souhlasí s údaji GitHub Releases. Instalátor 78 413 297 bajtů, ZIP 118 235 376 bajtů. Otisky jsou v release.json a ve stránce Stažení. Balíčky se neukládají do webu.
- Vlastník v této relaci výslovně potvrdil vyřešená práva a povolil tlačítka pro 0.1.11 DEV. Potvrzení v konfiguraci zůstává omezené na tag `v0.1.11`.
- Skutečné zveřejněné video `odVrLW4-t5Q` ověřené přes veřejný feed oficiálního kanálu. Web nemá embedded přehrávač. Snímek u odkazu je výslovně doprovodný gameplay screenshot 0.1.0.

## Funkční a automatické kontroly

- Produkční build: TypeScript, předgenerování 14 HTML stránek, Vite a kontrola 284 interních odkazů a souborových referencí.
- Pět jednotkových testů pravidel vydání a schválení práv prošlo.
- 42 kontrol stránky/šířky (14 stránek, 375 / 768 / 1440 px) v tmavém režimu: bez přetékání, chyb JS a HTTP; 0 nálezů axe. Ověřená navigace, galerie, Escape a návrat fokusu, CZ/EN a jazyková preference, klávesnicový skip link, novinky podle fragmentu URL i základní obsah bez JS.
- Dalších 14 axe auditů všech stránek ve světlém režimu: 0 nálezů. Ověřen tmavý výchozí režim, ovladatelný přepínač, zachování motivu po reloadu, mezi stránkami a při změně jazyka.
- 14 stránek při 320 px: bez vodorovného přetékání. Cílené ověření cesty `%APPDATA%\BohemianDrive`, diagnostického fragmentu, samostatného odkazu pro návrh a bug report, Windows upozornění na mobilu, existujícího videa bez iframe a přímého schváleného odkazu na instalátor.
- Kontrola veřejných textů a buildu skriptem check-public.mjs bez nalezených tokenových vzorů, soukromých klíčů, osobních cest a osobních schránek. Licenční texty písem jsou vyňaté.

První kontrola našla slabý kontrast nadbytečného oranžového popisku; popisek byl odstraněn. Při zavedení tmavého režimu se opravilo pozadí video odkazu. Následující relevantní audity prošly. Jeden lokální build narazil na přechodnou chybu Windows copyfile u textového changelogu; generátor nyní používá přímé čtení a zápis a následný build prošel.

## Vizuální kontrola a limity

Prohlédnuté skutečné screenshoty headless Chromia: český home na desktopu i mobilu v obou motivech, desktopové O hře, Stažení a pomoc hráčům. Obrázky se před screenshotem načítají a dekódují; pro mobilní snímky se používá nový browser context, aby resize v Chromiu nezachytil starý stav obrázku. Aktuální výstupy jsou v ignorovaném test-results/. Nejde o tvrzení, že byly ručně prohlédnuty všechny obrazovky všech zařízení.

Neproběhl úplný audit se čtečkou obrazovky, test skutečné hry, právní posouzení ani měření reálného provozu. Automatické axe testy samy nezaručují úplnou přístupnost.

## Časové milníky (UTC)

- 21:46:36 — začátek práce.
- 21:47:50 — dokončen import a anonymní ověření 0.1.11.
- 21:53:48 — hotová první úplná kompozice a produkční build redesignu.
- 21:58:29 — původní redesign vizuálně zkontrolován, zapracovává se dodatečný požadavek na výchozí dark mode.
- 22:02:24 — hotové motivy, nový dark screenshot i opakované 42kombinační kontroly.

Některé kontroly běžely souběžně s dokumentací. Časy celkového dokončení a deploymentu jsou uvedené při předání s konkrétním commitem.
