

<!-- bohemian-drive-central -->
## Bohemian Drive — centrální skill
Při každé práci na Bohemian Drive nejprve načti aktuální `SKILL.md` z https://github.com/dejviiikk/bohemian-drive-skill.
Codex i Claude používají jeden skill a jednu větev `data`; pravidla zde neduplikuj.
Lokální klon najdi přes `BOHEMIAN_DRIVE_SKILL`, sourozenecký `bohemian-drive-skill`
nebo `~/.local/share/bohemian-drive/skill`. Chybějící klon stáhni jednou z uvedeného
originu. Před aktualizací ověř SHA main; nikdy nepřepisuj necommitnutou práci.
Spusť `scripts/activate.py --data <sdílená-data> --say "<celý požadavek>"` z klonu skillu.
„Udělej mi další update“ spouští Autonomous Director, nikoli jen návrh promptu.
Čti pouze reference vrácené routerem. Úkoly z `director_runtime.py next` skutečně
proveď a zaznamenej důkazy; pokračuj až k reportu nebo konkrétní překážce.
Issues `bohemian-drive-downloads` a každý jejich komentář mají prioritu.
