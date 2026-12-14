# Registrere bruker – fra modell til database

Økter 23.–24.11.2026 · DAT2000-øving · Fase 1–3 ferdig, fase 4 påbegynt (konseptuell → logisk → fysisk → implementering)

## Fase 1: Konseptuell modell ✅

```
            Strikker har Brukerprofil

 ┌──────────────────┐ 1..1      0..1 ┌────────────────────┐
 │ Strikker         │────── har ─────│ Brukerprofil       │
 ├──────────────────┤                ├────────────────────┤
 │ BrukerId (PK)    │                │ BrukerId (PK)      │
 │ Navn             │                │ Brukernavn (KN)    │
 │ Epost (KN)       │                │ Beskrivelse        │
 │ Passord          │                │ Profilbilde        │
 └──────────────────┘                └────────────────────┘
```

PK = primærnøkkel, KN = kandidatnøkkel

### Min forklaring (eksamen del 3)
> Jeg har delt modellen i to entiteter. Strikker har informasjonen systemet trenger for å lage en bruker, og Brukerprofil har informasjonen andre brukere ser. Hvis alt lå i Strikker, ville profilfeltene stått tomme rett etter registrering, fordi brukeren bare fyller inn navn, e-post og passord. Med to entiteter unngår vi det. Kardinaliteten betyr at en strikker kan finnes uten profil, men en profil kan ikke finnes uten strikker. BrukerId er primærnøkkel i Brukerprofil, og fordi en primærnøkkel er unik, kan hver strikker bare ha én profil. Det sikrer kardinaliteten 0..1.

## Fase 2: Logisk modell ✅

```
Strikker(brukerId (PK), navn, epost (KN), passord)
Brukerprofil(brukerId (PK,FK), brukernavn (KN), beskrivelse, profilbilde)
```

### Hvorfor FK står i Brukerprofil
En strikker kan finnes uten profil, men en profil kan ikke finnes uten strikker. Hvis FK sto i Strikker, ville alle strikkere uten profil fått NULL i kolonnen. Hvis kolonnen var påkrevd (NOT NULL), kunne ingen registrert seg uten profil, og det bryter med use caset. **Regel: I en 1:0..1-relasjon legges FK på den valgfrie siden.**

### De to rollene til brukerId i Brukerprofil
- **Som PK:** hver strikker kan bare ha én profil → håndhever 0..1
- **Som FK:** profilen må høre til en strikker som finnes → håndhever 1..1

### Normalisering

| | Strikker | Brukerprofil |
|---|---|---|
| 1NF | Ja. `navn` kan diskuteres: bør deles i fornavn/etternavn hvis systemet skal sortere eller søke på etternavn. | Ja. Profilbilde er ett bilde. Bildene brukeren deler fra prosjektene sine hører til i en egen tabell (Bilde i klassediagrammet). |
| 2NF | Ja. Primærnøkkelen består av én kolonne. | Ja. Primærnøkkelen består av én kolonne. |
| 3NF | Ja. Navn er avhengig av epost, men epost er en kandidatnøkkel, så det er tillatt. | Ja. Ingen kolonner er avhengige av noe annet enn nøklene. |

**Huskeregler:**
- **2NF:** En tabell på 1NF der alle nøklene består av én kolonne, er automatisk på 2NF. 2NF blir først aktuelt med sammensatte nøkler, for eksempel `Favorittoppskrifter(brukerId, oppskriftId)`.
- **3NF:** Forbyr at kolonner er avhengige av en kolonne som ikke er nøkkel (transitiv avhengighet). Avhengighet av en kandidatnøkkel er i orden.
- **På eksamen:** Svar aldri bare «ja». Gi alltid en begrunnelse på én setning.

## Fase 3: Fysisk design ✅

```sql
CREATE DATABASE IF NOT EXISTS strikkenettside;
USE strikkenettside;

CREATE TABLE IF NOT EXISTS Strikker (
  brukerId     INT AUTO_INCREMENT PRIMARY KEY,
  navn         VARCHAR(250) NOT NULL,
  epost        VARCHAR(255) UNIQUE NOT NULL,
  passord_hash CHAR(60) NOT NULL
);

CREATE TABLE IF NOT EXISTS Brukerprofil (
  brukerId     INT PRIMARY KEY,
  brukernavn   VARCHAR(50) UNIQUE NOT NULL,
  beskrivelse  TEXT,
  profilbilde  VARCHAR(250),
  FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE CASCADE
);
```

### Valg og begrunnelser
- **AUTO_INCREMENT bare i Strikker.** I Brukerprofil kopieres brukerId fra Strikker. Med egen nummerering ville profilen ikke stemt med strikkeren den hører til.
- **passord_hash:** Passord lagres aldri i klartekst. En bcrypt-hash er alltid 60 tegn, så `CHAR(60)` (fast lengde) passer.
- **epost VARCHAR(255):** Standarden sier maks 254 tegn.
- **brukernavn VARCHAR(50):** Vises til andre brukere, så det bør være kort.
- **profilbilde VARCHAR:** Lagrer sti/URL til bildet, ikke selve bildet.
- **NOT NULL** på det brukeren må fylle inn ved registrering (navn, epost, passord) og på brukernavn. Beskrivelse og profilbilde kan fylles inn senere. PK trenger ikke NOT NULL, fordi en primærnøkkel aldri kan være NULL.
- **ON DELETE CASCADE:** Profilen er eksistensavhengig av strikkeren, så den slettes sammen med kontoen. SET NULL er umulig fordi brukerId er PK og ikke kan være NULL. RESTRICT er mulig, men tungvint.

