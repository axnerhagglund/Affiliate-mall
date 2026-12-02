# 1. Ny sajt från mallen

## Skapa repot

1. Öppna Affiliate-mallen på GitHub och välj **Use this template → Create a new repository**.
2. Ge repot ett namn, till exempel `kaffe`, och välj privat eller publikt.

Repot är fristående: ändringar i mallen följer inte med automatiskt. Förbättringar som gäller alla sajter görs i mallen och förs över för hand vid behov.

## Molnmiljö för Claude – gör det först

Research kräver miljön och länkarna. Standardmiljön blockerar nästan alla webbplatser, och då kan Claude bara läsa sökmotorns utdrag, inte själva källsidorna. Ordningen är därför:

1. Claude tar fram nischens källor med webbsökning.
2. Claude föreslår en miljö med de värdarna, och du godkänner.
3. Claude kontrollerar att källorna går att läsa.
4. Först därefter research och skrivande.

Starta en Claude Code-session med det nya repot och be Claude sätta upp en molnmiljö (se [prompter.md](prompter.md)). Miljön behöver:

- **Installationsskript:** `npm ci` i repots mapp.
- **Miljövariabel:** `NEXT_TELEMETRY_DISABLED=1`.
- **Nätverk:** paketregister är tillåtna som standard. Lägg till alla värdar som artiklarna och guiderna kan behöva, se nedan. Lägg till sajtens egen domän efter lansering, så att Claude kan kontrollera den.

### Vilka värdar ska med?

Tänk igenom vilka källor nischens artiklar bygger på och lägg in dem från början. Exakta värdnamn, och ofta både med och utan `www`.

| Typ av källa | Exempel |
|---|---|
| Myndigheter | `www.konsumentverket.se`, `www.jordbruksverket.se`, `www.sva.se`, `www.naturvardsverket.se`, `www.elsakerhetsverket.se`, `www.imy.se` |
| Branschorganisationer och föreningar | `www.skk.se`, rasklubbar, `www.naturskyddsforeningen.se` |
| Tillverkare: manualer och supportsidor | `www.husqvarna.com`, `www.gardena.com` |
| Forskning | `pubmed.ncbi.nlm.nih.gov`, `pmc.ncbi.nlm.nih.gov`, `www.mdpi.com`, universitetens webbplatser |
| Konsumentinformation och tester | konsumenttidningar och testsajter, försäkringsbolagens faktasidor (`www.folksam.se`, `www.if.se`, `www.lansforsakringar.se`) |
| Butiker och affiliatenätverk | butikerna du ska länka till, `adtraction.com`, `www.awin.com`, `www.cj.com`, `www.tradedoubler.com` |
| Övrigt | `polisen.se`, nyhetssajter som citeras, sajtens egen domän efter lansering |

Blockeras en källa senare säger Claude vilken värd som saknas, och då lägger du till den.

**Exempel, robotgräsklippare:** tillverkarna (`www.husqvarna.com`, `www.gardena.com`, `se.navimow.com`), butikernas guider (`www.clasohlson.com`, `www.hornbach.se`, `www.bygghemma.se`), forskningen om igelkottar (`pubmed.ncbi.nlm.nih.gov`, `www.mdpi.com`, `www.ox.ac.uk`), försäkringsbolagen och `polisen.se`.

## Byt namn på exemplet

1. Kopiera `src/config/sites/exempel.ts` till `src/config/sites/<sajt>.ts` (till exempel `kaffe.ts`), ändra `slug` till samma namn och sätt `style` till stilen användaren valde i startfrågorna (se [stilar.md](stilar.md)).
2. Registrera filen i `src/config/sites/index.ts` och sätt `DEFAULT_SITE` till den.
3. Skapa `src/content/<sajt>/` och `src/data/<sajt>/`.

Låt `exempel` och `test-site` ligga kvar. Testerna använder dem för att visa att den delade koden fungerar för alla sajter, och exemplet är bra att titta på när du skriver.
