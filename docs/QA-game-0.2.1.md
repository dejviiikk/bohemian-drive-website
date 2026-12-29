# Synchronizace veřejné hry 0.2.1 DEV

Vlastník dne 29. 12. 2026 výslovně schválil zveřejnění přímých odkazů na instalátor a ZIP pro tag `v0.2.1`. Web zůstává ve verzi 0.0.6.

- `npm run sync:release` anonymně stáhl oba veřejné soubory a ověřil skutečný počet bajtů a SHA-256 proti GitHub digestům. Instalátor: 90 309 743 bajtů, `d660b46f52400c74df07230f1dda11f7a6c50e42907d336d4f78b97349ab35b9`. ZIP: 138 349 892 bajtů, `6ffcdf8f3031d1b5267573f503341e8ceb9f582be66573d02b3e200902d88027`.
- `npm run sync:content` importoval 24 dvojjazyčných novinek z commitu `b0b30b71c39597c21958792f947c69670201f721` vzdálené větve `main`. Aktuální vývojová i veřejná verze je 0.2.1. Statistiky mapy se nezměnily a odpovídají README tohoto commitu.
- Přímé odkazy mají neměnnou cestu `/releases/download/v0.2.1/`. Schválení v `site.config.mjs` zůstává omezené na konkrétní tag.
- UI, mobilní sdílení a skutečné fotografie hry se nemění. Původní snímky mají nadále označení 0.2.0 DEV. Nový obsah není prezentovaný pomocí vymyšlených obrázků.
- Ověření: `npm test`, `npm run build`, `test:browser`, `test:support`, `test:theme`, `test:launch`, `test:mobile`, `scripts/check-public.mjs` a `git diff --check`. Balíčky se neukládají do webu.

Aktualizace navazuje na výslovný souhlas vlastníka se zveřejněním přímých odkazů pro `v0.2.1`; publikuje se přes PR do `main` po úspěšných kontrolách. Limity testování fyzického telefonu popisuje `QA-0.0.6.md`.
