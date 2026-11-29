# Verdiend — grote Scriptable-widget voor astyle

Een **grote widget** op je iPhone-startscherm met vier bedragen:

- **vandaag** — loopt live mee met je gewerkte tijd;
- **deze week** — maandag t/m vandaag;
- **deze maand** — de 1e van de maand t/m vandaag;
- **dit jaar** — 1 januari t/m vandaag.

Het tarief komt uit je astyle-app (standaard € 13/uur). Vandaag telt ook mee in week, maand en jaar.

## Snelle stand van zaken (29 nov 2026)

Lees dit eerst als je later terugkomt:

- **Widget:** Scriptable `Verdiend vandaag`, versie **v17**, grote widget. Script staat op GitHub (`verdiend-vandaag.js`); voetregel eindigt op `v17`. Vraagt op de kwartgrenzen opnieuw data op; iOS bepaalt het echte refreshmoment. De live teller loopt ondertussen gewoon door.
- **Lockscreen-widget:** `scriptable/verdiend-lockscreen.js` (versie **L10**) — alléén het bedrag van vandaag, groot op een witte achtergrond met donkere letters. Automatisch passend bij de gekozen lockscreen-maat. Vraagt hoogstens elk kwartier opnieuw op.
- **iOS-app:** `index.html` op GitHub Pages, commits `b1c939d` + `4bd024a` + `c0ba702` + `bb7c21c` + `7054804` + `fa9a8c9` + `6c0ca97` + `2af21f4` + widget-code `5d813d8` + `1392e39` (laatste reparatieronde; ook `sw.js`, `manifest.webmanifest`, `app.py` en beide widgets). Service worker is *network-first*, dus heropenen van de app haalt de nieuwe versie op. Bevat: geen dubbele widget-posts, pc-verwijderingen en -wijzigingen komen door, invoer blijft bewaard bij weggaan/tariefwissel, betere validatie, een leeg beginuur dat echt wist (met `clear` naar de widget), direct pc-herstel via de koppelcode en geen verouderde Safari-kopie die het widget-topic overschrijft. Het privé-widget-topic is verwijderd. Nieuw in `1392e39`: nachtregels gelijk met de widgets, strenge datumvalidatie, editor beschermen tijdens pc-ophalen, toastwachtrij, geen ntfy-caching in de service worker en snapshots ouder dan 24 uur worden geweigerd.
- **Apple Watch:** Complica-brug toegevoegd in `63d27b2` + `4766bde`, verfijnd in `a5763af`; gratis variant toegevoegd en daarna verrijkt met de basisvelden die Complica nodig heeft. Er is ook een losse witte variant voor wie kleur wil proberen. `complicatie.json`, `complicatie-gratis.json` en `complicatie-wit.json` worden elke 15 minuten ververst uit het publieke widget-topic. Gebruik voor de **gratis** Complica-laag de URL `https://raw.githubusercontent.com/toshalbir/astyle/main/complicatie-gratis.json` (zonder `refs/heads`; dat pad leverde een oude kopie op).
- **iOS-agenda:** knop **Zet in agenda** in de dag-editor + `agenda.js` voor Scriptable. Maakt één afspraak **Werkuren** in je standaard agenda met begin/eind als tijd en klantnamen in de notities; bij opnieuw klikken wordt die afspraak bijgewerkt. Alleen lokaal — geen klantgegevens naar ntfy, GitHub of de pc-koppeling. De knop gebruikt `scriptable:///run?scriptName=agenda` (niet de universal link), de service-worker-cache is `werkuren-v9`, het icoon heeft weer een **A** en de badge toont de hele uren van de lopende week; het Scriptable-script is versie 4.
- **Windows-app:** geïnstalleerd in `C:\Users\toshk\Bouw\A-style uren\`, titel **versie 2026-11-28 volledige fix**. Bevat: zondagregel, weektotaal, widget-jaartotaal, versleutelde snapshot-zender pc → iPhone (alle pc-dagen) en een **datum in de herstelbestandnaam** (`werkuren-pc-snapshot-JJJJ-MM-DD.json`). Backup van de vorige exe: `C:\Users\toshk\Bouw\A-style uren backup-voor-alles-fix-2026-11-28\`. Nieuw in `1392e39`: per-record `updated` (pc zet telefoonwijzigingen niet meer terug), atomische writes, geen modale dialogen bij automatische sync, het widget-topic hoogstens één keer per half uur en de snapshot wordt bij elke wijziging geschreven.
- **Koppeling:** de 24-teken koppelcode en het controlegetal staan in `C:\Users\toshk\AppData\Local\WerkurenKlanten\instellingen.json` (en in de Windows-app onder **Koppelcode**).
- **Aandachtspunten:** ntfy bewaart berichten ~12 uur — houd de Windows-app af en toe open. De iPhone verstuurt pas na ~4 seconden. De telefoon bewaart zelf maar ~28 dagen; het jaartotaal komt daarom van de pc. Tikken op een widget is niet betrouwbaar: iOS opent soms de agenda. Gebruik het appicoon om de app te openen. `widget.url` is uit de scripts verwijderd; eerdere stappen voor **Bij interactie ▸ Open URL** zijn niet nodig voor de urenregistratie.
- **Niet vergeten:** geen klant-/aankoopgegevens naar het publieke widget-topic; alleen naar het versleutelde `-pc`-kanaal.

### Laatste reparatieronde (28 nov 2026, commit `1392e39`)

- **Getest:** `deno check` op beide widgets, `sw.js` en het script uit `index.html`; `python -m py_compile` op `app.py`; 14 gedragstesten voor de iOS-rekenregels en helper-tests voor de Windows-tijdvergelijking. Alles slaagde.
- **Gebouwd:** PyInstaller 6.22.3 (`--onedir --windowed`), geïnstalleerd in `C:\Users\toshk\Bouw\A-style uren\` met een backup naast die map.
- **Geüpload:** `index.html`, `manifest.webmanifest`, `sw.js`, `app.py`, `verdiend-vandaag.js` en `verdiend-lockscreen.js` naar `toshalbir/astyle`. Alle zes bestanden zijn na de upload byte-identiek aan de lokale kopie (SHA-256-controle).
- De widget-tap is niet verder aangepast, zoals afgesproken: iOS opent bij tikken soms de agenda. Open de app dus via het appicoon; eerdere stappen voor **Bij interactie ▸ Open URL** zijn niet nodig voor de urenregistratie.

### Agenda-koppeling (29 nov 2026)

- **Nieuw:** knop **Zet in agenda** onder de invoervelden van een dag en het Scriptable-script `agenda.js`. De web-app zelf mag op iPhone niet naar de Agenda schrijven; Scriptable mag dat wel.
- **Getest:** `deno check` op `agenda.js` en op het inline script uit `index.html`; vijf gedragstesten slaagden (aanmaken, bijwerken zonder dubbele afspraak, nachtdienst naar de volgende dag, fout tijdstip en ontbrekende gegevens).
- **Privacy:** datum, beginuur, einduur en klantnamen gaan rechtstreeks van de app naar Scriptable. Niets naar het publieke widget-topic, GitHub of het versleutelde `-pc`-kanaal.

## Waarom een widget en geen appicoon?

iOS laat een app niet toe om zijn eigen icoon continu te verversen of om willekeurige tekst in een icoon te zetten. Widgets mogen wel dynamische informatie tonen. De widget:

- haalt de uren op uit je eigen app via hetzelfde ntfy-kanaal dat je telefoon en pc al gebruiken;
- toont een **live teller** (uren:minuten) die doorloopt zonder dat de widget ververst;
- vernieuwt de **eurobedragen** bij elke widget-refresh. iOS bepaalt het exacte moment; de vraag is op de kwartgrenzen (niet elke 3 minuten). iOS houdt een maximum aan refreshes per dag aan.

## Hoe het werkt

```
astyle op iPhone (uren ingevuld / hersteld van pc)
        │  na ~2,5 seconden
        ├──────────────┐
        ▼              │
