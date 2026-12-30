# 5. Bilder

Alla bilder på sajten skapas med **Runway**. Det enda undantaget är [loggan](#logga), som Claude ritar som SVG.

Alla foton skapas alltså med **Runway**, och det är **Claude som skapar dem** direkt i sessionen via Runway-kopplingen. Användaren behöver inte generera eller ladda ner något själv.

Krav på bilderna:

- **Realistiska.** De ska se ut som riktiga foton.
- **Rätt i sak.** Färger, proportioner och miljö ska stämma med texten. En bild som visar något som texten säger är fel (en hundfärg som inte är tillåten, en farlig situation) används inte.
- **Svensk miljö** när sajten är svensk: svenska hus, natur och ljus.
- **Inga loggor eller varumärken** i bild, och produkter ska se generiska ut, inte som ett igenkännbart märke.

## Så tar Claude fram bilderna

1. **Lista bilderna.** En till startsidan (`hero`) och en per publicerad artikel. Skriv motiv och prompt för var och en enligt mallen nedan.
2. **Visa listan och kostnaden.** Varje bild kostar Runway-krediter. Visa användaren motiven och ungefärlig kostnad och vänta på ja innan första omgången. Godkänd lista gäller för de bilder som står på den; en ny bild eller en omtagning som inte står där frågas om.
3. **Skapa bilderna** med Runways bildverktyg: en fotorealistisk modell, format 16:9 och 2K-upplösning (minst 1920 px bred). Startsidans bild: lägg motivet åt sidan och låt andra sidan vara lugn, eftersom rubriken ligger ovanpå.
4. **Granska varje bild** mot texten och kraven ovan. Stämmer den inte (fel detaljer, logotyp, text i bilden, renderad känsla) säger Claude vad som är fel och föreslår en omtagning eller en redigering med Runway. Den kostar nya krediter, så användaren säger ja först. En felaktig bild läggs aldrig in.
5. **Ladda ner, konvertera och lägg in.** Spara bilderna med rätt filnamn i en mapp, kör `npm run bilder` (nedan), sätt `image` och `imageAlt` och kontrollera storleken. Skicka skärmbilder till användaren.

Kräver Runway-kopplingen i Claude. Saknas den, eller blockerar molnmiljön nedladdningen från Runways bildserver, säger Claude vad som saknas i stället för att använda andra bilder.

## Promptmall för Runway

```
Realistic photograph of <motiv> in <miljö i Sverige>, <ljus och årstid>,
<vad som händer>, natural colours, <35mm|50mm> lens, shallow depth of field, no text
```

Exempel från goldenretrievers.se:

```
Realistic photograph of a golden retriever with a light gold coat walking on a snowy forest path in Sweden,
wearing a dark green water-repellent dog coat covering its back and tail base, light snowfall, spruce trees,
soft blue winter daylight, snow on the dog's whiskers, natural colours, 50mm lens, no text
```


## Konvertera

Claude namnger filerna efter vad de ska heta, lägger dem i en mapp och kör:

```bash
npm run bilder -- <mapp> <sajt>
```

Resultatet hamnar i `public/images/<sajt>/` som WebP, högst 1920 px bred, kvalitet 80. Runways PNG-filer på 5–8 MB blir ungefär 100–250 KB. Blir en bild större än 250 KB komprimeras den hårdare.

## Använda

- **Startsidan:** `hero.image` och `hero.imageAlt` i konfigurationen. `hero.imageFocusX` (procent) håller motivet i bild på mobil.
- **Artiklar:** `image` och `imageAlt` i frontmatter. Bilden visas överst och på korten.
- **Delningsbilder** för sociala medier genereras automatiskt från titeln.

## Logga

Varje sajt har en logga. Utan den bygger sajten inte (`logo` är obligatoriskt i konfigurationen, och testet kontrollerar filerna). Loggan visas på sex ställen:

- i menyn bredvid sajtnamnet
- i sidfoten
- som favicon (512 × 512 PNG, den som Google visar i sökresultaten)
- som ikon på iPhones hemskärm
- på delningsbilden
- som `logo` i sajtens strukturerade data

Claude **ritar loggan själv som SVG**, inte med Runway. En logga måste vara skarp i 16 pixlar och i 512, och det klarar bara en vektorfil. Den kostar inga krediter.

**Så går det till**

1. När designstil och färger är valda ritar Claude **tre förslag** som utgår från nischen och sajtens namn, i sajtens färger.
2. Claude visar dem som bilder, i 64 och 16 pixlar och på ljus och mörk botten, och användaren väljer ett, eller ber om ändringar.
3. Claude sparar den valda loggan som två filer i `public/images/<sajt>/`:
   - `logo.svg` (`mark`): symbolen på sin egen bakgrund, oftast en rundad ruta i `primary` (`rx="14"`). Den visas i menyn och sidfoten.
   - `logo-ikon.svg` (`icon`): bara symbolen, i ljusa färger och utan bakgrund. Mallen lägger den på `primary` i favicon, iOS-ikonen och delningsbilden.
4. `logo: { mark: "/images/<sajt>/logo.svg", icon: "/images/<sajt>/logo-ikon.svg" }` i `src/config/sites/<sajt>.ts`.

**Krav**

- `viewBox="0 0 64 64"`, platta former och 2–4 färger från `themeColors`.
- Ingen text eller bokstav i SVG:n: namnet står redan bredvid. Ingen `<image>`.
- En enkel, tydlig symbol för nischen, till exempel en siluett, ett verktyg eller en form. Den ska gå att känna igen i 16 pixlar, så detaljer som försvinner tas bort.
- Inte lik någon annans logga eller varumärke. Inga tillverkares eller butikers symboler.
- Symbolen ska hålla sig inom ungefär 6–58 i rutan, så att den inte skärs av när iOS rundar hörnen.

Exempel- och testsajten har enkla platshållare i `public/images/exempel/` och `public/images/test-site/`. De ersätts aldrig av en riktig sajts logga, eftersom varje sajt har sina egna filer.
