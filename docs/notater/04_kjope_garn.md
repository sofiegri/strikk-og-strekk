 # Kjøpe garn – fra modell til database

Økter 27. og 29.11.2026 · DAT2000-øving · Fase 1–4 ferdig, med transaksjon og tre triggere (alle fem valg brukt) ✅

Kilder fra planleggingen: use case «Kjøpe garn» (hovedflyt, postbetingelser, A1 utsolgt, A2 betaling feiler, A3 handlekurv lagres midlertidig) og klassediagrammet (Garnprodukt: Pris, Navn, Bilde, LagerStatus, Beskrivelse, Produsent).

## Fase 1: Konseptuell modell ✅

```
Strikker 1..1 ─ legger inn ─ 0..* Bestilling 1..1 ─ inneholder ─ 0..* Ordrelinje 0..* ─ gjelder ─ 1..1 Garnprodukt 0..* ─ er av typen ─ 1..1 ProdusentGarn
```

- **Bestilling:** bestillingId (PK), dato, bestillingStatus
- **Ordrelinje:** antall, pris. Identifiseres av Bestilling + Garnprodukt.
- **Garnprodukt:** garnProduktId (PK), pris, bilde, farge, lagerAntall. KN: (produsentGarnId, farge) sammen.
- **ProdusentGarn:** + beskrivelse (flyttet hit, se under)

### Hva ble entiteter, og hva ble det ikke?

| Kandidat | Resultat | Hvorfor |
|---|---|---|
| Kjøp / bestilling | Bestilling | To ord for det samme |
| Handlekurv | Status på Bestilling | En handlekurv er en bestilling som ikke er fullført. Løser A3: handlekurven ligger i databasen. |
| Ordrehistorikk | Spørring | Alle bestillingene til én strikker med status ≠ 'handlekurv' (som Garnlager) |
| Kvittering | Visning | Inneholder ikke noe som ikke allerede står i bestillingen |
| Totalsum | Avledet | Summen av antall × pris i ordrelinjene. Lagres ikke. |
| Utsolgt | Avledet | lagerAntall = 0 |

**Prinsippet brukt for tredje gang:** Det som kan regnes ut, lagres ikke (antall nøster, tykkelse, totalsum).

### Viktige poeng
- **Bestilling–Garnprodukt er N:M** (én bestilling har mange produkter, ett produkt er i mange bestillinger), løst med koblingsentiteten Ordrelinje.
- **Garnprodukt ≠ ProdusentGarn.** ProdusentGarn beskriver garnet (Petunia). Garnprodukt er det som selges (Petunia grønn, 69,50 kr, 10 på lager). Én Petunia → mange garnprodukter (farger).
- **beskrivelse flyttet til ProdusentGarn**, fordi den er lik for alle farger. I Garnprodukt ville den brutt 3NF.

## Fase 2: Logisk modell ✅

```
Bestilling(bestillingId (PK), dato, bestillingStatus, brukerId (FK))
Garnprodukt(garnProduktId (PK), pris, bilde, farge, lagerAntall, produsentGarnId (FK))
            KN: (produsentGarnId, farge) sammen
Ordrelinje(bestillingId (PK,FK), garnProduktId (PK,FK), antall, pris)
```

**FK på N-siden:** Én celle kan bare holde én verdi. Guro har 10 bestillinger, og de kan ikke stå i én celle i Strikker. Derfor peker «mange»-siden på «én»-siden.

### Normalisering
**Ordrelinje.pris er ikke redundans:**
> Garnprodukt.pris og Ordrelinje.pris er ikke redundans fordi de betyr forskjellige ting i systemet. Garnprodukt.pris er hva garnet koster akkurat nå og kan endres, mens Ordrelinje.pris er hva brukeren betalte, og den kan ikke endres.

**2NF i Ordrelinje:**
> Ordrelinje er på 2NF fordi begge attributtene, antall og pris, er avhengige av hele nøkkelen (bestillingId, garnProduktId).

Eksempel: Petunia grønn (5) kostet 69 i mai og 79 i juni. Prisen er altså ikke bestemt av garnProduktId alene, men av hvilken bestilling.

