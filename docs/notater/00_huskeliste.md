# Huskeliste – ting å ta senere

Samlet underveis i DAT2000-øvingen. Sjekk denne før du starter et nytt use case.

## Plan frem mot eksamen 2. desember

| Dag | Plan |
|---|---|
| Søn 29.11 | ✅ Tre triggere (BEFORE INSERT, BEFORE UPDATE, AFTER DELETE) |
| Man 30.11 | Forklare triggerne med egne ord → SQL kontra NoSQL → ukjente scenarioer → kodesnutter (i DAT2000-prosjektet) |
| Tir 1.12 | Prøveeksamen fra foreleser kl. 9–12, så det som henger igjen. Rolig kveld. |
| Ons 2.12 | Eksamen kl. 9 🍀 |

## Ferdig så langt

| Use case | Relasjon | Eksamenstemaer |
|---|---|---|
| Registrere bruker (23.–24.11) | 1:0..1 | delt PK, kandidatnøkkel, UNIQUE, CASCADE, indekser fra PK/UNIQUE |
| Registrere garn (25.11) | 1:N | 3NF-brudd løst, surrogat vs. sammensatt nøkkel, RESTRICT, DECIMAL, CHECK, første JOIN |
| Lagre favoritter (26.11) | N:M | koblingsentitet, sammensatt PK, 2NF med eget eksempel, indeks på sammensatt nøkkel |
| Kjøpe garn (27. og 29.11) | kjede av 1:N + N:M | avledede attributter, transaksjon med COMMIT og ROLLBACK, tre triggere |

## Til «Finne oppskrift basert på garn»
- **Garnmengde per størrelse (1NF).** En oppskrift har ofte flere størrelser (S: 200 g, M: 250 g, L: 300 g). Å skrive alt i én celle bryter 1NF. Løsning: egen tabell `OppskriftStorrelse(oppskriftId (PK,FK), storrelse (PK), garnmengde)`. Foreløpig (25.–26.11) gjelder `garnmengde` i `Oppskrift` bare én størrelse. Det er en kjent begrensning.
- Vurdere JSON-kolonne eller MongoDB for oppskrifter.
- **Tykkelse regnes ut fra pinnestørrelse** (kolonnen ble fjernet 26.11). Nettsiden/spørringen må vise «tynt / medium / tykt» basert på `pinnestrMin`/`pinnestrMax`.
- **Indekser for søk:** Søk på pinnestørrelse, strikkefasthet, vanskelighetsgrad og garnmengde. Hvilke kolonner står i WHERE?
- **Hvordan kobles oppskrift til garn?** Oppskriften anbefaler et garn (`ProdusentGarn`), eller en garnkategori (strikkefasthet/pinnestørrelse). Sannsynligvis en ny relasjon.

## Andre ting
- **Trigger 2** (`oppdaterPrisOrdrelinje`) endrer prisen også i betalte bestillinger. Bør sjekke `bestillingStatus = 'handlekurv'` med `IF … THEN … END IF`.
- **Klassediagrammet bør oppdateres:**
  - Strikker–Brukerprofil: 1..1 → 0..1 på profilsiden
  - Garnlager er greit som klasse i OOP, men blir ikke en tabell
  - Favorittoppskrifter er en koblingsentitet (N:M)
  - Ny: Bestilling og Ordrelinje (finnes ikke i klassediagrammet)
- Strikker og Garnprodusent har like innloggingsfelt (navn, epost, passord). Tas opp med use caset for garnprodusent.
- **Implementering av nettsiden** (HTML/React, backend som fanger Error 1062 og kjører ROLLBACK ved feil i kjøp): etter eksamen.
- **Dele opp SQL-skriptet etter eksamen** (anbefalt av foreleser). Én fil per use case med nummer foran (`00_opprett_database.sql`, `01_registrere_bruker.sql` …), så rekkefølgen parent → child blir riktig (ellers Error 1824). Testdata i egne filer i `database/testdata/`, med `USE strikkenettside;` øverst. `CREATE TABLE` skal vise tabellen slik den er nå: `beskrivelse` rett inn i ProdusentGarn, `tykkelse` ut, ingen `ALTER TABLE`. Begynn med 00 og 01 og få tilbakemelding. NB: Den fulle versjonen av skriptet (400–500 linjer) ligger ikke i `database/` ennå.
- **Commit til GitHub etter eksamen.** Skriptet ligger i `database/`. Ikke commit ekte passord eller tilkoblingsinfo.
