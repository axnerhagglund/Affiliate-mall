@AGENTS.md

# Instruktioner för Claude

Det här är en sajt byggd från Affiliate-mallen. Läs `README.md` och `docs/00-oversikt.md` först.

## Allra först: startfrågor

Ska en ny sajt byggas och det finns ingen `docs/sajtbrief.md`: ställ frågorna i `docs/00-startfragor.md` i en omgång och vänta på svar innan du gör något annat. Spara svaren i `docs/sajtbrief.md` och läs den i början av varje session. Gissa inte nisch, namn, domän eller affiliateprogram. Fråga inte vem som står bakom: det är samma på alla sajter (se "Ägare och kontakt" i `docs/00-startfragor.md`). **Designstilen väljer användaren själv** (fråga 11, med bilderna i `docs/stilar.md`); välj den aldrig åt användaren. (Arbete på själva mallen behöver ingen brief.)

## Sedan: molnmiljö med källor – ingen research utan den

Research kräver att du kan läsa källsidorna. Standardmiljön blockerar nästan alla webbplatser, och då finns bara sökmotorns utdrag. Gör därför alltid så här, i ordning, innan du researchar eller skriver:

1. **Hitta källorna.** Använd webbsökning (den fungerar utan miljön) för att ta fram vilka webbplatser nischens artiklar och guider bygger på: myndigheter, branschorganisationer, tillverkare (manualer och supportsidor), forskning, konsumentinformation, butikerna och affiliatenätverken. Se tabellen i `docs/01-ny-sajt.md`.
2. **Skapa miljön med länkarna.** Föreslå en molnmiljö för repot med exakta värdnamn (`www.exempel.se` och `exempel.se` är olika, inga jokertecken), installationsskriptet `npm ci` och `NEXT_TELEMETRY_DISABLED=1`. Användaren godkänner innan något sparas.
3. **Kontrollera** att en sida från varje källa går att läsa.
4. **Först nu research och skrivande.**

Godkänns inte miljön, eller blockeras en källa senare: säg vilken värd som saknas och vänta. Skriv inga fakta från källor du inte har kunnat läsa.

## Fakta

- Hitta aldrig på fakta, siffror, priser, produkter eller citat. Varje faktauppgift ska ha en källa i artikelns `sources`.
- Det du inte kan belägga markeras `TODO-VERIFIERA: <vad som saknas>` och artikeln förblir `draft: true`. Testerna stoppar `TODO-VERIFIERA` och `<Placeholder>` på publicerade sidor.
- Skriv aldrig att en produkt är testad om ingen har testat den. Skriv "vi har jämfört specifikationer och omdömen" när det är det som gjorts.
- Priser skrivs bara in efter en faktisk kontroll i butiken, med `priceCheckedAt`.

## Innehåll

- Svenska, rakt och konkret. Ingressen (`lead`) svarar på rubrikens fråga direkt.
- `description` 140–160 tecken. `<title>` = `metaTitle ?? title` + " | " + `siteName`, högst 60 tecken.
- MDX börjar på `##`. En H1 per sida, den kommer från `title`.
- Länka internt med relativa sökvägar (`/kategori/slug`). Testet kontrollerar att målet finns.
- Länka aldrig direkt till butiker i MDX. Produkter läggs i `src/data/<sajt>/products.json` och visas med `<ProductCard id="…" />` eller `<ProductTable ids={[…]} />`.
- Affiliateprogrammen kopplas på när sajten har trafik. Börja med vanliga länkar till produktsidor hos butiker som finns i Adtraction, Addrevenue, Awin och liknande nätverk (`affiliate: false` i `src/config/retailers.ts`), och publicera köpguiderna med dem. Koppla om till djuplänkar och `affiliate: true` när ett program är godkänt. Se `docs/06-affiliate.md`.
- Delad kod (`src/app`, `src/components`, `src/lib`) får aldrig nämna nischen. Allt nischspecifikt ligger i `src/config/sites/<sajt>.ts` och i innehållet.

## Bilder

- Varje sajt har en **logga**. Du ritar den själv som SVG: tre förslag, användaren väljer. Se "Logga" i `docs/05-bilder.md`. Det är det enda som inte görs med Runway.
- Alla foton skapas med **Runway**, och **det är du som skapar dem** i sessionen via Runway-kopplingen, enligt `docs/05-bilder.md`. Använd inga andra bildkällor och be inte användaren generera bilder själv.
- Bilderna kostar Runway-krediter: visa listan med motiv och ungefärlig kostnad och vänta på ja innan du genererar. En bild eller omtagning som inte står på den godkända listan frågar du om först.
- Bilder ska vara realistiska och stämma med texten (rätt färger, miljö, proportioner). Granska varje bild själv innan den läggs in. Visar den något som är fel: lägg inte in den, säg vad som är fel och föreslå en omtagning.
- Konvertera med `npm run bilder -- <mapp> <sajt>` (WebP, max 1920 px, kvalitet 80). Sikta på under 250 KB per bild.
- Varje bild får en beskrivande `imageAlt`.

## Arbetssätt

- Varje ändring på en egen gren med en PR mot `main`. Merga först när användaren säger till.
- Kör `npm test`, `npm run lint` och `npm run build` innan PR.
- Ta skärmbilder (dator och mobil) när utseendet ändras, och skicka dem till användaren.
