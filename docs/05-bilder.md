# 5. Bilder

Alla bilder på sajten skapas med **Runway**, och det är **Claude som skapar dem** direkt i sessionen via Runway-kopplingen. Användaren behöver inte generera eller ladda ner något själv.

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
