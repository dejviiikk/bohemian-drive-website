# Web 0.0.5 — A New Identity

Ověřeno 29. 12. 2026 nad produkčním sestavením. **Nenasazovat dřív, než je hra 0.2.0 veřejně vydaná.**

## Obsah

- Pět vlastních aut, Úpice, Luby, dálnice D41, obchod, autoservis, zrcátka, fotorežim, volant, otázka o značkách v FAQ, nové statistiky mapy.
- 17 snímků z verze 0.2.0. Staré snímky a čtyři srovnání se skutečnými značkami i úplný changelog hry byly z webu odstraněny. Zůstávají v historii gitu.
- Stažení stále nabízí veřejně vydanou verzi 0.1.12. `public/release.json` ani schválení tagu se nezměnily. Novinky 0.2.0 jsou označené „Zatím nevydáno“.
- Volant je popsaný tak, jak je ověřený: jen simulovanými signály, bez skutečného volantu a bez silové odezvy.

## Kontroly

- `npm test`: 5 z 5. `npm run build`: 300 místních odkazů.
- `npm run test:browser`: 42 kombinací stránek a šířek, bez nálezů axe a bez chyb. `test:support`, `test:launch`, `test:theme` prošly.
- `node scripts/check-public.mjs`: bez tokenů, klíčů a osobních cest.
- V sestavených stránkách a obsahu nebyla nalezena jména dřívějších skutečných aut a firem.
- Prohlédnuto na snímcích: úvod (1440 a 375 px), O hře, Novinky, Stažení.

## Po vydání hry 0.2.0

1. `node scripts/sync-content.mjs` z `main`, `npm run sync:release`.
2. Schválení autora pro tag `v0.2.0` v `site.config.mjs`.
3. Testy znovu, potom sloučit do `main`.
