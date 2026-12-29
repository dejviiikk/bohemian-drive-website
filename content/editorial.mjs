// Website presentation copy, separate from the game's imported news.
export const editorial = {
  cs: {
    summary:
      "Nezávislá česká hra od Dejvax. Za volantem i pěšky po smyšleném Javorovsku.",
    freeWindows: "Zdarma pro Windows 10 / 11",
    downloadShort: "Stáhnout hru",
    mobilePlatform: "Hra běží na počítači s Windows, ne na telefonu.",
    regionQuestion: "Je Javorovsko skutečná oblast?",
    regionText:
      "Bohemian Drive se odehrává v jedné smyšlené české oblasti Javorovsko. Města, vesnice a krajina jsou inspirovány Českem; nejde o mapu skutečných míst.",
    comparisonTitle: "Oprava obrazu: před a po.",
    comparisonIntro:
      "Vlevo 0.1.11 DEV, vpravo 0.1.12 DEV. Skutečné záběry ze hry se stejnou kamerou, časem, počasím a nastavením grafiky.",
    comparisonConditions:
      "1920 × 1080, střední stíny a efekty, Vulkan, Quadro M2200. Snímky byly pouze oříznuty, zmenšeny a označeny ve zdrojové dokumentaci. Statický snímek neukazuje plynulost změn za jízdy.",
    comparisonMore: "Další dvě srovnání: vzdálené křoviny a noční silnice",
    comparisonOriginal: "Původní JPG",
    comparisonLabels: {
      garage: "Vrata lakovny v Javorově — oprava překrývajících se ploch, 11:00.",
      "night-forest": "Lesní cesta — viditelnější struktura korun stromů v noci, 22:30.",
      lod: "Křoviny u řeky ze vzdálenosti 155 metrů, 11:00.",
      "night-road": "Silnice III/3521 — stromy podél silnice v noci, 22:30.",
    },
    cityHeading: "Javorov a cesty kolem něj.",
    cityIntro:
      "Staré Město, sídliště Na Stráni i nové domy Za Parkem. Z města je to jen pár zatáček do Dolan, Lesné, Kamenice nebo Hrádku.",
    countryHeading: "Z asfaltu mezi stromy.",
    countryIntro:
      "Lesní cesty, pole, kopce a údolí Javorové. Změní se povrch, počasí i světlo. Kam pojedeš dál, je na tobě.",
    drivingHeading: "Vyber si auto. Vydej se po svém.",
    carsText:
      "Škoda Octavia II, Škoda Fabia II a Ford Focus. Automatická i manuální převodovka, pohled ze sedadla řidiče a možnost kdykoli vystoupit.",
    activities: [
      ["Volná jízda", "Vlastní trasa, navigace nebo jen další odbočka."],
      ["Práce a tankování", "Rozvážej zásilky, vydělej koruny a doplň palivo."],
      [
        "Výlety a První cesta",
        "Vydej se po zastávkách nebo začni nepovinnou projížďkou pro nové hráče.",
      ],
    ],
    mediaHeading: "Podívej se, jak se hraje.",
    mediaIntro:
      "Krátká ukázka ze hry. Další videa a záběry z vývoje najdeš na oficiálních profilech.",
    watchVideo: "Přehrát na YouTube",
    videoImageNote: "Doprovodný snímek ze hry, verze 0.1.0 DEV.",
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
    regionQuestion: "Is Javorovsko a real region?",
    regionText:
      "Bohemian Drive takes place in one fictional Czech region, Javorovsko. Its towns, villages and countryside are inspired by Czechia; this is not a map of real places.",
    comparisonTitle: "Visual fixes: before and after.",
    comparisonIntro:
      "Left: 0.1.11 DEV. Right: 0.1.12 DEV. Actual gameplay captures with the same camera, time, weather and graphics settings.",
    comparisonConditions:
      "1920 × 1080, medium shadows and effects, Vulkan, Quadro M2200. The source documentation only crops, scales and labels these captures. A still image cannot show how smoothly things change while driving.",
    comparisonMore: "Two more comparisons: distant bushes and the road at night",
    comparisonOriginal: "Original JPG",
    comparisonLabels: {
      garage: "Paint shop gate in Javorov — overlapping surfaces fixed, 11:00.",
      "night-forest": "Forest road — more visible tree foliage at night, 22:30.",
      lod: "Bushes by the river, viewed from 155 metres, 11:00.",
      "night-road": "Road III/3521 — roadside trees at night, 22:30.",
    },
    cityHeading: "Javorov and the roads around it.",
    cityIntro:
      "The Old Town, Na Stráni estate and new houses in Za Parkem. A few bends take you out of town towards Dolany, Lesná, Kamenice or Hrádek.",
    countryHeading: "From asphalt to forest roads.",
    countryIntro:
      "Forest tracks, fields, hills and the Javorová valley. The road surface, weather and light change along the way. Where you go next is up to you.",
    drivingHeading: "Choose a car. Take your own route.",
    carsText:
      "Škoda Octavia II, Škoda Fabia II and Ford Focus. Automatic or manual transmission, a view from the driver’s seat, and the freedom to get out.",
    activities: [
      ["Free driving", "Your own route, navigation or just the next turn."],
      [
        "Jobs and refuelling",
        "Deliver shipments, earn Czech crowns and fill the tank.",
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
    videoImageNote: "Accompanying in-game screenshot, version 0.1.0 DEV.",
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
