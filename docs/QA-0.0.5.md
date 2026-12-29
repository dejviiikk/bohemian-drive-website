# Web 0.0.5 — A New Identity

Ověřeno 29. 12. 2026 nad produkčním sestavením. Hra 0.2.0 je od 29. 12. 2026 veřejně vydaná.

## Obsah

- Pět vlastních aut, Úpice, Luby, dálnice D41, obchod, autoservis, zrcátka, fotorežim, volant, otázka o značkách v FAQ, nové statistiky mapy.
- 17 snímků z verze 0.2.0. Staré snímky a čtyři srovnání se skutečnými značkami i úplný changelog hry byly z webu odstraněny. Zůstávají v historii gitu.
- Stažení nabízí veřejně vydanou verzi 0.2.0. Autor tag `v0.2.0` výslovně schválil 29. 12. 2026.
- Volant je popsaný tak, jak je ověřený: jen simulovanými signály, bez skutečného volantu a bez silové odezvy.

## Kontroly

- `npm test`: 5 z 5. `npm run build`: 300 místních odkazů.
- `npm run test:browser`: 42 kombinací stránek a šířek, bez nálezů axe a bez chyb. `test:support`, `test:launch`, `test:theme` prošly.
- `node scripts/check-public.mjs`: bez tokenů, klíčů a osobních cest.
- V sestavených stránkách a obsahu nebyla nalezena jména dřívějších skutečných aut a firem.
- Prohlédnuto na snímcích: úvod (1440 a 375 px), O hře, Novinky, Stažení.

## Vydání

Obsah je synchronizovaný z `main` hry. ZIP i instalátor byly anonymně stažené a souhlasí s velikostí a SHA-256. Testy výše běžely znovu po této změně.
