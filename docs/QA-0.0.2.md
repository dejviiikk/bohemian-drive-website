# Cílené ověření webu 0.0.2

28. 12. 2026. Zdroj hry: vzdálený commit `b9f7427647c42888a2f86f80d6ed589354749c8f`, verze 0.1.10 DEV. Zdrojový kód hry se neměnil.

- `npm run update`: načteno 20 dvojjazyčných novinek včetně 0.1.9 a 0.1.10, celý changelog a skutečné statistiky z README. 12 km², 37,1 km asfaltu, 15,8 km lesních/polních cest, 2,5 km pěších tras a 189 budov Javorova. Text Za Parkem vychází z novinky 0.1.9.
- `sync:release` stáhl oba soubory anonymně bez Authorization a proudově spočítal SHA-256. Velikosti i otisky souhlasí s veřejným GitHub release v0.1.10. Binární balíčky se neukládají do repozitáře ani do webu.
- Instalátor: 78 377 632 bajtů, SHA-256 `46ee6e2a942462e4f7ea0042e9078149da79c647d6691b4b99149bc65baf23ba`.
- ZIP: 118 112 552 bajtů, SHA-256 `d43a7c5cf78d15664ae51f62fd2fcbf79bcb1019198a443d21d6f34d99e2e0e2`.
- Vlastník výslovně potvrdil vyřešená práva a povolil tlačítka pro 0.1.10 DEV. Potvrzení je v konfiguraci omezené na tag `v0.1.10`; synchronizace jej nemění. Web nevydává toto potvrzení za licenci konkrétní firmy.
- Pět jednotkových testů ověřuje veřejnost release, soubory a oddělení technického ověření od potvrzení vlastníka. Jiný tag, chybějící potvrzení nebo nedostupné soubory tlačítka nepovolí.
- `npm run test:launch`: 10 cílených kontrol změněných stránek při 375 a 1440 px, 0 nálezů axe, bez vodorovného přetékání. Ověřené release odkazy a SHA-256, datum a velikost na hlavní stránce, poznámka o nepodepsaném instalátoru, skutečné sociální URL, nové novinky, data Za Parkem, oddělené herní a právní formuláře a přepnutí jazyka na stránce práv. Bez chyb JS a HTTP.
- Produkční build a kontrola 262 interních odkazů/souborových referencí. Zachovaný OG obrázek 1200 × 630 z autentického gameplaye 0.1.0, s označením vývojového prototypu; bez ilustračního gameplaye.
- Kontrola veřejných textů a buildu skriptem `scripts/check-public.mjs`: bez nalezených tokenových vzorů, soukromých klíčů, osobních cest a osobních schránek. Licenční údaje autorů přiložených písem jsou vyňaty. Jde o cílený sken, ne záruku absence libovolného tajemství.

Cloudflare: ověřeno připojení GitHub aplikace k repozitáři a větvi main. Původní projekt měl prázdný build command i výstupní adresář a zobrazoval prázdnou stránku. Opraveno na `npm run build`, `dist`, kořen repozitáře a `NODE_VERSION=22` pro Production i Preview. Další deploymenty vlastník v této relaci povolil.

Rozsáhlý původní 42kombinační test se záměrně neopakoval. Původní audit je v QA.md; nový test se soustředí na změněné funkce. Neproběhlo právní posouzení, úplný audit se čtečkou obrazovky ani test kompatibility samotné hry.