ntfy-topic wu-widget-4e91c7a2b8d60f35
        │  telefoon: datum + begin/einduur van vandaag,
        │            uren van deze week en maand
        │  pc: volledig jaartotaal (yearMin)
        ▼
Scriptable-widget (groot)
        │
        ▼
€ vandaag · € deze week · € deze maand · € dit jaar
```

Er komt **geen server, token of account** bij kijken. Je koppelcode en klantgegevens worden niet verstuurd.

## Installatie

### 1. Patch je astyle-app opnieuw

Vervang in je GitHub-repo `toshalbir/astyle` deze bestanden:

- [`astyle-patch/index.html`](astyle-patch/index.html)
- [`astyle-patch/manifest.webmanifest`](astyle-patch/manifest.webmanifest) → geeft de app de naam **Astyle uren**
- `astyle-patch/sw.js` zit nu wél in het pakket: network-first, cached alléén GET van dezelfde origin met een OK-response, dus ntfy wordt niet meer gecachet.
- `astyle-patch/icon-180.png`, `icon-192.png`, `icon-512.png` → icoon: blauw met witte **A** in een ring, **zonder “test”** (versie 2026-11-29)

Deze versie van de patch:

- gebruikt hetzelfde `WIDGET_TOPIC`;
- stuurt na elke opslag (minimaal 2,5 s wachttijd) `{date, start, end, rate, records, yearMin}` naar ntfy;
- `records` bevat alleen de datums en begin-/einduren van **deze week en deze maand**;
- `yearMin` is het totaal aantal minuten van **dit hele jaar** — één getal, geen extra gegevens;
- laat de rest van je app ongewijzigd: zelfde opslag, zelfde versleutelde pc-sync, zelfde koppelcode.

### Icoon en badge (29 nov 2026)

- Het appicoon is weer **blauw met een witte A** in de ring (de euro is weg). De service-worker-cache is `werkuren-v9`, zodat iOS de nieuwe iconen ophaalt.
- In de kop van de app staat één keer een knop **Badge aanzetten**. iOS 16.4+ toont een badge op het appicoon alléén als je daar **meldingen** voor toestaat — dat is een iOS-regel, ook al versturen we geen meldingen.
- De badge toont het aantal **hele uren van de lopende week**, afgerond (bij 32,5 uur → `33`). Hij verandert mee zodra je een tijd wijzigt en wordt gewist bij 0 uur.
- De badge werkt alléén als de app op je **startscherm** staat, niet in een losse Safari-tab. iOS verbergt de badge ook als je hem zelf uitzet in Instellingen ▸ Meldingen; dat kunnen we niet detecteren.
- **Let op:** een icoon verwijderen en opnieuw toevoegen maakt op iOS een **nieuwe, lege opslagcontainer**. Doe dat dus alléén na **Naar pc sturen**, en haal daarna de data weer op. Als alleen het oude €-icoon blijft staan, is dat minder erg dan je uren kwijt zijn.
- Herstelbug opgelost: als een dag-editor leeg openstond, werd die dag vroeger overgeslagen bij *Nieuwste pc-data ophalen*. Nu wordt alléén een dag met echte lokale data of een bewuste wissing beschermd; een lege editor wordt gewoon uit de pc-snapshot gevuld.
- Bij het openen van de app zijn **alle dagen dicht**. Tik je op een dag, dan scrollt die dag naar **boven in beeld**, zodat de invoervelden meteen zichtbaar zijn. *Deze week* doet hetzelfde voor vandaag. De dag stopt met een marge die in JavaScript gemeten wordt uit `env(safe-area-inset-top) + 24px`. In de home-screen-app op iOS is dat minimum 59 px + 24 px, zodat de naam niet meer achter de Dynamic Island / statusbalk verdwijnt of wazig wordt; in een losse Safari-tab blijft de kleinere marge. In de kop van de app staat de versie (**v9**), zodat je kunt zien of de nieuwste code echt geladen is.

Controleer na het uploaden: sluit de iOS-app en open hem opnieuw. Kijk na ~3 seconden op  
`https://ntfy.sh/wu-widget-4e91c7a2b8d60f35/json?poll=1&since=all`  
Je ziet dan een bericht met een `"records"`-veld.

