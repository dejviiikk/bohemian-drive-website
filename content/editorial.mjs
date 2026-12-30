// Website presentation copy, separate from the game's imported news.
export const editorial = {
  cs: {
    summary:
      "Nezávislá česká hra od Dejvax. Za volantem i pěšky po smyšleném Javorovsku.",
    freeWindows: "Zdarma pro Windows 10 / 11",
    downloadShort: "Stáhnout hru",
    mobilePlatform: "Hra běží na počítači s Windows, ne na telefonu.",
    sendToPC: "Pošli si to do počítače",
    copyLink: "Kopírovat odkaz",
    shareDone: "Odkaz předán ke sdílení. Otevři ho na počítači s Windows.",
    shareCancelled: "Sdílení zrušeno. Odkaz můžeš zkopírovat.",
    linkCopied: "Odkaz zkopírován. Otevři ho na počítači s Windows.",
    copyManually: "Automatické kopírování není dostupné. Zkopíruj označený odkaz ručně.",
    downloadAddress: "Odkaz ke stažení pro počítač",
    startLink: "Jak hru spustit",
    hashHowTo: "Ve složce se staženým instalátorem otevři PowerShell a použij příkaz níže. Získaný otisk musí souhlasit s SHA-256 uvedeným u instalátoru.",
    startReport: "Hra nefunguje? Nahlásit chybu",
    regionQuestion: "Je Javorovsko skutečná oblast?",
    regionText:
      "Bohemian Drive se odehrává v jedné smyšlené české oblasti Javorovsko. Města, vesnice a krajina jsou inspirovány Českem; nejde o mapu skutečných míst.",
    brandsQuestion: "Jsou auta a firmy ve hře skutečné?",
    brandsText:
      "Ne. Od verze 0.2.0 jsou všechny firmy, automobilky i auta vymyšlené pro tuto hru. Uložená jízda ze starší verze zůstane: auto dostane nové jméno a podobu, peníze, kilometry i objevená místa se nemění.",
    lineupTitle: "Dvě automobilky, které jinde nenajdeš.",
    lineupIntro:
      "Dravan a Karvela existují jen v Javorovsku. Každé ze sedmi aut má vlastní motor, zvuk, převodovku a poháněná kola.",
    lineup: {
      raroh: "Rodinný kombík s naftovým motorem.",
      postolka: "Malé auto do města i na okresky.",
      nerio: "Hatchback, který rád vytáčí motor.",
      lunak: "Liftback z konce devadesátých let. Střešní okno se otevírá klávesou N.",
      bresna: "Terénní kombík na polní cesty.",
      kane: "Starší sedan z první poloviny osmdesátých let s pohonem zadních kol.",
      orlovec: "Dodávka na balíky s dvoukřídlými zadními dveřmi.",
    },
    cityHeading: "Javorov a cesty kolem něj.",
    cityIntro:
      "Staré Město, sídliště Na Stráni, domy Za Parkem a nová čtvrť U Nádraží s hlavním nádražím. Z města je to jen pár zatáček do Dolan, Lesné nebo Kamenice, dál přes Hrádek do Zádolí a do Úpice.",
    countryHeading: "Z asfaltu mezi stromy.",
    countryIntro:
      "Lesní cesty, pole, kopce a údolí Javorové. Změní se povrch, světlo i počasí, od slunce až po sníh. Kam pojedeš dál, je na tobě.",
    drivingHeading: "Vyber si auto. Vydej se po svém.",
    carsText:
      "Sedm aut dvou smyšlených automobilek, Dravan a Karvela. Automatická i manuální převodovka, pohled ze sedadla řidiče a možnost kdykoli vystoupit.",
    activities: [
      ["Volná jízda", "Vlastní trasa, navigace nebo jen další odbočka."],
      ["Práce a tankování", "Rozvážej balíky a jídlo nebo voz lidi taxíkem. Pokaždé jiná práce."],
      [
        "Výlety a První cesta",
        "Vydej se po zastávkách nebo začni nepovinnou projížďkou pro nové hráče.",
      ],
    ],
    mediaHeading: "Podívej se, jak se hraje.",
    mediaIntro:
      "Krátká ukázka ze hry. Další videa a záběry z vývoje najdeš na oficiálních profilech.",
    watchVideo: "Přehrát na YouTube",
    videoImageNote: "Doprovodný snímek ze hry, verze 0.2.2 DEV. Není z tohoto videa.",
    socialDescriptions: {
      youtube: "Herní videa",
      instagram: "Obrázky a záběry",
      tiktok: "Krátká videa ze hry",
    },
    supportLead: "Pomoc hráčům",
    supportIntro:
      "Od prvního stažení po hlášení chyby. Vyber, co právě potřebuješ.",
    helpNav: [
      "Instalace",
      "Spuštění a problémy",
      "Logy a diagnostika",
      "Chyby a návrhy",
    ],
    installHelpTitle: "První spuštění",
    installHelp: [
      [
        "Stáhni hru pro Windows",
        "Otevři stránku Stažení a zvol instalátor. Stahuje se přímo z oficiálního GitHub vydání. Pro telefon nebo macOS hra určená není.",
      ],
      [
        "Nainstaluj ji",
        "Otevři BohemianDrive-Setup.exe a projdi instalací. Práva správce nejsou potřeba. Windows může upozornit na nepodepsaný program — nejdřív zkontroluj zdroj a otisk souboru na stránce Stažení.",
      ],
      [
        "Vydej se na První cestu",
        "Spusť hru přes zástupce a zkus nepovinnou úvodní projížďku Javorovem. Kdykoli ji můžeš ukončit.",
      ],
    ],
    zipHelp:
      "Nechceš instalaci? ZIP rozbal celý do vlastní složky a otevři BohemianDrive.exe. Samotné spuštění souboru uvnitř ZIPu nestačí.",
    updatesHelp:
      "Aktualizace se kontrolují při spuštění. Nový balíček si hra stáhne, ověří a nainstaluje sama před jízdou. Není potřeba ručně stahovat každou verzi. Bez internetu se spustí, pokud už neví o novější aktualizaci.",
    diagnosticsTitle: "Jak najít zprávu o problému",
    diagnosticSteps: [
      "Když hra běží: otevři Esc → Systém a zkopíruj diagnostickou zprávu. Hra sama nic neodesílá.",
      "Když se nespustí: stiskni ve Windows Win + R, vlož %APPDATA%\\BohemianDrive a potvrď Enter.",
      "Najdi startup.log (poslední spuštění) a crash.log (pády). Před zveřejněním zkontroluj, že neobsahují osobní cesty nebo jiné citlivé údaje.",
    ],
    savesHelp:
      "Ve stejné složce jsou settings.json (nastavení), save.json (uložená jízda) a složka screenshots. Před změnami si uloženou jízdu zálohuj.",
    knownTitle: "Ověřené omezení",
    knownText:
      "Na Intel HD Graphics P630 byl reprodukován pád Vulkan ovladače při startu. Vyzkoušej náhradní DirectX 12 nebo bezpečný režim níže. Podporu všech starších karet ani konkrétního volantu zatím neslibujeme.",
    reportIntro:
      "Popiš, co jsi udělal, co se stalo a co jsi očekával. Přidej verzi hry, Windows, grafickou kartu a diagnostickou zprávu. Hlášení na GitHubu je veřejné a potřebuje účet.",
    suggestionTitle: "Máš nápad na zlepšení?",
    suggestionText:
      "Napiš, co bys chtěl změnit a jak by ti to při hraní pomohlo. Návrhy posílej jako samostatnou zprávu, aby se nemíchaly s hlášením chyb.",
    suggestionLink: "Poslat návrh",
    aboutLead: "Javorovsko, za volantem i pěšky.",
    downloadLead: "Bohemian Drive pro Windows.",
    newsLead: "Z vývoje hry.",
    latest: "Poslední změny",
    rightsLead: "Pro firmy a vlastníky práv",
    privacyLead: "Soukromí na tomto webu",
  },
  en: {
    summary:
      "An independent Czech game by Dejvax. Drive and walk through the fictional Javorovsko region.",
    freeWindows: "Free for Windows 10 / 11",
    downloadShort: "Download the game",
    mobilePlatform: "The game runs on a Windows PC, not on a phone.",
    sendToPC: "Send it to your computer",
    copyLink: "Copy link",
    shareDone: "Link passed to sharing. Open it on your Windows PC.",
    shareCancelled: "Sharing cancelled. You can copy the link instead.",
    linkCopied: "Link copied. Open it on your Windows PC.",
    copyManually: "Automatic copying is unavailable. Copy the selected link manually.",
    downloadAddress: "Download link for your computer",
    startLink: "How to start the game",
    hashHowTo: "Open PowerShell in the folder containing the downloaded installer and use the command below. The result must match the installer's SHA-256 shown on this page.",
    startReport: "Game not working? Report a bug",
    regionQuestion: "Is Javorovsko a real region?",
    regionText:
      "Bohemian Drive takes place in one fictional Czech region, Javorovsko. Its towns, villages and countryside are inspired by Czechia; this is not a map of real places.",
    brandsQuestion: "Are the cars and companies real?",
    brandsText:
      "No. Since version 0.2.0 every company, car maker and car is invented for this game. A drive saved in an older version stays: the car gets a new name and look, while money, kilometres and discovered places do not change.",
    lineupTitle: "Two car makers you will not find elsewhere.",
    lineupIntro:
      "Dravan and Karvela exist only in Javorovsko. Each of the seven cars has its own engine, sound, gearbox and driven wheels.",
    lineup: {
      raroh: "A family estate with a diesel engine.",
      postolka: "A small car for the town and country roads.",
      nerio: "A hatchback that likes high revs.",
      lunak: "A liftback of the late nineties. The N key opens its sunroof.",
      bresna: "An off-road estate for field roads.",
      kane: "An older saloon of the early eighties with rear-wheel drive.",
      orlovec: "A van for parcels with two rear doors.",
    },
    cityHeading: "Javorov and the roads around it.",
    cityIntro:
      "The Old Town, Na Stráni estate, the houses of Za Parkem and the new U Nádraží quarter with the main station. A few bends take you out of town towards Dolany, Lesná or Kamenice, and on past Hrádek to Zádolí and Úpice.",
    countryHeading: "From asphalt to forest roads.",
    countryIntro:
      "Forest tracks, fields, hills and the Javorová valley. The road surface, the light and the weather change along the way, from sunshine to snow. Where you go next is up to you.",
    drivingHeading: "Choose a car. Take your own route.",
    carsText:
      "Seven cars of two invented makers, Dravan and Karvela. Automatic or manual transmission, a view from the driver’s seat, and the freedom to get out.",
    activities: [
      ["Free driving", "Your own route, navigation or just the next turn."],
      [
        "Jobs and refuelling",
        "Deliver parcels and meals or drive people in a taxi. Different work every time.",
      ],
      [
        "Trips and First journey",
        "Follow a route between stops or try an optional introduction for new players.",
      ],
    ],
    mediaHeading: "See the game in motion.",
    mediaIntro:
      "A short look at the game. Find more videos and development footage on the official profiles.",
    watchVideo: "Watch on YouTube",
    videoImageNote: "Accompanying in-game screenshot, version 0.2.2 DEV. It is not from this video.",
    socialDescriptions: {
      youtube: "Gameplay videos",
      instagram: "Screenshots and footage",
      tiktok: "Short gameplay videos",
    },
    supportLead: "Player help",
    supportIntro:
      "From your first download to reporting a problem. Choose what you need.",
    helpNav: [
      "Installation",
      "Launch problems",
      "Logs and diagnostics",
      "Bugs and suggestions",
    ],
    installHelpTitle: "Getting started",
    installHelp: [
      [
        "Download for Windows",
        "Open the Download page and choose the installer. It comes directly from the official GitHub release. The game is not made for phones or macOS.",
      ],
      [
        "Install the game",
        "Open BohemianDrive-Setup.exe and follow the installer. Administrator rights are not needed. Windows may warn about the unsigned program — first check the source and file checksum on the Download page.",
      ],
      [
        "Try First journey",
        "Launch the game using its shortcut and try the optional introduction drive through Javorov. You can leave it at any time.",
      ],
    ],
    zipHelp:
      "Prefer no installation? Extract the entire ZIP into a folder, then open BohemianDrive.exe. Running the file from inside the ZIP is not enough.",
    updatesHelp:
      "The game checks for updates on launch. It downloads, verifies and installs a new package before driving, so you do not need to download each version yourself. It starts offline if it does not already know about a newer update.",
    diagnosticsTitle: "Finding a diagnostic report",
    diagnosticSteps: [
      "If the game runs, open Esc → System and copy the diagnostic report. The game sends nothing automatically.",
      "If it will not start, press Win + R in Windows, paste %APPDATA%\\BohemianDrive and press Enter.",
      "Find startup.log (the last launch) and crash.log (crashes). Before sharing them, check for personal paths or other sensitive information.",
    ],
    savesHelp:
      "The same folder contains settings.json (settings), save.json (your saved drive) and the screenshots folder. Back up your saved drive before making changes.",
    knownTitle: "Verified limitation",
    knownText:
      "A Vulkan driver crash on launch was reproduced on Intel HD Graphics P630. Try the DirectX 12 fallback or Safe Mode below. Support for every older GPU or a particular wheel is not guaranteed.",
    reportIntro:
      "Explain what you did, what happened and what you expected. Include the game version, Windows version, GPU and diagnostic report. GitHub reports are public and require an account.",
    suggestionTitle: "Have an idea for the game?",
    suggestionText:
      "Describe what you would change and how it would help you play. Send ideas separately so they do not get mixed with bug reports.",
    suggestionLink: "Send a suggestion",
    aboutLead: "Javorovsko, behind the wheel and on foot.",
    downloadLead: "Bohemian Drive for Windows.",
    newsLead: "From the game’s development.",
    latest: "Latest changes",
    rightsLead: "For companies and rights holders",
    privacyLead: "Privacy on this website",
  },
};
