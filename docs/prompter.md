# Prompter till Claude

Färdiga meddelanden för varje steg. Byt ut det inom `<…>`.

## 0. Startfrågor

> Vi ska bygga en ny sajt från mallen. Ställ startfrågorna i docs/00-startfragor.md och spara mina svar i docs/sajtbrief.md innan du gör något annat.

## 1. Molnmiljö (före all research)

> Sajten handlar om <nisch>. Innan någon research: ta med webbsökning fram vilka källor artiklarna och guiderna behöver enligt docs/01-ny-sajt.md – myndigheter, branschorganisationer, tillverkare, forskning, konsumentinformation, butiker och affiliatenätverk – plus <sajter jag vet om>. Föreslå sedan en molnmiljö med de värdarna, installationsskript och variabler. Fråga innan du sparar, och kontrollera efteråt att källorna går att läsa.

## 2. Konfiguration och design

> Det här är en ny sajt om <nisch> på domänen <domän>, med namnet <sajtnamn>. Följ docs/01-ny-sajt.md och docs/02-konfiguration.md: skapa site-konfigurationen och sätt den som standard. Föreslå kategorier utifrån hur folk söker.

> Bygg sajten i alla fem designstilarna (naturlig, modern, magasin, nordisk, utomhus, se docs/stilar.md) med färger som passar <nisch>, och skicka skärmbilder av startsidan, en artikel, en köpguide och mobilen.

## 3. Innehållsplan

> Gör en innehållsplan enligt docs/03-innehallsplan.md: pillarsidan, 8–10 informationsartiklar och köpguider som utkast. Ange vilka källor du tänker använda för varje artikel, och vilka sökfrågor den svarar på.

## 4. Skriva

> Skriv <artikel> enligt docs/04-skriva-innehall.md. Använd bara källor du kan läsa och ange dem i sources. Det du inte kan belägga skriver du inte. Öppna en PR och skicka skärmbilder.

> Det är snart <säsong>. Föreslå säsongsartiklar som folk kommer att söka efter, med källor du kan läsa.

## 5. Bilder

> Skriv Runway-promptar enligt docs/05-bilder.md för startsidan och de publicerade artiklarna. Bilderna ska se ut som riktiga foton från Sverige.

> Här är bilderna. Kontrollera att de stämmer med texten, konvertera dem och lägg in dem där de passar.

## 6. Affiliate

> Kontrollera att allt är förberett för affiliatelänkar enligt docs/06-affiliate.md och skriv en checklista för vad jag ska göra i nätverken.

> Jag är godkänd hos <butik> via <nätverk>. Här är <djuplänkar | kanal-ID och program-ID>. Välj produkter till <artiklar>, kontrollera priserna i butiken och lägg in dem.

## 7. Lansering

> Gör en sista kontroll inför lansering enligt docs/08-lansering.md på en produktionsbyggnad.

> Sajten är live på <domän>. Kontrollera den publicerade versionen: alla sidor, sitemap, robots.txt, delningsbilder och att www skickas vidare.