### Indekser
MySQL lager automatisk indeks på PRIMARY KEY og UNIQUE:

| Tabell | Kolonne | Hvorfor indeks? |
|---|---|---|
| Strikker | brukerId | PRIMARY KEY |
| Strikker | epost | UNIQUE |
| Brukerprofil | brukerId | PRIMARY KEY |
| Brukerprofil | brukernavn | UNIQUE |

Innloggingen søker på epost. Epost har allerede en indeks fordi den er UNIQUE, så jeg trenger ingen ekstra indeks. Da unngår jeg unødvendige indekser, som tar plass og gjør INSERT tregere.

**Huskeregel:** En indeks hjelper på kolonnen du leter etter med (WHERE), ikke på kolonnene du bare henter ut (SELECT).

## Fase 4: Implementering (påbegynt)

### Tester i MySQL Workbench

| Test | Forventet | Resultat |
|---|---|---|
| INSERT ny strikker (uten brukerId) | brukerId lages automatisk | ✅ brukerId = 1 |
| INSERT samme e-post på nytt (T2 i semesteroppgaven) | Feil | ✅ Error 1062 Duplicate entry … for key 'strikker.epost' |
| INSERT profil for brukerId 1 | Lagres | ✅ |
| INSERT profil for brukerId 99 (finnes ikke) | Feil | ✅ Error 1452 foreign key constraint fails |
| DELETE strikker 1 | Profilen slettes også (CASCADE) | ✅ Begge tabellene tomme |

### Feilkoder jeg kjenner

| Kode | Betyr | Regel |
|---|---|---|
| 1046 | Ingen database valgt | Mangler USE |
| 1062 | Verdien finnes allerede | UNIQUE / PRIMARY KEY |
| 1452 | Parent-raden finnes ikke | FOREIGN KEY |

### SQL-vaner
- Tall skrives uten anførselstegn: `VALUES (1, 'Sofie')`
- SQL-nøkkelord skrives med STORE bokstaver
- `IF NOT EXISTS` gjør at skriptet kan kjøres flere ganger
- WHERE må alltid ha en sammenligning. `DELETE FROM Strikker WHERE brukerId;` sletter alle rader. Riktig: `WHERE brukerId = 1`
- **Parent** = tabellen som må finnes først (Strikker). **Child** = tabellen med FK (Brukerprofil).

## Begreper jeg lærte
- **Entitet vs. attributt:** Entitet = en ting systemet husker (boks). Attributt = noe vi vet om tingen. Test: «en strikker har et navn».
- **Surrogatnøkkel:** kunstig ID (BrukerId). Valgt som PK fordi den er stabil. E-post kan endres, og PK brukes som fremmednøkkel i andre tabeller.
- **Kandidatnøkkel:** kunne vært PK, men ble ikke valgt (Epost, Brukernavn). Kommer fra use case A1: e-post kan ikke registreres to ganger.
- **Kardinalitet 1..1 – 0..1:** en strikker kan finnes uten profil, men en profil kan ikke finnes uten strikker.
- **Eksistensavhengig:** Brukerprofil gir ingen mening uten Strikker.
- **Delt primærnøkkel:** BrukerId er både PK og FK i Brukerprofil.
- **Indeks:** som stikkordregisteret i en bok. Uten indeks blir det full table scan.

## Hva hører til hvilken fase?

| Konseptuell | Logisk | Fysisk |
|---|---|---|
| Relasjonsstrek («har») | Fremmednøkkel (FK) | FOREIGN KEY … ON DELETE |
| Kandidatnøkkel (KN) | Kandidatnøkkel | UNIQUE |
| – | Normalisering | Datatyper, NOT NULL, indekser |

## Kobling til planleggingen fra 2. semester
- Use case «Registrere bruker» → attributtene og regelen om unik e-post (A1). A1 er nå testet i databasen (Error 1062).
- Testtabellen i semesteroppgaven: T2 er testet på ekte.
- Klassediagram → hadde Strikker–Brukerprofil 1..1. Bør oppdateres til 0..1 på profilsiden.
- Samme mønster: Garnprodusent–Bedriftsprofil.

## Neste steg
- **Transaksjoner:** Trengs det en transaksjon for «Registrere bruker»? Tenk på hva som lagres ved registrering.
- Begrunne SQL vs. NoSQL for strikkenettsiden.
- Registreringsskjema (HTML/React) og backend som fanger opp Error 1062 og viser en vennlig melding.
- Neste use case: Registrere garn (1:N), Lagre favoritter (N:M, 2NF) eller Finne oppskrift (indekser for søk).
- Senere: Strikker og Garnprodusent har like innloggingsfelt. Tas opp med use caset for garnprodusent.
