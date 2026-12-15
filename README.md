# Netwatch

Interaktívny prototyp webovej aplikácie na monitorovanie počítačovej siete. Aplikácia zobrazuje topológiu siete, stav zariadení, bezpečnostné udalosti, riziká, predikciu vývoja a odporúčané opatrenia.

Projekt vznikol podľa digitálneho prototypu vo Figma Design a je implementovaný v Reacte a TypeScripte. Obsahuje simulované lokálne údaje; nepoužíva databázu ani backend.

## Videoprezentácia

**Verejné video (YouTube – Unlisted): https://youtu.be/hioY4akMEv0**

## Hlavný a neštandardný scenár

### Hlavný scenár

1. Otvoriť prihlasovaciu obrazovku cez `#login`.
2. Použiť predvyplnený ukážkový účet a zvoliť **Prihlásiť sa**.
3. V prehľade siete otvoriť zariadenie **PC-02**.
4. Skontrolovať detail zariadenia, bezpečnostné udalosti a záznamy.
5. Prejsť na odporúčania a predikciu ďalšieho vývoja.

### Problémový alebo neštandardný scenár

Prototyp obsahuje stav zariadenia **PC-02 s vysokým rizikom** a samostatný stav **nedostatok údajov**. Používateľ môže z rizikovej topológie prejsť na detail zariadenia, záznamy a odporúčané opatrenia. Stav nedostatku údajov ukazuje, že systém zatiaľ nevie vytvoriť spoľahlivé vyhodnotenie.

Navigácia je prototypová: používa hash adresy a lokálne simulované údaje. Dostupné obrazovky sú:

`#login`, `#overview`, `#monitor`, `#risk`, `#pending`, `#device`, `#logs`, `#security`, `#recommendations`, `#prediction`

### Požiadavky

- Node.js 22
- pnpm 10

### Lokálne spustenie

```bash
git clone https://github.com/4TT4R/odovzdavka_3.git
cd odovzdavka_3
pnpm install
pnpm dev
```

V termináli sa zobrazí lokálna URL aplikácie, štandardne `http://localhost:5173`.

### Produkčný build

```bash
pnpm build
pnpm preview
```

Príkaz `pnpm build` vytvorí produkčný výstup v adresári `dist/`. Adresáre `node_modules/` a `dist/` sú zámerne ignorované Gitom.

## Použité technológie

- React 19
- TypeScript
- Vite
- Bootstrap 5.3.8
- Tailwind CSS 4 utility triedy z exportu
- Inter a IBM Plex Mono

SVG súbory sú uložené lokálne v `public/assets/`. Písma sa načítavajú zo statického CDN služby Figma.

## Štruktúra projektu

```text
src/
├── App.tsx          # hash router a prototypová navigácia
├── index.css        # globálne štýly, písma a responzívne pravidlá
├── main.tsx         # vstup aplikácie a Bootstrap
└── screens/         # desať obrazoviek prototypu
public/
└── assets/          # lokálne SVG aktíva
```

Obrazovky sú oddelené do modulov a centrálne spájané v `App.tsx`. Prechody medzi obrazovkami využívajú Figma node ID a hash adresu, takže konkrétnu obrazovku možno otvoriť aj priamym odkazom.

## Responzivita a prístupnosť

- prihlasovací formulár sa na mobilnej šírke prispôsobí dostupnému priestoru,
- rozsiahle desktopové topológie a tabuľky zostávajú na úzkych displejoch dostupné horizontálnym posunom bez orezania údajov,
- interaktívne prvky prototypovej navigácie sú dostupné klávesmi `Tab`, `Enter` a medzerníkom,
- formulár používa natívne polia, popisy, typ e-mailu a povinné hodnoty,
- viditeľné zvýraznenie fokusu a odkaz „Preskočiť na hlavný obsah“ podporujú ovládanie klávesnicou,
- dekoratívne SVG obrázky majú prázdny alternatívny text, aby ich čítačka obrazovky neopakovala.


### Výsledok a najdôležitejšie zmeny oproti digitálnemu prototypu

Vizuálny návrh bol prevedený do desiatich samostatných React obrazoviek. Pôvodne statické plátna boli prepojené hashovou navigáciou, aby sa dal predviesť celý hlavný scenár aj problémové stavy. Obrázky boli nahradené lokálnymi SVG súbormi a aplikácia dostala produkčný build. Oproti digitálnemu prototypu pribudlo priame otváranie obrazoviek cez URL, reálne formulárové prvky na prihlásení, ovládanie navigácie klávesnicou, viditeľný fokus a mobilné rozloženie prihlasovacej obrazovky.

### Pôvodné rozhodnutie, ktoré sa ukázalo ako nesprávne

Za nesprávne sa ukázalo zachovať export z Figmy ako úplne pevnú desktopovú plochu a používať vizuálne kontajnery namiesto sémantických ovládacích prvkov. Také riešenie síce presne kopírovalo návrh, ale na úzkych displejoch a pri ovládaní klávesnicou bolo slabé. Implementácia preto doplnila responzívne správanie prihlásenia, klávesovú navigáciu, fokus a natívne formulárové polia.

### Nevyriešený problém

Najväčším nevyriešeným problémom zostáva responzívne rozloženie komplexnej topológie a širokých tabuliek. Na mobilnom zariadení sú údaje dostupné horizontálnym posunom, ale nejde o plnohodnotnú mobilnú reorganizáciu obsahu. Prototyp tiež používa simulované údaje a neprihlasuje používateľa proti reálnemu backendu.

### Ďalšia iterácia

V ďalšej iterácii by som otestoval hlavný a rizikový scenár s používateľmi na notebooku aj mobile, vrátane ovládania iba klávesnicou a čítačkou obrazovky. Na základe testovania by som navrhol mobilnú navigáciu, zbaliteľný bočný panel, kartové zobrazenie tabuliek a responzívnu alebo zjednodušenú topológiu. Následne by som overil kontrast, poradie fokusu, zrozumiteľnosť stavových farieb a to, či odporúčania vedú používateľa k správnemu rozhodnutiu.

## Deklarácia použitia generatívnej AI

Pri tvorbe projektu bola použitá generatívna AI, najmä Figma Make, na vytvorenie základnej štruktúry React aplikácie, prevod obrazoviek z návrhu, návrh komponentov a pomocné úpravy zdrojového kódu. AI bola použitá aj na kontrolu navigácie, responzivity, prístupnosti, dokumentácie a formuláciu pracovnej verzie reflexie. Výstupy boli pri
