# Hemmakollen

En familjekalender för väggen, gjord för svenska hem. Häng upp en gammal surfplatta i köket och få koll på vad som händer, vad ni ska äta, vad elen kostar och när soporna hämtas.

Appen är gratis, har inga konton och ingen reklam. Du lägger upp den på ditt eget Cloudflare-konto, och det ni skriver in stannar på er egen enhet.

![Startsidan med dagens händelser, väder och elpris](bilder/hem.jpg)

## Funktioner

**Startsidan** byggs av widgets. Dra dem dit du vill, ta bort dem du inte behöver och lägg till dem igen när du ångrar dig. Flikarna längst ner går också att dölja.

![Startsidan i redigeringsläge](bilder/widgets.jpg)

**Kalendern** har månad och vecka, en färg per person och händelser som kan upprepas. Röda dagar och klämdagar är inlagda, och fliken Lediga visar var semesterdagarna räcker längst.

![Kalendern i månadsvy](bilder/kalender.jpg)
![Lediga dagar och tips på när det lönar sig att ta ledigt](bilder/lediga.jpg)

**Matsedeln** sparar era rätter. Ett tryck lägger ingredienserna på inköpslistan, och kan ni inte bestämma er finns en slumpknapp.

![Veckans matsedel](bilder/matsedel.jpg)

**Hemkoll** påminner om det som är lätt att glömma. Appen frågar hur ni bor och visar bara det som passar:

| Lägenhet | Hus | Båda |
| --- | --- | --- |
| Tvättstugan | Sopkärl och återvinning | Brandvarnare |
| Hyra eller avgift | Hängrännor och tak | Försäkring och elavtal |
| Ventiler och element | Sotning och utevatten | Hemberedskap |

Har ni bil får ni även påminnelser om däckbyte, besiktning och service.

![Påminnelser i Hemkoll](bilder/hemkoll.jpg)

**Dessutom:**

* Väder för fyra dagar, med solens upp- och nedgång
* Elpris just nu och de billigaste timmarna, för SE1 till SE4
* Sysslor att bocka av och en översikt över vem som gjort vad
* Nedräkning till resor, födelsedagar och högtider
* Timer och en tavla för lappar och teckningar
* Mörk klocka på natten
* Lampor, om du har Home Assistant
* Säkerhetskopia som text

Den fungerar lika bra i mobilen.

![Appen i mobilen](bilder/mobil.jpg)

## Lägg upp din egen

Du behöver ett gratiskonto hos [Cloudflare](https://dash.cloudflare.com/sign-up). Välj ett av sätten.

### Alternativ 1: dra och släpp

Enklast, och du behöver inget GitHub-konto.

1. Tryck på **Code** högst upp på den här sidan och välj **Download ZIP**.
2. Packa upp filen på datorn.
3. Gå till [cloudflare.com/drop](https://cloudflare.com/drop) och dra dit mappen `public`.
4. Tryck på **Claim** och logga in. Gör det inom 60 minuter, annars försvinner sidan.
5. Öppna adressen du fick, den slutar på `workers.dev`.

Får du upp att sidan inte finns? Lägg till `/public/` sist i adressen.

### Alternativ 2: knappen

Passar om du har ett GitHub-konto. Cloudflare kopierar projektet till ditt konto och publicerar det åt dig.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/RawanAyoub/hemmakollen)

### Alternativ 3: terminalen

Kräver Node.js.

```
git clone https://github.com/RawanAyoub/hemmakollen
cd hemmakollen
npx wrangler deploy
```

> Adressen innehåller namnet på ditt Cloudflare-konto. Vill du inte att det syns kan du koppla en egen domän. Gör det innan du fyller i något, för uppgifterna hör ihop med adressen.

## Sätt upp surfplattan

Stegen gäller iPad.

1. Öppna adressen i **Safari**.
2. Tryck på Dela och välj **Lägg till på hemskärmen**. På äldre iPads får du svepa i den nedre raden för att hitta valet.
3. Starta appen från ikonen och följ guiden.
4. Gå till Inställningar, Skärm och ljusstyrka, Automatisk låsning och välj **Aldrig**.
5. Slå på **Guidad åtkomst** under Hjälpmedel om du vill låsa plattan till appen.

Appen är byggd för att klara gamla surfplattor och används på en iPad Air från 2013 med iOS 12.

![Välkomstguiden frågar om ni bor i lägenhet eller hus](bilder/valkommen.jpg)

## Koppla lampor

Lampor styrs genom [Home Assistant](https://www.home-assistant.io/), som behöver vara igång hemma. Webbläsare tillåter inte att en sida på internet pratar med en vanlig http-adress hemma, så då ska appen ligga i Home Assistant i stället för hos Cloudflare.

1. Kopiera innehållet i `public` till mappen `/config/www/hemmakollen/`. Skapa mapparna om de saknas och starta sedan om Home Assistant.
2. Öppna `http://homeassistant.local:8123/local/hemmakollen/index.html`.
3. Skapa en långlivad åtkomsttoken i din profil i Home Assistant.
4. Klistra in den under kugghjulet i appen.

Då delas även kalender och listor mellan alla enheter som använder samma token.

## Uppdatera

Spara först en kopia under kugghjulet. Ladda sedan upp den nya `public` till **samma projekt** hos Cloudflare, så ligger allt ni skrivit in kvar. En ny uppladdning på cloudflare.com/drop ger en ny adress, och då börjar appen om från noll.

Använde du knappen byter du ut filerna i ditt eget repo. Cloudflare publicerar ändringen av sig själv.

## Bra att veta

* Allt sparas i webbläsaren på enheten. Rensar du webbplatsens data försvinner det, så ta en säkerhetskopia ibland.
* Utan Home Assistant har varje enhet sin egen kalender.
* Väljer du en ort skickas den till Open-Meteo. Väljer du elområde hämtas priset från elprisetjustnu.se. Inget annat lämnar enheten.
* Elpriset är spotpris med moms. Elnät, skatt och påslag tillkommer.
* Tvättider bokas som vanligt. Appen håller bara reda på dem.
* Open-Meteo är gratis för privat bruk. Lägger du till reklam eller tar betalt krävs en betald plan hos dem.

## Ändra i koden

All kod finns i `src/index.html`. Bygg om med:

```
cd src
npm install
npm run bygg
```

Resultatet hamnar i `public`.

## Tack till

* Väderdata från [Open-Meteo](https://open-meteo.com/), CC BY 4.0
* Elpriser från [elprisetjustnu.se](https://www.elprisetjustnu.se/)
* Typsnittet Montserrat, SIL Open Font License
* core-js och whatwg-fetch, MIT

Deras licenstexter ligger i mappen `licenser`.

## Licens

[MIT](LICENSE). Använd, ändra och dela fritt, så länge namnet och licenstexten följer med.

Skapad av Rawan Ayoub.