Omdat de appnaam verandert: verwijder daarna het oude **Werkuren test**-icoon van je startscherm en voeg de app opnieuw toe via Safari ▸ `https://toshalbir.github.io/astyle/` ▸ **Deel ▸ Voeg toe aan startscherm**. Je uren blijven behouden via de pc-koppeling.

### 2. Scriptable-bestand bijwerken

1. Zet [`scriptable/verdiend-vandaag.js`](scriptable/verdiend-vandaag.js) in je `astyle`-repo (root).
2. Installeer **Scriptable** (gratis, App Store) als je het nog niet hebt.
3. Open op je iPhone in Safari:  
   `https://raw.githubusercontent.com/toshalbir/astyle/refs/heads/main/verdiend-vandaag.js?fresh=12a`
   (de `?fresh=12a` voorkomt dat Safari een oude kopie gebruikt)
4. Alles selecteren ▸ kopiëren ▸ open Scriptable ▸ open **Verdiend vandaag** ▸ plak ▸ noem het gerust **Verdiend vandaag**.

### 3. De grote widget plaatsen

1. Lang drukken op een lege plek op je startscherm ▸ **Bewerken** ▸ **Widget toevoegen**.
2. Kies **Scriptable** ▸ **grote maat** ▸ **Widget toevoegen**.
3. Lang drukken op de widget ▸ **Widget bewerken** ▸ kies het script **Verdiend vandaag**.
4. In datzelfde scherm: **Bij interactie** (soms *When Interacting*) ▸ **Open URL** ▸ plak `webapp://toshalbir.github.io/astyle/`.

