# Web 0.0.8 — Hra 0.3.0, Auto nereaguje, krátké FAQ

Ověřeno 30. 12. 2026 na Windows. Základ webu: `f6f8f89a0b2ba48da24f33e48fa1b154c32ec03c` (0.0.7). Nasazení do produkce neproběhlo.

## Obsah

- Podpora (CZ/EN) má nový oddíl „Auto nereaguje nebo motor vytáčí“: odpojit herní ovladače, vyzkoušet klávesnici, připojovat ovladače po jednom, poslat log a verzi. Text neuvádí příčinu a neslibuje opravu.
- Otázky o hře (Windows, volant, Steam a prohlížeč, cena, hlášení chyby, smyšlená oblast, smyšlené značky) jsou v oddílu „Krátce o hře“, oddělené od potíží se spuštěním.
- Odpověď o volantu říká, že na skutečném zařízení vyzkoušený není.
- `test:browser` hledal vypnuté tlačítko ke stažení v šířce telefonu, kde je schované. Kontroluje ho teď v šířce počítače.
- Obsah odpovídá veřejné hře 0.3.0 DEV: 26 verzí novinek, čísla mapy z README hry, šest aut, šest výletů, železnice, Zádolí, taxi, sníh a filmový režim. Sedm nových snímků pochází z veřejného sestavení 0.3.0.
- Text o nereagujícím autě doporučuje nejdřív aktualizaci na 0.3.0, kde ovladač bez kalibrace nedrží plyn ani brzdu. Netvrdí, že to byla příčina u hráčů.
- Přímé odkazy pro `v0.3.0` **čekají na výslovné potvrzení vlastníka**: `downloadRightsApproval` v `site.config.mjs` je zatím pro `v0.2.2`, takže tlačítka ke stažení jsou do té doby vypnutá.

## Kontroly

| Kontrola | Výsledek |
| --- | --- |
| `npm run build` | v pořádku, 312 místních odkazů a souborů |
| `npm test` | 5 z 5 |
| `test:browser`, `test:launch`, `test:support`, `test:theme`, `test:mobile` | prošly, bez porušení axe |
| Šířka 320, 375 a 1280 px | bez vodorovného posunu; úvod, O hře, podpora a stažení prohlédnuté |
| 13 externích odkazů | všechny odpověděly 200 |

Nezkoušeno: skutečný telefon, Safari a Firefox.

Prohlížečové sady běžely nad místním sestavením s dočasně povolenými odkazy `v0.3.0`. Odevzdaný stav s vypnutým stahováním prošel `npm run build`, `npm test` a `test:browser`.
