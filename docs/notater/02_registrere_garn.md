# Registrere garn – fra modell til database

Økt 25.11.2026 · DAT2000-øving · Alle fire faser ferdig ✅ (konseptuell → logisk → fysisk → implementering)

Kilder fra planleggingen: klassediagrammet (Strikker 1..1 Garnlager 1..* Garn), aktivitetsdiagrammet «Registrere garnlager» og test T3 (garntype, mengde, farge). Det finnes ingen skriftlig use case-beskrivelse for dette i rapporten.

## Fase 1: Konseptuell modell ✅

```
 Strikker 1..1 ──── har ──── 0..* Garn 0..* ──── er av typen ──── 1..1 ProdusentGarn
```

- **Strikker:** brukerId (PK), navn, epost (KN), passord
- **Garn:** garnId (PK), farge, partiNr, mengdeGram
- **ProdusentGarn:** produsentGarnId (PK), garnNavn, produsent, strikkefasthetMin/Max, pinnestrMin/Max, meterPerNoste, nosteVekt, tykkelse. KN: (garnNavn, produsent) sammen.

### Viktige valg
- **Garnlager er ikke en entitet.** Det har ingen egne attributter. «Karis garnlager» er bare alle Garn-radene som tilhører henne. I klassediagrammet er Garnlager en klasse fordi den har metoder (OOP), men en database lagrer bare data. En klasse uten data blir ikke en tabell. I databasen blir garnlageret en spørring (JOIN + `WHERE brukerId = …`).
- **Strikker–Garn er 1:N, ikke N:M.** Hver garnrad er en strikkers egen beholdning, ikke et produkt. Kari og Ola kan ha likt garn, men det er to forskjellige rader. Hvis Kari bruker opp sitt, forsvinner ikke Olas.
- **Avledet attributt:** Antall nøster lagres ikke, fordi det kan regnes ut: antall nøster = mengdeGram ÷ nosteVekt. Da kan gram og nøster aldri bli uenige. At brukeren kan skrive inn i nøster (skyveknapp) hører til brukergrensesnittet.
- **Tykkelse beholdes** i tillegg til pinnestørrelse, fordi nye strikkere søker etter «tynt/tykt», ikke pinnestørrelse (brukerbehov). *(Endret 26.11: tykkelse ble fjernet og regnes nå ut fra pinnestørrelse. Se notatet om favoritter.)*
- **Garn → ProdusentGarn 0..\*:** Et produsentgarn kan finnes før noen har det i lageret, fordi garnprodusentene legger det ut først.

### Min forklaring (eksamen del 3)
> Garnlager er ikke en entitet fordi den ikke har noen egne attributter. Den blir laget ved at alle garnradene som hører til en strikker samles. Relasjonen er en til mange (1:N) fordi hvert garn hører til én strikker, og en strikker har null eller flere garn. Hver garnrad er en strikkers egen beholdning, ikke et produkt. Selv om to strikkere har likt garn, er det to forskjellige rader.

## Fase 2: Logisk modell ✅

```
Strikker(brukerId (PK), navn, epost (KN), passord)
Garn(garnId (PK), farge, partiNr, mengdeGram, brukerId (FK), produsentGarnId (FK))
ProdusentGarn(produsentGarnId (PK), garnNavn, produsent, strikkefasthetMin, strikkefasthetMax,
              pinnestrMin, pinnestrMax, meterPerNoste, nosteVekt, tykkelse)
              KN: (garnNavn, produsent) sammen
```

- **Regel:** I en 1:N-relasjon står FK alltid på N-siden. Én kolonne i Strikker kan ikke peke på fem garn, men hvert garn kan peke på sin ene eier.
- I Garn er brukerId bare FK (ikke PK, slik den var i Brukerprofil). Den samme brukerId kan stå på mange rader. Det er «mange»-delen av 1:N.
- Garn har ingen kandidatnøkkel. Partinummer er ikke unikt, fordi tusenvis av nøster kan ha samme parti.
- Garn har to fremmednøkler.

### Normalisering
Første versjon av Garn var **ikke på 3NF**:

```
garnId → (produsent, type) → strikkefasthet, pinnestørrelse, meterPerNøste, nøstevekt, tykkelse
```

Alt som står på etiketten er avhengig av produsent og type, ikke av garnId. Det er en transitiv avhengighet. Problemer:
- **Redundans:** 500 strikkere med Drops Alpaca gir de samme tallene 500 ganger.
- **Inkonsistens:** Hvis Ola skriver 160 m i stedet for 167 m, vet ingen hvilken rad som har rett.
- **Oppdatering:** Hvis Drops endrer nøstevekten, må alle radene oppdateres.