Had je al een kleine widget? Verwijder die en voeg een grote toe. Werkt de tik niet? Gebruik dan als fallback-URL `shortcuts://run-shortcut?name=Astyle%20Open` (zie hieronder).

### 4. Gebruik

Vul je beginuur in zoals je gewend bent in astyle (`8`, `08:00` of `08:15` werkt allemaal). Binnen ~3 seconden staat het in ntfy. De teller loopt live; de bedragen springen bij de volgende refresh mee. De voetregel eindigt op **v17**.

Vul je ook een einduur in, dan stopt de telling daar en toont de widget `gewerkt · klaar`.

Zie je **“VERDIEND · VERSE APP NODIG”**? Dan staat er nog een oud ntfy-bericht zonder `records`. Open de bijgewerkte iOS-app één keer en vul/controleer een beginuur — daarna verdwijnt die melding.

### 5. Je uren in de iOS-agenda zetten

De web-app kan zelf niet in de Agenda schrijven; Scriptable wel. Daarom:

1. Maak in Scriptable een nieuw script en noem het precies **agenda**. Plak de inhoud van [`scriptable/agenda.js`](scriptable/agenda.js)  
   (raw: `https://raw.githubusercontent.com/toshalbir/astyle/main/agenda.js?fresh=20261129c`).
   Gebruik die `fresh`-parameter, anders cached Safari een oude kopie. Vervang de **volledige** inhoud van het bestaande `agenda`-script; de eerste regel moet zijn: `var ASTYLE_AGENDA_VERSION = 4;`
2. Open het script één keer in Scriptable en sta calendar-toegang toe als iOS daarom vraagt.
3. Open in de astyle-app een dag en vul beginuur, einduur en klanten in.
4. Tik onder de invoervelden op **Zet in agenda**. Je standaard agenda krijgt een afspraak **Werkuren**: begin- en einduur als tijd, klantnamen in de notities.
5. Tik je dezelfde dag nog eens, dan wordt diezelfde afspraak bijgewerkt — geen dubbele afspraken. Een nachtdienst (`23:00` → `2:00`) loopt automatisch door naar de volgende dag.

Er gaan geen klantgegevens naar ntfy, GitHub of de pc-koppeling; alles blijft op je iPhone.

**Opent de knop de Scriptable-website/homepage in plaats van het script?** De knop gebruikt inmiddels het eigen `scriptable:///run?scriptName=agenda`-scheme; de eerdere `open.scriptable.app`-universal link bleef in de home-screen-app op de website landen. Controleer nog wel of het script **exact `agenda`** heet (kleine letters, geen spaties, niet in een map). iOS kan vragen *Open in Scriptable?* — tik dan op **Open**. Blijft het misgaan? Maak in Scriptable zelf een link naar het script (`scriptable:///run?scriptName=agenda`) en vergelijk die met de naam in je app.

**Zie je “Exception Occurred / SyntaxError: Unterminated regular expression literal '/'”? Dan is van de eerste regel maar één slash overgebleven, of je hebt een oude kopie. Versie 4 begint met `var ASTYLE_AGENDA_VERSION = 4;` en heeft géén regel die met `/` begint, dus die fout kan dan niet meer optreden. Vervang de inhoud van `agenda` volledig en bewaar. Verwijder eventueel `Untitled Script 2`.**

### Fallback als `webapp://` niet opent

Maak één keer een minimale Shortcut:

1. Open **Shortcuts** ▸ **+**.
2. Zoek de actie **URL openen** (*Open URL*) en zet daarin: `webapp://toshalbir.github.io/astyle/`.
3. Noem de Shortcut exact **Astyle Open**.
4. Vervang in **Widget bewerken ▸ Bij interactie ▸ Open URL** de URL door  
   `shortcuts://run-shortcut?name=Astyle%20Open`.

De tik opent dan even Shortcuts, dat daarna de geïnstalleerde web-app start. Er zijn geen verdere scriptwijzigingen nodig.

## Bestanden