## Fase 3: Fysisk design ✅

```sql
ALTER TABLE ProdusentGarn ADD COLUMN beskrivelse VARCHAR(500);
ALTER TABLE ProdusentGarn MODIFY COLUMN beskrivelse VARCHAR(500) AFTER produsent;

-- Bestilling og Garnprodukt i valgfri rekkefølge, Ordrelinje sist
CREATE TABLE Bestilling (
    bestillingId     INT AUTO_INCREMENT PRIMARY KEY,
    brukerId         INT NOT NULL,
    dato             DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    bestillingStatus VARCHAR(20) NOT NULL DEFAULT 'handlekurv',
    CHECK (bestillingStatus IN ('handlekurv', 'betalt', 'sendt', 'kansellert')),
    FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE RESTRICT
);

CREATE TABLE Garnprodukt (
    garnProduktId   INT AUTO_INCREMENT PRIMARY KEY,
    produsentGarnId INT NOT NULL,
    pris            DECIMAL(6,2) NOT NULL,
    bilde           VARCHAR(255),
    farge           VARCHAR(50) NOT NULL,
    lagerAntall     INT NOT NULL DEFAULT 0,
    UNIQUE (produsentGarnId, farge),
    FOREIGN KEY (produsentGarnId) REFERENCES ProdusentGarn(produsentGarnId) ON DELETE RESTRICT,
    CHECK (lagerAntall >= 0)
);

CREATE TABLE Ordrelinje (
    bestillingId  INT NOT NULL,
    garnProduktId INT NOT NULL,
    antall        INT NOT NULL,
    pris          DECIMAL(6,2) NOT NULL,
    CHECK (antall >= 1),
    PRIMARY KEY (bestillingId, garnProduktId),
    FOREIGN KEY (bestillingId)  REFERENCES Bestilling(bestillingId)   ON DELETE CASCADE,
    FOREIGN KEY (garnProduktId) REFERENCES Garnprodukt(garnProduktId) ON DELETE RESTRICT
);
```

### Valg og begrunnelser

| Hva | Valg | Hvorfor |
|---|---|---|
| pris | DECIMAL(6,2) | Penger må lagres nøyaktig. 6 sifre totalt, 2 etter komma → opptil 9 999,99. (3,2) gir bare 9,99! |
| status → bestillingStatus | nytt navn | STATUS er et nøkkelord i MySQL (som type) |
| bestillingStatus | CHECK + NOT NULL + DEFAULT 'handlekurv' | DEFAULT må være en av verdiene i CHECK, ellers Error 3819. NULL slipper gjennom CHECK. |
| lagerAntall | NOT NULL DEFAULT 0, CHECK ≥ 0 | 0 = utsolgt (vi vet det), NULL = ukjent. Nytt produkt har 0 til butikken registrerer varer. CHECK mot et fast tall trenger ingen ekstra kolonne. |
| farge | NOT NULL | Del av kandidatnøkkelen. NULL regnes ikke som duplikat, så Petunia uten farge kunne blitt lagt inn mange ganger. |
| antall | CHECK ≥ 1 | Man kan ikke bestille 0 eller −3 nøster |
| Bestilling → Strikker | RESTRICT | Kvitteringer må tas vare på (bokføringsloven). Konsekvens: Kontoen kan ikke slettes mens det finnes bestillinger. I praksis deaktiveres kontoen. |
| Ordrelinje → Bestilling | CASCADE | En ordrelinje er en del av bestillingen |
| Ordrelinje → Garnprodukt | RESTRICT | Kvitteringen skal ikke miste linjer. Et utgått produkt får lagerAntall 0 i stedet for å slettes. |
| Garnprodukt → ProdusentGarn | RESTRICT | Samme tankegang som Garn → ProdusentGarn |

- ON DELETE har bare ett valg: `ON DELETE RESTRICT`, ikke `CASCADE RESTRICT`.
- Samme kolonnenavn i flere tabeller er greit (farge i Garn og Garnprodukt). Skriv tabellnavnet foran i JOIN.
- **Trikset mot den vanligste feilen:** Hver gang du skriver `FOREIGN KEY (x)`, sjekk at x står som kolonne lenger opp. (Glemt fire ganger, riktig på første forsøk i Ordrelinje.)