**Løsning:** Flytt de avhengige kolonnene ut i en egen tabell, ProdusentGarn. Det som står på etiketten flytter. Det som er spesielt for akkurat dine nøster (farge, parti, mengde), blir igjen i Garn. Normaliseringen ga en ny entitet, så den konseptuelle modellen ble oppdatert. Man går frem og tilbake mellom fasene.

| | Garn (etter oppdeling) |
|---|---|
| 1NF | Ja. Farge lagres som ett fargenavn eller fargenummer fra produsenten, ikke som en liste. (Hvis man må søke på hver farge for seg: egen tabell `GarnFarge(garnId, farge)`.) |
| 2NF | Ja. Primærnøkkelen består av én kolonne. |
| 3NF | Ja. Farge, partiNr og mengdeGram er bare avhengige av garnId. |

### Sammensatt nøkkel eller surrogatnøkkel i ProdusentGarn?

| | Sammensatt (produsent, garnNavn) | Surrogat produsentGarnId ✅ valgt |
|---|---|---|
| For | Ingen ekstra kolonne, meningsfull, hindrer duplikater automatisk | Kort INT som FK, stabil, samme mønster som brukerId/garnId |
| Imot | FK i Garn blir to tekstkolonner, navnebytte må oppdateres overalt, «Drops»/«DROPS» | Trenger `UNIQUE(garnNavn, produsent)` for å hindre duplikater |

**Begrunnelse:** Surrogatnøkkel for å være konsekvent med resten av designet. (garnNavn, produsent) blir en sammensatt kandidatnøkkel: unik som par, men ikke hver for seg.

## Fase 3: Fysisk design ✅

```sql
-- Slette i riktig rekkefølge: child (Garn) før parent (ProdusentGarn)
DROP TABLE IF EXISTS Garn;
DROP TABLE IF EXISTS ProdusentGarn;

-- Parent først
CREATE TABLE ProdusentGarn (
    produsentGarnId   INT AUTO_INCREMENT PRIMARY KEY,
    garnNavn          VARCHAR(250) NOT NULL,
    produsent         VARCHAR(150) NOT NULL,
    strikkefasthetMin INT NOT NULL,
    strikkefasthetMax INT NOT NULL,
    pinnestrMin       DECIMAL(3,1) NOT NULL,
    pinnestrMax       DECIMAL(3,1) NOT NULL,
    meterPerNoste     INT NOT NULL,
    nosteVekt         INT NOT NULL,
    tykkelse          VARCHAR(100) NOT NULL,
    UNIQUE (garnNavn, produsent),
    CHECK (strikkefasthetMin <= strikkefasthetMax),
    CHECK (pinnestrMin <= pinnestrMax)
);

CREATE TABLE Garn (
    garnId          INT AUTO_INCREMENT PRIMARY KEY,
    brukerId        INT NOT NULL,
    produsentGarnId INT NOT NULL,
    farge           VARCHAR(255) NOT NULL,
    partiNr         VARCHAR(50),
    mengdeGram      INT NOT NULL,
    FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE CASCADE,
    FOREIGN KEY (produsentGarnId) REFERENCES ProdusentGarn(produsentGarnId) -- RESTRICT (standard)
);
```

### Valg og begrunnelser
- **Rekkefølge:** ProdusentGarn må lages før Garn, fordi Garn peker på den. Ved sletting er det omvendt: Garn (child) først.
- **Min/max på pinnestørrelse og strikkefasthet:** Oppdaget under testing. Etiketter oppgir ofte et intervall (2,5–3). Når det bare er én verdi, settes min = max, så begge kan være NOT NULL og søk fungerer likt for alle garn.
- **DECIMAL(3,1):** første tall = sifre totalt, andre = sifre etter komma. Lagrer opptil 99,9. DECIMAL lagrer nøyaktig, DOUBLE omtrentlig. DECIMAL uten tall = DECIMAL(10,0) = ingen desimaler (3,5 blir 4).
- **partiNr VARCHAR:** Partinumre kan ha bokstaver eller starte med 0. Tall du aldri regner med, lagres som tekst. Kan være NULL (restegarn uten etikett).
- **NOT NULL på brukerId og produsentGarnId:** Kardinaliteten er 1..1 mot begge.
- **UNIQUE (garnNavn, produsent):** sammensatt kandidatnøkkel, skrevet som egen linje.
- **CHECK:** hindrer at min er større enn max.
- **ON DELETE mot Strikker = CASCADE:** Garnet er strikkerens eget og eksistensavhengig.
- **ON DELETE mot ProdusentGarn = RESTRICT:** En produsent skal ikke kunne slette garn fra 500 strikkeres lager. Uten ON DELETE bruker MySQL RESTRICT (NO ACTION) som standard, men det er lurt å skrive det ut for å vise at valget er bevisst.
- **Kolonnenavn** uten æ/ø/å, og ikke SQL-nøkkelord (`type` → `garnNavn`).