| Pad | Wat het is |
| --- | --- |
| `astyle-patch/index.html` | Jouw astyle-pagina + de widget-koppeling, met de naam “Astyle uren” |
| `astyle-patch/manifest.webmanifest` | Naam + icooninstellingen voor het startscherm |
| `astyle-patch/icon-180.png` e.a. | Nieuw startscherm-icoon, zonder “test” |
| `scriptable/verdiend-vandaag.js` | De grote widget |
| `complicatie.py` (lokaal in `complica/`) | Leest het publieke topic en berekent € vandaag |
| `complicatie.json` (lokaal in `complica/`) | Volledige JSON voor Complica Pro |
| `complicatie-gratis.json` (lokaal in `complica/`) | Gratis JSON: basisvelden `text`, `value`, `unit`, `label`, `status` |
| `complicatie-wit.json` (lokaal in `complica/`) | Zelfde basisvelden + `color: #FFFFFF` (kleur kan Pro zijn) |
| `.github/workflows/complicatie.yml` (lokaal `complica/workflow.yml`) | Verversing elke 15 minuten + handmatige run |
| `voorbeeld-ntfy-bericht.json` | Voorbeeld van de verstuurde data |
| `win-app-source/app.py` | Bron van de Windows-app, met aparte zondagregel |
| `win-app-source/backup-oud-2026-11-21/` | Backup van de vorige Windows-exe en libs |

**Let op:** in `win-app-source` is alleen `app.py` de huidige bron. `app_ntfy3.py` en `WerkurenKlanten.py` zijn oud en mogen niet meer gebruikt worden.

## Windows-app: aparte zondagregel (22 nov 2026)

De Windows-app toonde alleen maandag t/m zaterdag. Zondag-uren uit iOS kwamen wel binnen in `gegevens.json`, maar waren onzichtbaar en telden niet mee in het weektotaal. Dat is nu aangepast:

- de weektabel toont **7 regels**, maandag t/m **zondag**;
- zondag telt mee in **weekverdiensten**, jaaroverzicht en maandoverzicht;
- **Week wissen** wist nu ook zondag;
- het papieren formulier heeft maar 6 regels — daarom staan zondaguren als kleine `ZO ...`-hint bij **zaterdag** en tellen ze wél mee in het totaal;
- de titelbalk toont **versie 2026-11-22 ios-herstel** (deze versie bevat ook het jaartotaal).

De nieuwe exe staat in `C:\Users\toshk\Bouw\A-style uren\` en beide startmenu-snelkoppelingen wijzen daar nu naartoe.

In de iOS-app (`index.html`, commit `585d095`) is zondag inmiddels ook een **gewone 7e dag**: geen ingesprongen/dashed regel met pijltje meer en geen "hoort bij zaterdag"-hint. De weekteller telde zondag al mee; alleen de weergave is aangepast.

## Jaartotaal vanaf de pc (22 nov 2026)

De iOS-app bewaart maar ~28 dagen aan uren, waardoor het jaartotaal in de widget te laag was. De Windows-app stuurt nu het volledige jaartotaal als los, klein bericht naar het widget-topic:

- `{dag, yearMin, rate, source:"pc", at}` — alleen één getal, geen klantgegevens;
- direct bij het openen van de app, bij elke opslag en elke 30 minuten (berichten verlopen na ~12 uur);
- de widget (nu v11) geeft dit pc-bericht voorrang boven het onvolledige cijfer van de telefoon.

De titelbalk van de Windows-app toont **versie 2026-11-22 ios-herstel**. De voetregel van de widget eindigt op **v11**.

## Kleine widget voor op het lockscreen (25 nov 2026)

Losse Scriptable-widget die **alleen het bedrag van vandaag** toont: één groot getal op een witte achtergrond, met donkere letters. Geen kop, geen voetregel, geen week/maand/jaar. Eén script werkt voor alle lockscreen-maten:

- **rechthoekig:** `€ 123,45` (groot, widgetvullend);
- **regel boven de klok:** `€ 123,45`;
- **rond:** `€ 123,45` (kleiner gemaakt om te passen).

### Installeren

1. Zet [`scriptable/verdiend-lockscreen.js`](scriptable/verdiend-lockscreen.js) in de root van je `astyle`-repo.
2. Open op de iPhone in Safari:  
   `https://raw.githubusercontent.com/toshalbir/astyle/refs/heads/main/verdiend-lockscreen.js?fresh=l7`
