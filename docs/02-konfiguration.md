# 2. Konfiguration och design

Allt som skiljer sajter åt ligger i `src/config/sites/<sajt>.ts`. Fälten är dokumenterade i `src/config/sites/types.ts`.

## Fälten

| Fält | Vad | Exempel från goldenretrievers.se |
|---|---|---|
| `slug` | Mappnamn för innehåll och data | `golden-retriever` |
| `topic`, `topicShort` | Ämnet i löptext | "golden retriever", "golden" |
| `domain` | Kanonisk adress utan snedstreck | `https://goldenretrievers.se` |
| `siteName` | Sajtens namn, i titlar och bredvid loggan | "Goldenretrievers" |
| `logo` | Obligatoriskt. `mark` (loggan med bakgrund, i menyn och sidfoten) och `icon` (bara symbolen, till favicon, iOS-ikon och delningsbild), SVG i `public/images/<sajt>/`. Se [Logga](05-bilder.md#logga) | `{ mark: "/images/golden/logo.svg", icon: "/images/golden/logo-ikon.svg" }` |
| `foundedYear` | År i copyrightraden | 2026 |
| `description` | Startsidans metabeskrivning | |
| `style` | Designstil: `naturlig`, `modern`, `magasin`, `nordisk`, `utomhus`, `skog`, `studio`, `lekfull`, `exklusiv`, `bento`, `retro` eller `glas`. Obligatoriskt, väljs av användaren i startfrågorna | `naturlig` |
| `themeColors` | Färger, se nedan | |
| `hero` | Startsidans rubrik, markerat ord, ingress och bild | |
| `pillar` | Den stora guidens adress, menynamn och namn i löptext | `golden-retriever`, "Om rasen", "rasguiden" |
| `categories` | Kategorierna i menyn. `disclaimer: true` ger expertrutan överst | "Köpa golden", "Vård & hälsa" |
| `headerCta` | Knappen i sidhuvudet (valfri) | |
| `mainCta` | Det mörka bandet på startsidan och rutan under artiklar | "Allt du behöver veta innan du köper" |
| `faq` | Frågor på startsidan, med FAQPage-schema | |
| `affiliateDisclosure` | Notisen om annonslänkar | |
| `disclaimer` | Expertrutans rubrik och text | "Fråga veterinären" |
| `sourcesStatement` | En rad om källor i llms.txt | |
| `organization` | Namn, författare (`author`), `authorType`, e-post, sociala profiler. Standard: `author: "Redaktionen på <namn>"`, `authorType: "Organization"`, `email: "hej@<domän>"`, se [startfrågorna](00-startfragor.md#ägare-och-kontakt) | |
| `modules` | Tillval, se [07-moduler.md](07-moduler.md) | |

## Designstil

Så att sajterna inte ser likadana ut väljer varje sajt en av tolv färdiga stilar med `style`. Användaren väljer själv i startfrågorna; bilder på stilarna finns i [stilar.md](stilar.md). Stilen styr typsnitt, former och hur startsidans toppbild, sidhuvud, kort, produktkort, CTA-band, sidfot och artikeltopp ser ut. Färgerna kommer fortfarande från `themeColors`, så samma stil ser olika ut med olika färger.

| Stil | Känsla | Typsnitt | Kännetecken |
|---|---|---|---|
| `naturlig` | Mjuk och varm | Lora + Inter | Rundade hörn, toppbild i helbild med text ovanpå, mörkt CTA-band |
| `modern` | Tekniskt produktblad | Archivo (bred) + Instrument Sans + JetBrains Mono | Skarpa hörn och tunna linjer, delad toppbild med ram, numrerade kategorier, produktkort som datablad, mörk sidfot |
| `magasin` | Söndagsbilaga | Fraunces + Source Serif 4 | Papperston, centrerad tidningshuvud, kursiv markering, linjer i stället för boxar, anfang i artiklar |
| `nordisk` | Ljus och stram | Albert Sans + Figtree | Mycket luft, tunna stora rubriker, nästan inga ramar, stående bilder, runda mörka knappar |
| `utomhus` | Robust och kraftig | Big Shoulders + Barlow + Barlow Condensed | Sandfärgad botten med mörka ytor och höjdkurvor, versala kondenserade rubriker, etiketter som utrustningsmärkning, tjocka konturer |
| `skog` | Ren och kraftfull | Outfit | Vit botten, mörka fält från `primaryDark`, knappar i `accent` på mörka ytor, feta rubriker, rundade kort, ikonrutor för kategorierna, rundat hörn i sidfoten |
| `studio` | Stram och svartvit | Geist | Enorma rubriker i medelvikt, ingressen som stort påstående, rullande rad med kategorierna, avsnitt med svart linje och rundade konturknappar, bilder utan ramar |
| `lekfull` | Glad och färgstark | Bricolage Grotesque + Nunito | Färgblock med vågkant, bubbelbilder, lutande etiketter, runda färgkort, studsande knappar |
| `exklusiv` | Mörk och lyxig | Cormorant Garamond + Jost | Nästan svart botten, tunn serif med kursiv, tunna ramar i accentfärgen, små spärrade versaler. Ljus `primaryDark`, mörk `soft` |
| `bento` | Rutor i olika storlekar | Manrope | Grå botten med vita rundade rutor, toppbild som rutnät med siffror, svävande menyruta |
| `retro` | Sjuttiotal | Young Serif + Karla | Krämfärg, valvformade bilder, solstrålar, tre ränder, runda stämplar, intryckta knappar |
| `glas` | Frostat och mjukt | Plus Jakarta Sans | Färgtoningar bakom frostade kort, svävande glasmeny, rubrik med färgtoning |

Passar för: `naturlig` för natur, djur och familj. `modern` för teknik och prylar med specifikationer. `magasin` för livsstil, mat och trädgård med mycket läsning. `nordisk` för inredning, design och hem. `utomhus` för friluftsliv, verktyg och motor (välj en ljus `accent`, den används till knapparna). `skog` för natur, friluftsliv och jämförelser (mörk `primaryDark`, ljus `accent`). `studio` för design, mode och teknik. `lekfull` för husdjur, barn och hobby. `exklusiv` för lyxprodukter, kaffe och vin (ljus `primaryDark`, mörk `soft`). `bento` för teknik och tjänster. `retro` för mat, inredning och vintage. `glas` för hälsa, skönhet och wellness.

**Förhandsgranska** alla stilar utan att ändra konfigurationen:

```bash
SITE_STYLE=modern npm run dev
SITE_STYLE=magasin npm run dev
```

Be gärna Claude bygga sajten i de stilar du funderar på och skicka skärmbilder innan du väljer.

## Färger

- `primary`: knappar, länkar och etiketter. Måste ha minst 4,5:1 kontrast mot vitt.
- `primaryDark`: hover och rubriker i artiklar.
- `soft`: ljus ton för kort och rutor.
- `accent`: dekor, bara på mörka ytor och foton. Ofta för ljus för text på vit bakgrund.

Neutrala toner (text, linjer, bakgrund) ligger i `src/app/globals.css` under `@theme`. Diagram och kartor läser samma färger.

goldenretrievers.se använder skogsgrönt `#2f5d46` med guld `#c9912e` som accent.

**Tips:** be Claude bygga 2–3 varianter och skicka skärmbilder innan du väljer (se [prompter.md](prompter.md)).

## Typsnitt

Typsnitten följer stilen och definieras i `src/app/fonts/<stil>.ts`. Bara den valda stilens typsnitt kommer med i bygget. Vill du byta typsnitt i en stil ändrar du där, till andra Google-typsnitt via `next/font/google`. Rubriktypsnittet behöver en fet vikt (600).

## Kontroll

```bash
npm test && npm run build
```