## Fase 4: Implementering ✅

### Tester i MySQL Workbench

| Test | Forventet | Resultat |
|---|---|---|
| INSERT ny strikker (Guro) | Ny brukerId | brukerId = 3, ikke 2. Den feilede INSERT-en fra i går «brukte opp» nummer 2. AUTO_INCREMENT gjenbruker aldri nummer, og hull er normalt. |
| INSERT pinnestr '2.5-3' i DECIMAL | Feil | ✅ Avvist. Førte til min/max-kolonner. |
| INSERT ProdusentGarn (Petunia, SISU) | Lagres | ✅ |
| INSERT Garn med partiNr 0405 uten anførselstegn | – | Ble lagret som 405. Verdien du sender inn bestemmer tekst/tall. Rettet med '0405'. |
| UPDATE partiNr | Én rad endres | ✅ `UPDATE Garn SET partiNr = '0405' WHERE garnId = 1;` |
| Samme garn to ganger | Tillatt (ingen KN i Garn) | ✅ Duplikat tillatt, slettet med `WHERE garnId = 3` |
| DELETE SISU fra ProdusentGarn mens Guro har det | Feil (RESTRICT) | ✅ Error 1451, garn_ibfk_2 |

### Første JOIN: Gurus garnlager

```sql
SELECT navn, garnNavn, produsent, farge, mengdeGram
FROM Garn
JOIN ProdusentGarn ON Garn.produsentGarnId = ProdusentGarn.produsentGarnId
JOIN Strikker      ON Garn.brukerId = Strikker.brukerId
WHERE Garn.brukerId = 3;
```

| navn | garnNavn | produsent | farge | mengdeGram |
|---|---|---|---|---|
| Guro | PETUNIA | Rauma garn | Grønn | 200 |
| Guro | SISU | Sandnes garn | Hvit | 400 |

**Min forklaring (eksamen del 3):**
> Den første JOIN-linjen kobler Garn-tabellen og ProdusentGarn-tabellen sammen, og den andre kobler Strikker og Garn. WHERE henter garnlageret til brukeren med id 3.

**Huskeregler for JOIN:**
- `ON fremmednøkkel = primærnøkkel`. Kolonnene har samme navn fordi de betyr det samme.
- En feil ON gir feil resultat eller 0 rader, ikke en feilmelding. (`Garn.brukerId = ProdusentGarn.produsentGarnId` ga 0 rader.)
- WHERE filtrerer rader. Den legger ikke til kolonner. For å vise data fra en tabell til, trengs en JOIN til.
- JOIN setter sammen igjen dataene som normaliseringen delte opp. «PETUNIA» lagres én gang, men vises på alle radene som peker på det.

### Feilkoder jeg kjenner

| Kode | Betyr | Regel |
|---|---|---|
| 1046 | Ingen database valgt | Mangler USE |
| 1062 | Verdien finnes allerede | UNIQUE / PRIMARY KEY |
| 1452 | Prøver å legge til child som peker på en parent som ikke finnes | FOREIGN KEY |
| 1451 | Prøver å slette parent som fortsatt har children | FOREIGN KEY + RESTRICT |

### SQL-vaner (påfyll)
- WHERE må alltid ha en sammenligning (glemt to ganger: DELETE og UPDATE). Les over WHERE før du kjører UPDATE eller DELETE.
- Bruk primærnøkkelen i WHERE når du skal endre eller slette én bestemt rad.
- Tall uten anførselstegn, desimaler med punktum (2.5).
- DROP TABLE sletter hele tabellen med data. DELETE sletter rader. `CREATE TABLE IF NOT EXISTS` erstatter ikke en gammel versjon.
- Workbench: Tab / Shift+Tab for innrykk på flere linjer, Ctrl+B for automatisk formatering.

## Ting å se på senere
- Tykkelse er fritekst («medium», «Tynn»). Store/små bokstaver og ulike ord («tynt», «fin») gir problemer i søk. Mulige løsninger: ENUM eller en egen oppslagstabell. *(Løst 26.11: kolonnen er fjernet og tykkelse regnes ut fra pinnestørrelse.)*
- Indekser for søk: Søk på tykkelse, pinnestørrelse og strikkefasthet hører til use caset «Finne oppskrift basert på garn».
- Oppdatere klassediagrammet: Garnlager som klasse er greit i OOP, men ikke som tabell.
- Oppdatere logisk modell og Figma med de nye kolonnenavnene (garnNavn, min/max, uten æøå).