3. Alles selecteren ▸ kopiëren ▸ Scriptable ▸ **+** ▸ plakken ▸ noem het **Verdiend lockscreen**.
4. Op het lockscreen: **Aanpassen** ▸ widgetgebied ▸ **Widget toevoegen** ▸ **Scriptable** ▸ kies de maat ▸ **Widget bewerken** ▸ script **Verdiend lockscreen**.
5. Had je de oude widget al op het lockscreen staan? Verwijder hem en voeg hem opnieuw toe; iOS bewaart een oude momentopname.
6. Lang drukken ▸ **Widget bewerken** ▸ **Bij interactie ▸ Open URL** ▸ plak `webapp://toshalbir.github.io/astyle/`.

Het script herkent zelf welke maat je koos en past de weergave aan. Zet bij het toevoegen van de widget ook **Bij interactie ▸ Open URL** op `webapp://toshalbir.github.io/astyle/`; tikken opent dan de geïnstalleerde astyle-web-app. De widget vraagt pas weer data op bij de volgende kwartgrens; iOS bepaalt het echte refreshmoment.

**Wit blijft wit:** iOS haalt op het lockscreen normaal de achtergrond van een widget weg. Daarom staat de witte vlakke achtergrond in één afbeelding samen met het bedrag; die wordt als inhoud getekend en niet door iOS verwijderd.

## Apple Watch: € vandaag met Complica (28 nov 2026)

Je hoeft geen watchOS-app te bouwen. Een GitHub Action leest het publieke widget-topic, berekent **€ vandaag** met dezelfde regels als de Scriptable-widgets en schrijft het resultaat als schone JSON weg. De gratis laag van Complica is genoeg.

