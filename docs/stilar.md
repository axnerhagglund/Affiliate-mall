# Välj designstil

Varje ny sajt får en av fem stilar. **Du väljer själv** i startfrågorna, och Claude bygger sajten i den stilen. Färgerna väljs separat (`themeColors`), så samma stil kan se olika ut på olika sajter.

Bilderna visar exempelsajten med samma innehåll i alla fem stilarna. Den har inga foton, så bildytorna visar mallens platshållare; med riktiga bilder blir skillnaden ännu tydligare.

## Naturlig – mjuk och varm

Rundade hörn, toppbild i helbild med texten ovanpå, mörkt CTA-band. Lora till rubriker, Inter till brödtext. Passar natur, djur och familj.

![Naturlig: startsidan](stilar/naturlig-startsida.webp)

| Produktkort | Mobil |
|---|---|
| ![Naturlig: produktkort](stilar/naturlig-produktkort.webp) | ![Naturlig: mobil](stilar/naturlig-mobil.webp) |

## Modern – tekniskt produktblad

Skarpa hörn och tunna linjer, delad toppbild med ram, numrerade kategorier, produktkort som datablad med pris, butik och datum på egna rader, mörk sidfot. Bred Archivo till rubriker, Instrument Sans till brödtext, JetBrains Mono till siffror. Passar teknik och prylar med specifikationer.

![Modern: startsidan](stilar/modern-startsida.webp)

| Produktkort | Mobil |
|---|---|
| ![Modern: produktkort](stilar/modern-produktkort.webp) | ![Modern: mobil](stilar/modern-mobil.webp) |

## Magasin – söndagsbilaga

Papperston, centrerat tidningshuvud, kursiv markering i rubriken, linjer i stället för boxar, stor första bokstav i artiklar. Fraunces till rubriker, Source Serif 4 till brödtext. Passar livsstil, mat och trädgård med mycket läsning.

![Magasin: startsidan](stilar/magasin-startsida.webp)

| Produktkort | Mobil |
|---|---|
| ![Magasin: produktkort](stilar/magasin-produktkort.webp) | ![Magasin: mobil](stilar/magasin-mobil.webp) |

## Nordisk – ljus och stram

Mycket luft, stora lugna rubriker i tunn stil, nästan inga ramar eller boxar, stående bilder och mörka runda knappar. Bilderna får ta plats. Albert Sans till rubriker, Figtree till brödtext. Passar inredning, design och hem.

![Nordisk: startsidan](stilar/nordisk-startsida.webp)

| Produktkort | Mobil |
|---|---|
| ![Nordisk: produktkort](stilar/nordisk-produktkort.webp) | ![Nordisk: mobil](stilar/nordisk-mobil.webp) |

## Utomhus – robust och kraftig

Mörka jordtoner på sandfärgad botten, kondenserade versala rubriker, höjdkurvor på de mörka ytorna, etiketter och produktkort som utrustningsmärkning, tjocka konturer och hårda skuggor. Big Shoulders till rubriker, Barlow till brödtext och Barlow Condensed till etiketter. Accentfärgen används till knappar, så välj en ljus accent. Passar friluftsliv, verktyg, trädgård och motor.

![Utomhus: startsidan](stilar/utomhus-startsida.webp)

| Produktkort | Mobil |
|---|---|
| ![Utomhus: produktkort](stilar/utomhus-produktkort.webp) | ![Utomhus: mobil](stilar/utomhus-mobil.webp) |

## Så sätts stilen

I `src/config/sites/<sajt>.ts`:

```ts
style: "utomhus",
```

Fältet är obligatoriskt, så en ny sajt kan inte byggas utan att stilen är vald. Vill du se sajten i en annan stil utan att ändra konfigurationen: `SITE_STYLE=modern npm run dev`.
