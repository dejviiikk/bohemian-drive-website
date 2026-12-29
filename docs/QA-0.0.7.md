# Web 0.0.7 — FAQ a snímky 0.2.2

Ověřeno 29. 12. 2026 na Windows, Node.js 22.23.4. Základ webu: `971a2a0139223ff433fec8820cc2adf8234f1703` (0.0.6).

## Obsah a zdroje

- `npm run update` načetl 25 dvojjazyčných novinek výhradně z `assets/news`, verzi 0.2.2 a statistiky README ze vzdáleného commitu hry `4d14ea45ad3260a00332881cc8b4f6963a8f3682`.
- Nejnovější novinka: 0.2.2 DEV, „Opravy z komentářů“ / „Fixes from the Comments“, 29. 12. 2026. Žádné vlastní položky changelogu nebyly doplněny.
- Pět nových FAQ je součástí existujícího seznamu podpory v CZ/EN: Windows místo mobilu, volant bez testu na skutečném zařízení a bez force feedbacku, dostupnost mimo Steam a prohlížeč, současná bezplatná verze a odkaz pro hlášení chyby přes `gameIssuesUrl`.
- Šablona dříve zobrazovala jen prvních pět FAQ. Nyní zobrazuje i nové odpovědi; umístění logů zůstává vysvětlené ve stávající diagnostice, bez duplicitní odpovědi v seznamu.

## Obrázky

Veřejný ZIP 0.2.2 obsahuje `BohemianDrive/VERSION.txt` s commitem `63af992651d4`, rozvinutým přes GitHub na `63af992651d4dbc982f600fb02f6616a85436a4f`. Čtyři fotografie byly prohlédnuty a jejich místní bajty ověřeny proti SHA-256 a velikosti LFS pointerů tohoto commitu:

| Zdroj | Snímek webu | Popisek verze |
| --- | --- | --- |
| `assets/textures/loading_1.jpg` | `landscape` — Luňák na silnici | 0.2.2 DEV |
| `assets/textures/loading_2.jpg` | `town` — město | 0.2.2 DEV |
| `assets/textures/loading_3.jpg` | `lunak` — Luňák na silnici | 0.2.2 DEV |
| `assets/textures/loading_4.jpg` | `village` — obec | 0.2.2 DEV |

Změnilo se přesně osm WebP souborů (čtyři obrázky a čtyři náhledy). Zbývajících 13 snímků si zachovalo původní soubory a označení 0.2.0. `og.jpg` zůstává beze změny. Zdrojový commit a cesty jsou v `content/images.json`. Hra nebyla spuštěna a její pracovní kopie zůstala čistá.

## Stahování

Vlastník výslovně schválil přímé odkazy pro `v0.2.2` dne 29. 12. 2026. Schválení se vztahuje pouze na tento tag. Logika stahování ani mobilního poslání odkazu se nezměnila.

Synchronizace anonymně stáhla oba veřejné soubory a vypočítala jejich skutečné SHA-256; velikosti a otisky souhlasí s veřejným vydáním:

| Soubor | Bajtů | SHA-256 |
| --- | ---: | --- |
| `BohemianDrive-Setup.exe` | 93763617 | `289d8403c23ae75fa3f1d2402c1acd5a5411853d553bc16f49e97ac00126c7bf` |
| `BohemianDrive-0.2.2-DEV-Windows-x64.zip` | 141801736 | `7e1194181a1b7920f0e53600df9901ec0f8c1ed0b4eec35ed85593cb874ef346` |

ZIP byl navíc samostatně stažen mimo pracovní kopii webu, znovu ověřen a otevřen pro kontrolu `VERSION.txt`. Soubory hry nejsou součástí webu. HTML nabízí konkrétní adresy `/releases/download/v0.2.2/`, nikoli pohyblivou adresu `latest`.

Kliknutí na hlavní tlačítko Stažení v prohlížeči nad produkčním náhledem skutečně stáhlo instalátor: 93763617 bajtů a SHA-256 `289d8403c23ae75fa3f1d2402c1acd5a5411853d553bc16f49e97ac00126c7bf`. Soubor nebyl spuštěn.

## Kontroly

| Příkaz / kontrola | Výsledek |
| --- | --- |
| `npm run update` | Prošlo; 25 novinek, dva anonymně stažené a ověřené balíčky. |
| Synchronizace obrázků s `--image-ref 63af992651d4` | Prošlo; kontrola LFS SHA-256 a velikostí. |
| `npm test` | Prošlo všech 5 testů pravidel vydání a schválení. |
| `npm run build` | Prošlo; TypeScript, 14 statických stránek, 300 místních odkazů a souborů. |
| `npm run test:browser` proti `npm run preview` na portu 4173 | Prošlo 42 kombinací: 14 CZ/EN stránek při 375, 768 a 1440 px; žádný overflow, axe nález, chyba JS ani chyba sítě. Navíc všech pět nových FAQ v obou jazycích, rozbalení odpovědí a skutečný `gameIssuesUrl`. |
| `npm run test:mobile` | Prošlo; CZ/EN, 390 px i desktop, simulované sdílení, zrušení, schránka, ruční kopírování, čisté adresy, ZIP a tag, SHA-256, axe a režim bez JS. |
| `npm run test:support` | Prošlo; 14 stránek při 320 px a cílené kontroly podpory, mobilních CTA a galerie. První běh narazil na původní očekávání jednoho odkazu hlášení chyby; aktualizováno na dva (FAQ a stávající akce), opakovaný běh prošel. |
| `git diff --check` | Prošlo. |
| Rozsah změn | Žádná změna `src/`, dalších snímků, `og.jpg` ani pracovní kopie hry. |

Výsledky prohlížeče a snímky jsou lokálně v ignorovaném `test-results/`. Testy proběhly headless. Nativní sdílení a doručení do jiné aplikace na fyzickém telefonu nebyly ověřeny.

Produkční nasazení a následná kontrola živého webu čekají na výslovný souhlas se sloučením PR. Místní build ani náhled větve nejsou důkazem produkčního nasazení.