**Benodigd:** iPhone met iOS 17+, gekoppelde Apple Watch met watchOS 10+ en de gratis app [Complica](https://apps.apple.com/nl/app/complica/id6769922711). Gratis te proberen; Pro is een eenmalige aankoop en is voor dit doel niet nodig.

**JSON-URL voor de gratis laag:**

```
https://raw.githubusercontent.com/toshalbir/astyle/main/complicatie-gratis.json
```

Deze variant bevat de basisvelden die Complica nodig heeft om iets te tonen: `text`, `value`, `unit`, `label` en `status`. Zonder `unit`/`label` vulde Complica zijn placeholder-streepjes in. Weggelaten zijn `min`/`max` (gauge), `color`, `icon`, `imageUrl`, `minutes` en `rate` — dat zijn de velden die in de app als Pro worden gemarkeerd. Gebruik de URL zonder `refs/heads/`; dat pad leverde een verouderde kopie op.

```json
{
  "schemaVersion": 3,
  "source": "Astyle uren — vandaag (gratis)",
  "updatedAt": "2026-11-28T20:24:44Z",
  "text": "€ 84,50",
  "value": 84.5,
  "unit": "€",
  "label": "Vandaag",
  "status": "ok"
}
```

**Optioneel — witte tekst proberen:**

```
https://raw.githubusercontent.com/toshalbir/astyle/main/complicatie-wit.json
```

Deze is gelijk aan de gratis JSON, maar voegt `"color": "#FFFFFF"` toe. Koppel in de preset **Color → `color`**. Let op: Complica behandelt kleur mogelijk als Pro-functie. Zie je daardoor opnieuw **“Pro required”**, ga dan terug naar de gratis URL hierboven — die werkt zeker.

Wie Complica Pro heeft, kan in plaats daarvan `https://raw.githubusercontent.com/toshalbir/astyle/main/complicatie.json` gebruiken. Die volledige variant bevat ook `color`, `icon`, `min`, `max`, `minutes` en `rate`.

### Instellen op de Watch

1. Installeer **Complica** op je iPhone en open de app.
2. Voeg een **JSON-bron** toe en plak de **gratis** URL hierboven. Gebruik **Test**/verbinding controleren; je moet `schemaVersion: 3`, `value: 84.5`, `text: € 84,50`, `unit: €` en `label: Vandaag` zien.
3. Maak in de preset deze koppelingen: **Title/Text → `text`**, **Value → `value`**, **Unit → `unit`**, **Label → `label`**. Laat **Gauge**, **Min/Max**, **Icon** en **Color** leeg. Wil je witte tekst proberen? Gebruik dan de **witte URL** hierboven en koppel wél **Color → `color`**; bij “Pro required” ga je terug naar de gratis URL en haal je de Color-koppeling weg.
4. Kies op de watch face alléén een **Circular**- of **Rectangular**-slot. Zie je “Pro required”, verwijder de Complica-complicatie en voeg hem opnieuw toe in een gratis slot — geen Inline, Corner of Gauge.
5. Zie je streepjes, controleer dan stap 3: meestal wijst de preset nog naar oude sleutels. Verwijder de preset en maak hem opnieuw met de koppelingen hierboven.
6. Gratis: maximaal 1 JSON-bron, 2 presets en 15 minuten verversing; watchOS bepaalt het exacte moment. Pro is een eenmalige aankoop en voegt 5 minuten, inline/corner, gauge-bereik, kleuraanpassing en HTTP-headers toe — voor dit bedrag niet nodig.

### Hoe het achter de schermen werkt

- `.github/workflows/complicatie.yml` draait elke 15 minuten én kan handmatig via `https://github.com/toshalbir/astyle/actions/workflows/complicatie.yml` ▸ **Run workflow**.
- `complicatie.py` leest de laatste 500 regels van `https://ntfy.sh/wu-widget-4e91c7a2b8d60f35/json?poll=1&since=all`, gebruikt alléén geldige telefoonberichten van vandaag, telt een nachtdienst van gisteren na middernacht mee en rekent afgerond op 5 minuten met het tarief uit het bericht.
- pc-berichten (`source: "pc"`) worden genegeerd; klanten, aankopen en koppelcode komen niet in de JSON terecht.
- `complicatie.py` schrijft `complicatie.json` (volledig), `complicatie-gratis.json` (basisvelden `text`, `value`, `unit`, `label`, `status`) en `complicatie-wit.json` (basisvelden + `color: #FFFFFF`). Gauge, icoon en extra getallen blijven uit de gratis varianten.
- Blijft het bedrag gelijk, dan behoudt het script de oude `updatedAt` van alle drie de bestanden en maakt de workflow **geen** nieuwe commit. Het bedrag zelf verandert dus alleen bij echte wijzigingen.

**Getest (28 nov 2026):** zeven rekenregels (nieuwste bericht, bewuste wissing, leeg beginuur, nachtdienst, combinatie vandaag + nachtdienst, pc-bericht negeren, Nederlandse euro-opmaak) slaagden. Ook is gecontroleerd dat de gratis JSON de basisvelden bevat, geen gauge/kleur/icoon heeft, dat de witte variant `color: #FFFFFF` meekrijgt en dat alle bestanden bij een gelijk bedrag ongewijzigd blijven. De handmatige Action-runs slaagden; een run met hetzelfde bedrag maakte geen nieuwe commit.

## Waarom het beginuur soms leek te ontbreken (25 nov 2026)

Twee oorzaken, beide aangepakt:

- De iOS-app publiceerde naar het widget-topic bij **elke** `saveState()` — en `pullPc()` doet dat elke 30 seconden en direct na het openen. Een bericht met een leeg beginuur kon dus over het goede bericht heen schrijven. De app post nu alleen nog als de inhoud echt veranderd is, en markeert een bewuste wissing met `clear: true`.
- De widget koos altijd het **nieuwste** bericht. Die kiest nu het nieuwste bericht **met een geldig beginuur**, met de lokale cache als vangnet. Daardoor blijft een ingevuld beginuur staan als er tussendoor een leeg bericht langskomt, maar verdwijnt het wél als je het in de app wist.

Daarnaast kan een pc-snapshot de uren en het tarief van vandaag niet meer overschrijven (alleen de knop **pc-force** doet dat nog). De grote widget is hierdoor versie **v11** geworden; de lockscreen-widget gebruikt dezelfde logica vanaf **L4**.

### Extra robuust gemaakt (27 nov 2026)

- **Snel weggaan uit de app:** een beginuur wordt direct meegestuurd via `sendBeacon` als je de app sluit of achtergrondt, dus niet pas na de 2,5 seconden.
- **Mislukte post:** als ntfy niet bereikbaar is of een foutcode geeft, wordt niets als "verzonden" gemarkeerd. Bij de volgende opslag of zodra je weer online komt, wordt het alsnog gestuurd. De laatst verzonden inhoud staat nu ook in `localStorage`, zodat een herstart geen dubbel bericht geeft.
- **Nachtdienst:** uren na middernacht worden bij vandaag geteld, maar alleen als er een écht einduur vóór het beginuur staat. Een leeg einduur van gisteren telt niet als doorlopende dienst (dat gaf een te hoog bedrag).
- **Jaartotaal:** op 15 minuten afgerond meegestuurd, zodat het meeloopt zonder elke minuut een bericht te sturen. Als het pc-bericht verlopen is, gebruikt de widget het laatst goede getal uit de cache.
- **Vreemde berichten:** het topic is publiek. De widgets negeren berichten met een ongeldige datum, een vreemd tarief, een tijd in de toekomst of meer dan 500 regels tegelijk.
- **Lockscreen (28 nov):** witte achtergrond met donkere letters in plaats van transparant, en nog maar één regel: het bedrag. Het formaat past zich aan; `minimumScaleFactor` voorkomt afkappen.

### Stand van zaken

De drie bestanden staan in de root van `toshalbir/astyle` (commit `245415c` voor v9/L1, daarna een update voor v10/L3). Jij hoeft alleen de twee Scriptable-scripts op je iPhone te vervangen; `index.html` komt vanzelf mee bij het openen van de web-app.

## Herstel pc -> iOS hersteld (22 nov 2026)

In de build `2026-11-22 jaartotaal` was de versleutelde snapshot-zender per ongeluk weggevallen. De telefoon luisterde nog wel, maar kreeg niets meer binnen. Dat is hersteld:

- de pc stuurt weer een **versleutelde snapshot** naar het eigen `-pc`-kanaal (afgeleid van dezelfde koppelcode);
- de snapshot bevat **alle pc-dagen** (niet alleen de laatste 28), zodat de telefoon oude dagen kan terugzetten;
- direct bij het openen van de app, bij elke wijziging en minstens elke 4 uur opnieuw (berichten verlopen na ~12 uur);
- de telefoon voegt ontbrekende dagen toe en laat bestaande dagen en eerder gewiste dagen met rust.

Bij een niet-gekoppelde telefoon: koppel opnieuw met de code uit de Windows-app (**Koppelcode**). De code en het controlegetal moeten aan beide kanten gelijk zijn.

## Privacy / aandachtspunten

- Het **widget**-topic is het vaste publieke topic `wu-widget-4e91c7a2b8d60f35`, gelijk in de iOS-app, de Windows-app en beide Scriptable-widgets. Daar gaan alleen datums, begin-/einduren, het tarief en het jaartotaal naartoe — geen klanten, aankopen of koppelcode. De optie voor een privé-topic is verwijderd. De Watch-brug (`complicatie.py`/GitHub Action) leest alléén dit publieke topic en schrijft alleen datum/tijd, bedrag, minuten en tarief naar `complicatie.json`.
- Het aparte **`-pc`-kanaal** (pc -> telefoon) is wél versleuteld met sleutels uit de koppelcode. Daar staan de volledige uren incl. klanten/aankopen in, bedoeld voor herstel op je eigen telefoon.
- ntfy bewaart berichten tijdelijk (bij de gratis dienst ongeveer 12 uur). De widget filtert op datum van vandaag, dus oude berichten worden genegeerd.
- De widget bewaart het laatste bericht lokaal in Scriptable. Zo blijft hij ook zonder internet werken (`offline` in de voetregel).

## Windows-app opnieuw bouwen (28 nov 2026)

De geïnstalleerde exe staat in `C:\Users\toshk\Bouw\A-style uren\`. Zet eerst een backup neer van die map (de laatste staat in `C:\Users\toshk\Bouw\A-style uren backup-voor-alles-fix-2026-11-28\`). Bouwen kan met PyInstaller 6.22.3 vanuit `win-app-source`:

```
cd C:\Users\toshk\OneDrive\Documents\Default Project\verdiend-widget\win-app-source
python -m PyInstaller --noconfirm --clean --onedir --windowed --name "A-style uren" app.py
```

Daarna `dist\A-style uren\A-style uren.exe` en `dist\A-style uren\_internal` naar `C:\Users\toshk\Bouw\A-style uren\` kopiëren. De snelkoppelingen in het startmenu wijzen naar de exe en blijven werken. In de titelbalk zie je daarna `versie 2026-11-28 volledige fix`.

### Herstel van pc-gegevens op de iPhone

Gebruik eerst **Nieuwste pc-data ophalen** in de iOS-app. Dat haalt de nieuwste versleutelde snapshot via het `-pc`-kanaal op en werkt dus ook als OneDrive achterloopt of de bestandenkiezer nog een oud bestand toont.

Het bestand is alleen een back-up voor als de koppeling niet werkt. De pc schrijft sinds de vorige versie `werkuren-pc-snapshot-JJJJ-MM-DD.json` in de synchronisatiemap (`C:\Users\toshk\OneDrive\werkuren`). Kies dan niet een bestand onder **Recent**, maar ga naar **OneDrive ▸ werkuren** en kies het bestand met de nieuwste datum. Het oude bestand `werkuren-pc-snapshot.json` mag blijven staan.
