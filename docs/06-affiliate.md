# 6. Affiliate

## Arbetsgången: vanliga länkar först

Affiliateprogrammen kopplas på när sajten har trafik. Fram till dess länkar köpguiderna till butikerna med vanliga länkar.

1. **Från start:** välj butiker som finns hos Adtraction, Addrevenue, Awin och liknande nätverk, så att länkarna kan kopplas om senare. Lägg in dem i `src/config/retailers.ts` med `affiliate: false`, och produkterna i `products.json` med en vanlig länk till produktsidan och ett kontrollerat pris. Köpguiderna publiceras direkt.
2. **När sajten har trafik:** ansök till programmen.
3. **När ett program är godkänt:** byt `url` för butikens erbjudanden mot nätverkets djuplänkar, lägg till spårningsdomänen i `hosts` och sätt `affiliate: true`.

Så länge en butik har `affiliate: false` märks dess länkar inte som annonslänkar, får ingen sub-id och ingen `sponsored`. Notisen om annonslänkar i artiklar, sidfot och llms.txt visas först när sajten har minst en affiliatelänk. Sajten påstår alltså aldrig att den tar provision innan den gör det.

## Innan du ansöker

- Sajten ska vara live på sin domän, eftersom butikerna granskar den.
- Sidorna Affiliate och Integritetspolicy ska vara publicerade.

## Nätverk

| Nätverk | Typiskt | Sub-id-parameter |
|---|---|---|
| Adtraction | Många svenska butiker | `epi` |
| Awin | Större internationella butiker | `clickref` |
| Addrevenue | Svenska butiker | Kontrollera i nätverkets hjälptexter |
| CJ Affiliate | Internationella varumärken, t.ex. tillverkare | `sid` |
| Tradedoubler | Svenska och europeiska butiker | `epi` (kontrollera i nätverkets hjälptexter) |

Har du redan ett konto lägger du till den nya sajten som en ny kanal eller webbplats. Ansök sedan till varje butiks program.

## Butiker i koden

`src/config/retailers.ts`, en rad per butik:

```ts
"butik-a": { name: "Butik A", network: "adtraction", affiliate: false, subIdParam: "epi", hosts: ["butik-a.se"] },
```

- `affiliate` är `false` så länge länkarna är vanliga länkar till butiken, och `true` när programmet är godkänt och länkarna är spårningslänkar.
- `network` är nätverket butikens program finns i, eller ska sökas i.
- `name` visas på knappen: "Köp på Butik A".
- `subIdParam` gör att artikelns slug skickas med på affiliatelänkar, så att du ser vilka sidor som säljer.
- `hosts` är butikens och spårningens domäner. Testet stoppar direktlänkar till dem i MDX, och produktbilder får hämtas därifrån. Källor i `sources` får peka på butikens faktasidor (till exempel en tillverkares manual), men aldrig länkar i texten.

## Produkter

`src/data/<sajt>/products.json`:

```json
{
  "id": "exempel-regntacke",
  "name": "Exempel regntäcke, 60 cm",
  "category": "tacke",
  "image": "/images/<sajt>/produkter/exempel-regntacke.webp",
  "imageAlt": "…",
  "shortDescription": "En mening om varför den passar.",
  "bestFor": "Visas i jämförelsetabellen",
  "badge": "Redaktörens val",
  "offers": [
    { "retailer": "butik-a", "url": "https://butik-a.se/…produktsida…", "price": 499, "oldPrice": 599, "priceCheckedAt": "2026-12-01" }
  ]
}
```

- `url` är en vanlig länk till produktsidan tills programmet är godkänt, sedan djuplänken från nätverket.
- `price` bara från en faktisk kontroll, med datum.
- Bygget stoppar om en artikel använder ett id som inte finns.

## Vad som sker automatiskt

- Köplänkar öppnas i ny flik. Affiliatelänkar får `rel="sponsored nofollow noopener"`, vanliga länkar `rel="nofollow noopener"`.
- Notisen om annonslänkar visas överst på sidor med affiliatelänkar, och märkningen "Annonslänk" på produktkort med affiliatelänk.
- Billigaste erbjudandet visas först, övriga butiker under.

## Vad Claude behöver från dig per godkänt program (för att koppla om)

- Djuplänkar per produkt, eller kanal-ID, program-ID och en exempellänk så att Claude kan bygga dem.
- Spårningsdomänen.
- Om butikens produktbilder får användas.