## Fase 4: Implementering, transaksjon og triggere ✅

### Testdata

```sql
INSERT INTO Garnprodukt (produsentGarnId, pris, bilde, farge, lagerAntall)
VALUES (1, 69.50, 'petunia_gronn.jpg', 'grønn', 10),
       (2, 59.00, 'SISU_hvit.jpg', 'hvit', 3);

INSERT INTO Bestilling (brukerId) VALUES (3);   -- dato og status fylles inn automatisk

INSERT INTO Ordrelinje (bestillingId, garnProduktId, antall, pris)
VALUES (1, 2, 2, 59.00);   -- prisen «fryses» fra Garnprodukt
```

- Bare kolonner med AUTO_INCREMENT eller DEFAULT kan utelates i INSERT. Alt annet må oppgis. I Bestilling er brukerId den eneste kolonnen databasen ikke kan fylle inn selv.
- Å legge noe i handlekurven endrer ikke lageret. Det er kjøpet som gjør det.

### Transaksjonen: gjennomføre kjøp

```sql
START TRANSACTION;
UPDATE Bestilling  SET bestillingStatus = 'betalt'       WHERE bestillingId = 1;
UPDATE Garnprodukt SET lagerAntall = lagerAntall - 2     WHERE garnProduktId = 2;
COMMIT;
-- ROLLBACK;  -- brukes i stedet for COMMIT hvis noe går galt
```

- `SET kolonne = kolonne - 2` regner ut fra verdien som står der nå.
- COMMIT og ROLLBACK er enten–eller. Etter COMMIT er endringene lagret, og ROLLBACK har ingenting å angre.
- WHERE i UPDATE: Uten `WHERE garnProduktId = 2` ville lageret til alle produktene blitt redusert.

**Test 1** (bestilling 1, 3 på lager): COMMIT → status 'betalt', SISU 3 → 1 ✅

**Test 2** (bestilling 2, 2 SISU når det er 1 på lager):
1. UPDATE status → 'betalt' (går gjennom)
2. UPDATE lager → Error 3819 (garnprodukt_chk_1, 1 − 2 = −1)
3. SELECT viser bestilling 2 som 'betalt', men lageret er 1 → inkonsistent!
4. `ROLLBACK;` → bestilling 2 er tilbake til 'handlekurv' ✅

**CHECK og transaksjon jobber sammen:** CHECK oppdager feilen, og ROLLBACK rydder opp. Så lenge COMMIT ikke er kjørt, er endringene i transaksjonen bare foreløpige.

| | Uten transaksjon | Med transaksjon |
|---|---|---|
| Status | 'betalt' (feil) | 'handlekurv' ✅ |
| Lager | 1 | 1 ✅ |
| Resultat | Guro har betalt for garn som ikke finnes | Ingenting har skjedd, og Guro får beskjed om at det er utsolgt (A1) |

**Min forklaring (eksamen del 3):**
> Kjøpet må være en transaksjon fordi oppdateringen av status og lager må skje sammen: enten begge eller ingen (atomisitet, A-en i ACID). I testen min gikk statusen til 'betalt', men lageret kunne ikke reduseres fordi CHECK stoppet det. Uten transaksjon ville Guro ha betalt for garn som ikke finnes. Med ROLLBACK ble begge endringene angret, og databasen var konsistent igjen.

### Trigger 1: sette riktig pris når varen legges i kurven (29.11)
**Behov:** Før måtte prisen skrives inn for hånd når noe ble lagt i handlekurven. Det kunne bli feil (5.90 i stedet for 59.00), og det var dobbelt arbeid. Triggeren sørger for at det er riktig pris som «fryses» i ordrelinjen.

```sql
DELIMITER //
CREATE TRIGGER settPrisOrdrelinje             -- hva triggeren gjør
BEFORE INSERT ON Ordrelinje
FOR EACH ROW
BEGIN
    SET NEW.pris = (SELECT pris FROM Garnprodukt WHERE garnProduktId = NEW.garnProduktId);  -- henter prisen fra Garnprodukt
END //
DELIMITER ;
```

