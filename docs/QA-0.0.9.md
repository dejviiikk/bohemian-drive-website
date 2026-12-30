# Web 0.0.9 — Hra 0.4.0

Ověřeno 30. 12. 2026 na Windows. Nasazení čeká na souhlas vlastníka.

## Obsah

- Novinky (27 verzí), úvod, O hře a galerie odpovídají hře 0.4.0: náhodné zakázky, dodávka Dravan Orlovec, restaurace, tuning Vačkárna, nálepky a vlastní značky. Sedm aut.
- Pět nových snímků je ze sestavení 0.4.0.
- Rada u auta, které nereaguje, odkazuje na nejnovější verzi.
- `test:support` čeká sedm aut.

## Kontroly

| Kontrola | Výsledek |
| --- | --- |
| `npm run build` | v pořádku, 320 místních odkazů a souborů |
| `npm test` | 5 z 5 |
| `test:browser`, `test:launch`, `test:support`, `test:theme`, `test:mobile` | prošly, bez porušení axe |

Testy běžely se zablokovaným přímým stažením, protože 0.4.0 není veřejná a není pro ni schválený tag. Po vydání hry: `npm run sync:release`, schválený tag v `downloadRightsApproval`, nové sestavení a testy.

Nezkoušeno: skutečný telefon, Safari a Firefox.
