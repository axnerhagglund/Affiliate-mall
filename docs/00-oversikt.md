# Från idé till lanserad sajt

Så här byggdes goldenretrievers.se, i ordning. Följ stegen för varje ny sajt.

| Steg | Vad | Dokument |
|---|---|---|
| 0 | Svara på Claudes startfrågor: nisch, läsare, affiliateprogram, ansvarig och **designstil** ([stilar.md](stilar.md)). Sparas i `docs/sajtbrief.md` | [00-startfragor.md](00-startfragor.md) |
| 1 | Skapa repo från mallen och sätt upp molnmiljön med alla källor nischen behöver – före all research | [01-ny-sajt.md](01-ny-sajt.md) |
| 2 | Fyll i site-konfigurationen: namn, domän, färger, typsnitt | [02-konfiguration.md](02-konfiguration.md) |
| 3 | Planera kategorier och artiklar | [03-innehallsplan.md](03-innehallsplan.md) |
| 4 | Skriv innehållet med källor | [04-skriva-innehall.md](04-skriva-innehall.md) |
| 5 | Claude skapar bilderna med Runway | [05-bilder.md](05-bilder.md) |
| 6 | Affiliateprogram och produkter | [06-affiliate.md](06-affiliate.md) |
| 7 | Tillvalsmoduler (bara hundrassajter) | [07-moduler.md](07-moduler.md) |
| 8 | Lansering | [08-lansering.md](08-lansering.md) |

Teknisk SEO är redan inbyggd. Vad mallen gör och vad du kontrollerar vid lansering: [teknisk-seo.md](teknisk-seo.md).
Färdiga meddelanden att ge Claude för varje steg: [prompter.md](prompter.md).

## Ordningen som fungerade

1. Grund: konfiguration, design, **logga** (Claude ritar tre förslag och du väljer, se [bilder](05-bilder.md#logga)) och tomma kategorier. Sajten bygger och testerna går igenom.
2. Pillarsidan och 5–10 informationsartiklar med källor. De drar trafik och behöver inga produkter.
3. Köpguider med vanliga länkar till butiker som finns i affiliatenätverken, med kontrollerade priser.
4. Om oss, Affiliate och Integritetspolicy.
5. Bilder, som Claude skapar med Runway.
6. Lansering. Säsongsartiklar och löpande uppdateringar.
7. När sajten har trafik: ansök till affiliateprogrammen och koppla om länkarna när de godkänns.