**Test:** `INSERT INTO Ordrelinje (...) VALUES (2, 1, 1, 5.90);` med bevisst feil pris → lagret som 69.50 ✅

### Trigger 2: oppdatere prisen når antallet endres (29.11)
**Valg:** Så lenge varen ligger i handlekurven, skal den ha dagens pris, fordi kjøpet ikke er gjennomført ennå (slik de fleste nettbutikker gjør).

```sql
DELIMITER //
CREATE TRIGGER oppdaterPrisOrdrelinje
BEFORE UPDATE ON Ordrelinje
FOR EACH ROW
BEGIN
    SET NEW.pris = (SELECT pris FROM Garnprodukt WHERE garnProduktId = NEW.garnProduktId);
END //
DELIMITER ;
```

**Test:**
```sql
UPDATE Garnprodukt SET pris = 79.00 WHERE garnProduktId = 1;                    -- Rauma setter opp prisen
UPDATE Ordrelinje SET antall = 3 WHERE garnProduktId = 1 AND bestillingId = 2;  -- Guro endrer antall
```
→ antall 3, pris 79.00 ✅

- **Sammensatt nøkkel i WHERE:** For å treffe én rad i Ordrelinje må begge delene av nøkkelen sjekkes, koblet med AND.
- **UPDATE-mønsteret:** `UPDATE tabell SET kolonne = nyVerdi WHERE kolonne = verdi;`
- To triggere kan ikke ha samme navn.

> ⚠️ **Svakhet å tenke på:** Trigger 2 kjører på alle ordrelinjer, også i bestillinger som er betalt. Hvis noen endrer en linje i en betalt bestilling, endres prisen på kvitteringen, og det skal aldri skje. Løsning: Triggeren må sjekke bestillingStatus i Bestilling og bare oppdatere prisen hvis den er 'handlekurv' (med `IF … THEN … END IF`).

### Trigger 3: logge varer som fjernes fra kurven (29.11)
**Behov:** Butikken vil vite hvilke varer folk legger i kurven, men så fjerner igjen (kan bety at prisen er for høy).

```sql
CREATE TABLE FjernetFraKurv (
    fjernetId     INT AUTO_INCREMENT PRIMARY KEY,
    garnProduktId INT NOT NULL,
    bestillingId  INT NOT NULL,
    fjernetAntall INT NOT NULL,
    datoFjernet   DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
);

DELIMITER //
CREATE TRIGGER fjernerProduktFraKurv
AFTER DELETE ON Ordrelinje
FOR EACH ROW
BEGIN
    INSERT INTO FjernetFraKurv (garnProduktId, bestillingId, fjernetAntall)
    VALUES (OLD.garnProduktId, OLD.bestillingId, OLD.antall);
END //
DELIMITER ;
```

**Test:** `DELETE FROM Ordrelinje WHERE garnProduktId = 1 AND bestillingId = 2;` → loggen fikk raden (1, 1, 2, 3, tidspunkt) ✅

- **AFTER:** Vi logger etter at slettingen faktisk har skjedd.
- **OLD.:** Raden er borte, så det finnes ingen NEW. OLD er den eneste måten å vite hva som ble slettet.
- **INSERT inne i en trigger:** Triggeren kan skrive til en annen tabell.
- Kolonnelisten bruker loggens navn (fjernetAntall), VALUES bruker Ordrelinjes navn (OLD.antall). Feil navn → Error 1054 Unknown column, ofte først når triggeren kjøres.
- Fast kodede verdier (`VALUES (1, 2, 3)`) ville logget det samme hver gang. Bruk `OLD.`.
- **Ingen FOREIGN KEY i loggtabellen:** En logg er en historisk registrering. Med FK + CASCADE forsvinner historikken. Med FK + RESTRICT blokkerer loggen sletting i resten av systemet. Uten FK står loggen igjen urørt. (Samme tankegang som Ordrelinje.pris: Det som har skjedd, skal ikke endres.)

