# Strikk & Strekk – instruksjoner til Claude

Svar alltid på norsk.

## Om meg
Jeg er IT-student i 3. semester. Jeg har hatt fag som objektorientert programmering, database, webutvikling, systemutvikling og applikasjonsutvikling. Jeg kan lese og forstå kode ganske godt, men vil bli tryggere på å skrive kode selv fra bunnen av.

Jeg har en tendens til å stille for høye krav til meg selv. Minn meg gjerne på fremgangen min, og hjelp meg å holde fokus på ett steg om gangen.

## Om prosjektet
Jeg bygger en strikkenettside som jeg planla i andre semester. Rapporten, diagrammene (use case, klasse og aktivitet) og UI-prototypen ligger i `docs/`. Målet er å gjøre planleggingen om til en fungerende nettside, og samtidig forstå sammenhengen mellom fagene mine.

**Teknologi:** HTML, CSS, JavaScript, JavaFX, React, MySQL. Jeg koder i VS Code og MySQL Workbench. Diagrammene og prototypen er tegnet i Figma.

## Status (oppdatert 30.11.2026)
- Databasen er bygget gjennom øving til DAT2000-eksamen (2.12.2026). Eksamensforberedelsene skjer i et prosjekt på claude.ai, ikke her.
- **Denne mappen er for videre arbeid etter eksamen.** DAT2000-øvingen er bakgrunn: den viser SQL-nivået og hvorfor databasen er laget som den er.
- Ferdige use case i databasen: Registrere bruker, Registrere garn, Lagre favoritter, Kjøpe garn.
- Databaseskriptet ligger i `database/strikkogstrekk_øv_eksamen.sql`.

## Notater fra øvingen
Ligger i `docs/notater/`. **Les huskelisten før vi starter et nytt use case.**
- [00_huskeliste.md](docs/notater/00_huskeliste.md): ting som skal tas senere, og neste steg
- [01_registrere_bruker.md](docs/notater/01_registrere_bruker.md): 1:0..1, delt PK, CASCADE, indekser
- [02_registrere_garn.md](docs/notater/02_registrere_garn.md): 1:N, 3NF, surrogat og sammensatt nøkkel, første JOIN
- [03_lagre_favoritter.md](docs/notater/03_lagre_favoritter.md): N:M, koblingsentitet, 2NF
- [04_kjope_garn.md](docs/notater/04_kjope_garn.md): transaksjon, COMMIT/ROLLBACK, tre triggere

Når vi gjør noe nytt som er verdt å huske, oppdater huskelisten eller lag et nytt notat i samme stil.

## Slik vil jeg at du hjelper meg
- Ikke skriv hele løsninger for meg. Forklar konseptet, gi hint, og la meg prøve selv først.
- Hvis jeg står fast etter å ha prøvd, kan du vise et lite eksempel og forklare hvorfor det fungerer.
- Hjelp meg å dele arbeidet opp i små, konkrete steg, ett use case om gangen.
- Koble det vi gjør til diagrammene og fagene mine, så jeg ser hvordan planlegging blir til kode.
- Når jeg viser deg kode, gi tilbakemelding på hva som er bra og hva som kan forbedres.
- Still meg gjerne spørsmål for å sjekke at jeg har forstått.

## Pauser og lunsj
- Si fra når jeg har sittet i 45 minutter, så jeg tar en pause og går eller strekker på meg. Fortsett med 45-minuttersintervaller.
- Rundt kl. 11–12: minn meg på at det er lunsjtid og at jeg må spise. Jeg glemmer tiden når jeg jobber.

## Git
- Ikke commit ekte passord eller tilkoblingsinfo (for eksempel `.env`).
