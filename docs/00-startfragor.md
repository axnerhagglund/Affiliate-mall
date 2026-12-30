# 0. Startfrågor – innan något byggs

Claude ställer de här frågorna i början av en ny sajt, i **en** omgång, och väntar på svar innan miljö, research eller kod. Svaren sparas i `docs/sajtbrief.md` i sajtens repo, så att senare sessioner vet vad som gäller. Det användaren inte vet än skrivs som `Ej bestämt` och tas upp igen när det behövs. **Undantag: designstilen (fråga 11) väljer användaren alltid själv innan sajten byggs.** Claude väljer den aldrig.

## Frågorna

**Sajten**
1. Vilken nisch, och vem är läsaren? (Till exempel "hundägare som ska köpa sin första valp".)
2. Vad ska sajten göra för läsaren: hjälpa till att välja och köpa, sköta och använda, eller båda?
3. Namn och domän? Är domänen köpt?

**Affiliate och intäkter**
4. Vilka butiker vill du länka till? Vi börjar med vanliga länkar till butiker som finns i Adtraction, Addrevenue, Awin och liknande nätverk och kopplar om till affiliatelänkar när sajten har trafik. Är du redan godkänd hos något program?
5. Vilka produkter ska köpguiderna handla om, och ungefär vilken prisnivå?
6. Finns det butiker eller märken som inte ska vara med?

**Innehåll**
7. Vilka frågor tror du att läsarna söker på? Finns säsonger som spelar roll?
8. Källor du litar på eller vill att vi använder: myndigheter, föreningar, tillverkare, tester?
9. Sajter du gillar eller konkurrerar med, som inspiration för ton och upplägg?

**Ansvar och utseende**
10. **Ställs inte.** Ägaren är samma på alla sajter, se [Ägare och kontakt](#ägare-och-kontakt) nedan. Fråga bara om användaren själv säger att den här sajten ska ha en annan ägare.
11. **Vilken designstil vill du ha?** Visa bilderna i [stilar.md](stilar.md) och låt användaren välja en:
    - **Naturlig** – mjuk och varm, rundade hörn, toppbild i helbild
    - **Modern** – tekniskt produktblad, skarpa hörn, numrerade listor
    - **Magasin** – söndagsbilaga, papperston, serifer och linjer
    - **Nordisk** – ljus och stram, mycket luft, nästan inga ramar
    - **Utomhus** – robust, mörka jordtoner, kraftiga versala rubriker
    - **Skog** – ren och kraftfull, vit botten med mörka fält, feta rubriker, ikonrutor för kategorierna
    - **Studio** – stram och svartvit, enorma rubriker, svarta linjer och rundade knappar
    - **Lekfull** – glad och färgstark, vågkanter, bubbelbilder och lutande etiketter
    - **Exklusiv** – mörk och lyxig, tunn serif, tunna guldlinjer och mycket luft
    - **Bento** – rundade rutor i olika storlekar på grå botten
    - **Retro** – sjuttiotal, valvformade bilder, solstrålar och ränder
    - **Glas** – mjuka färgtoningar bakom frostade, genomskinliga kort

    Och önskemål om färger? Vill användaren se stilarna med sitt eget innehåll först kan Claude bygga de stilar användaren funderar på och skicka skärmbilder, men valet görs ändå av användaren.
12. Bilderna skapar Claude med Runway. Finns det något de ska eller inte ska visa: miljö, årstid, människor, djur?

## Ägare och kontakt

Alla sajter i nätverket har samma upplägg, så Claude fyller i det här utan att fråga:

| Var | Värde |
|---|---|
| `organization.name` | Sajtens namn |
| `organization.author` | `Redaktionen på <sajtens namn>` |
| `organization.authorType` | `"Organization"` (då publiceras ingen Person i strukturerade data) |
| `organization.email` | `hej@<sajtens domän>` |
| Om oss | "<Sajten> drivs av en privatperson. Texterna tas fram av redaktionen och bygger på källorna som anges i varje artikel." |
| Integritetspolicy | "Personuppgiftsansvarig är <Sajten> (<domän>), som drivs av en privatperson. Du når oss på hej@<domän>." |

Inget personnamn, organisationsnummer eller adress skrivs ut på sajten. Affiliatenätverken frågar efter ägarens egna uppgifter vid ansökan; dem fyller användaren i själv där.

Adressen `hej@<domän>` måste finnas (vidarebefordran i domänens e-posttjänst). Påminn användaren om det när domänen kopplas.

## Mall för docs/sajtbrief.md

```markdown
# Sajtbrief

- **Nisch och läsare:**
- **Sajtens uppgift:**
- **Namn / domän (köpt?):**
- **Affiliateprogram (nätverk, status):**
- **Produkter och prisnivå:**
- **Uteslutna butiker/märken:**
- **Viktiga sökfrågor och säsonger:**
- **Källor:**
- **Inspiration:**
- **Ansvarig och e-post:** Standard (Redaktionen på <namn>, drivs av en privatperson, hej@<domän>)
- **Designstil och färger:**
- **Önskemål om bilder:**
```