### Slik er en trigger bygd opp – alle fem valg brukt

| Del | Valg | Trigger 1 | Trigger 2 | Trigger 3 |
|---|---|---|---|---|
| Når? | BEFORE / AFTER | BEFORE | BEFORE | AFTER |
| Hva? | INSERT / UPDATE / DELETE | INSERT | UPDATE | DELETE |
| Hvor? | tabell | Ordrelinje | Ordrelinje | Ordrelinje |
| Bruker | NEW / OLD | NEW | NEW | OLD |
| Gjør | | endrer raden (SET NEW.pris) | endrer raden (SET NEW.pris) | skriver til en annen tabell (INSERT) |

- **BEFORE** når du vil endre raden før den lagres. **AFTER** når du vil reagere på noe som har skjedd.
- **NEW.kolonne** er verdien som er på vei inn (INSERT/UPDATE). **OLD.kolonne** er den gamle verdien (UPDATE/DELETE).
- **DELIMITER //:** Inne i BEGIN … END står det `;`. Uten DELIMITER tror MySQL at triggeren slutter ved det første semikolonet. Sett tilbake med `DELIMITER ;` til slutt.
- **FOR EACH ROW:** kjøres én gang per rad.
- **Delspørring (subquery):** en SELECT i parentes som må gi nøyaktig én verdi. Uten sammenligning i WHERE (`WHERE NEW.garnProduktId`) treffer den alle radene → Error 1242: Subquery returns more than 1 row.
- **Fast kodet verdi er feil:** `WHERE garnProduktId = 2` ville gitt SISU-pris på alt. Bruk `NEW.garnProduktId`.
- **Triggernavn:** verb + tabell (`settPrisOrdrelinje`), så man skjønner hva den gjør uten å lese koden.

**Samme mønstre i et annet scenario (konsertbillett):**
```sql
-- BEFORE INSERT: hent pris
SET NEW.pris = (SELECT pris FROM Konsert WHERE konsertId = NEW.konsertId);

-- AFTER DELETE: logg avbestilling
INSERT INTO Avbestilt (konsertId, kundeId, antallBilletter)
VALUES (OLD.konsertId, OLD.kundeId, OLD.antall);
```

## Nye SQL-kommandoer

| Kommando | Gjør |
|---|---|
| `ALTER TABLE … MODIFY COLUMN … AFTER …` | Flytter en kolonne (rekkefølgen er bare kosmetisk) |
| `START TRANSACTION;` | Starter en transaksjon |
| `COMMIT;` | Lagrer alt siden START TRANSACTION |
| `ROLLBACK;` | Angrer alt siden START TRANSACTION |
| `SET x = x - 2` | Regner ut ny verdi fra den gamle |
| `CREATE TRIGGER … BEFORE/AFTER INSERT/UPDATE/DELETE ON … FOR EACH ROW` | Kode som kjøres automatisk |
| `DELIMITER // … DELIMITER ;` | Endrer midlertidig hva som avslutter en setning |
| `WHERE a = 1 AND b = 2` | To betingelser (sammensatt nøkkel) |
| `DELETE FROM … WHERE a = 1 AND b = 2;` | Sletter én rad med sammensatt nøkkel |
| Ctrl + Enter (Workbench) | Kjører linjen markøren står på |

## Feilkoder (oppdatert, samlet liste)

| Kode | Betyr | Regel |
|---|---|---|
| 1046 | Ingen database valgt | Mangler USE |
| 1054 | Ukjent kolonne | Skrivefeil eller feil kolonnenavn |
| 1062 | Verdien finnes allerede | UNIQUE / PRIMARY KEY |
| 1067 | Ugyldig standardverdi | Feil datatype til DEFAULT |
| 1242 | Delspørringen gir mer enn én rad | Mangler sammenligning i WHERE |
| 1451 | Parent har fortsatt children | FOREIGN KEY + RESTRICT |
| 1452 | Child peker på en parent som ikke finnes | FOREIGN KEY |
| 3819 | Verdien bryter en CHECK-regel | CHECK |
