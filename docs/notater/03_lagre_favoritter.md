# Lagre favoritter – fra modell til database

Økt 26.11.2026 · DAT2000-øving · Alle fire faser ferdig ✅ · Første N:M-relasjon

Kilder fra planleggingen: klassediagrammet (Strikker 1..* Favorittoppskrifter (DatoLagret, Notater) 1..1 Oppskrift) og brukerhistorien «lagre favorittoppskrifter».

## Fase 1: Konseptuell modell ✅

```
Strikker 1..1 ── lagrer ── 0..* Favoritt 0..* ── gjelder ── 1..1 Oppskrift
```

- **Oppskrift:** oppskriftId (PK), tittel, beskrivelse, vanskelighetsgrad, garnmengde, oppskriftFil
- **Favoritt:** datoLagret, notater. Identifiseres av Strikker + Oppskrift.

### Viktige poeng
- **Strikker–Oppskrift er N:M:** Én strikker kan ha mange favorittoppskrifter, og én oppskrift kan være favoritt for mange strikkere.
- **Hvorfor Favoritt finnes:** Karis notat «strikk en størrelse større» på Lue med fletter hører ikke til Kari (hvilken oppskrift?) og ikke til oppskriften (da ville Ola sett det). Det hører til koblingen mellom dem. Det samme gjelder datoLagret. Favoritt er en **assosiativ entitet / koblingsentitet**: en kobling med egne attributter.
- **Mønsteret for N:M:** Koblingsentiteten i midten er alltid «mange»-siden mot begge naboene. N:M blir to 1:N.

## Fase 2: Logisk modell ✅

```
Oppskrift(oppskriftId (PK), tittel, beskrivelse, vanskelighetsgrad, garnmengde, oppskriftFil)
Favoritt(brukerId (PK,FK), oppskriftId (PK,FK), datoLagret, notater)
```

### Sammensatt primærnøkkel (alternativ A) eller surrogat + UNIQUE (alternativ B)?
**Valgt: A.** Begrunnelse:
> Kolonnene jeg bruker som FK er allerede korte INT-er som må være med uansett, så det er unødvendig å lage en surrogatnøkkel. Kombinasjonen er unik uansett, fordi en strikker ikke kan lagre den samme oppskriften to ganger.

Forskjell fra ProdusentGarn: Der var kandidatnøkkelen lange tekster (produsent, garnNavn), så surrogat var bedre.

### brukerId i tre tabeller: kardinaliteten bestemmer rollen

| Tabell | brukerId er | Fordi |
|---|---|---|
| Brukerprofil | hele PK + FK | 1:0..1 (delt nøkkel) |
| Garn | bare FK | 1:N (garnId er PK) |
| Favoritt | del av PK + FK | N:M (sammensatt nøkkel) |

### Normalisering – 2NF med eget eksempel
> Favoritt er på 2NF. datoLagret og notater er avhengige av hele nøkkelen (brukerId, oppskriftId), fordi de bare gir mening for én bestemt strikker sin lagring av én bestemt oppskrift. Hvis tittel lå i Favoritt, ville den bare vært avhengig av oppskriftId. Det er en delvis avhengighet som bryter 2NF. Tittelen ville blitt gjentatt for alle som har lagret oppskriften. Derfor ligger tittel bare i Oppskrift, og hentes med en JOIN.

**Oppskrift:** 1NF (med kjent begrensning: garnmengde gjelder én størrelse, se huskelisten), 2NF (PK har én kolonne), 3NF (alt avhenger bare av oppskriftId).

## Fase 3: Fysisk design ✅

```sql
-- Parent først: Oppskrift før Favoritt (Strikker finnes allerede)
CREATE TABLE Oppskrift (
    oppskriftId       INT AUTO_INCREMENT PRIMARY KEY,
    tittel            VARCHAR(250) NOT NULL,
    beskrivelse       TEXT NOT NULL,
    vanskelighetsgrad VARCHAR(10) NOT NULL,
    garnmengde        INT,
    oppskriftFil      VARCHAR(255),
    CHECK (vanskelighetsgrad IN ('Lett', 'Middels', 'Vanskelig'))
);

CREATE TABLE Favoritt (
    brukerId    INT,
    oppskriftId INT,
    datoLagret  DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    notater     TEXT,
    PRIMARY KEY (brukerId, oppskriftId),
    FOREIGN KEY (brukerId)    REFERENCES Strikker(brukerId)     ON DELETE CASCADE,
    FOREIGN KEY (oppskriftId) REFERENCES Oppskrift(oppskriftId) ON DELETE CASCADE
);
```

### Valg og begrunnelser
- **CHECK (… IN (…))** gir et fast verdisett for vanskelighetsgrad. Én kolonne, ikke tre (en oppskrift har bare én vanskelighetsgrad). NB: MySQL skiller ikke mellom store og små bokstaver som standard, så «lett» godtas, men «Enkel» avvises. NULL slipper gjennom CHECK, derfor NOT NULL.
- **PRIMARY KEY (brukerId, oppskriftId):** sammensatt PK skrives som egen linje.
- **FOREIGN KEY lager ikke kolonnen**, den lager bare regelen. Kolonnelinjene må stå først.
- **DATETIME DEFAULT CURRENT_TIMESTAMP:** systemet fyller inn tidspunktet. `DATE` + `CURRENT_TIMESTAMP` gir Error 1067. Bare dato: `DATE DEFAULT (CURRENT_DATE)`.
- **oppskriftFil VARCHAR:** lenke/filsti til PDF, samme prinsipp som profilbilde. beskrivelse = kort innledning. Lagt til med `ALTER TABLE Oppskrift ADD COLUMN oppskriftFil VARCHAR(255);`

**CASCADE mot begge sider:**
> Favoritt bruker CASCADE mot både Strikker og Oppskrift, fordi en favoritt bare er en kobling mellom dem. Uten en av sidene gir den ingen mening. Garn bruker RESTRICT mot ProdusentGarn, fordi garnet finnes fysisk hos strikkeren uansett.

Avveining: Notatene forsvinner også. Hvis de var viktige, kunne man skjult oppskriften i stedet for å slette den.

### Indekser
`SHOW INDEX FROM Favoritt;` viste:

| Key_name | Kolonner | Hvorfor |
|---|---|---|
| PRIMARY | brukerId (1), oppskriftId (2) | sammensatt PK |
| oppskriftId | oppskriftId | laget automatisk fordi den er FK og ikke står først i noen annen indeks |

- En sammensatt indeks er sortert på første kolonne først (telefonkatalog: etternavn, så fornavn). `WHERE brukerId = 3` er raskt, `WHERE oppskriftId = 1` kan ikke bruke PK-indeksen.
- Rekkefølgen i en sammensatt nøkkel betyr noe. Sett kolonnen du oftest søker på, først.
- MySQL lager alltid en indeks for fremmednøkler.

> Den sammensatte primærnøkkelen gir en indeks som starter med brukerId, og den dekker «vis mine favoritter». MySQL lager i tillegg en indeks på oppskriftId automatisk fordi den er fremmednøkkel. Den dekker «hvor mange har lagret denne oppskriften». Ingen ekstra indeks trengs.

## Fase 4: Implementering ✅

| Test | Forventet | Resultat |
|---|---|---|
| INSERT to oppskrifter | Lagres | ✅ Aussie lue (1), Flettevotter (2) |
| INSERT vanskelighetsgrad 'Enkel' | Feil | ✅ Error 3819 Check constraint 'oppskrift_chk_1' is violated |
| INSERT to favoritter for Guro (uten datoLagret) | Dato fylles inn | ✅ DEFAULT CURRENT_TIMESTAMP |
| Samme favoritt to ganger | Feil | ✅ Error 1062 Duplicate entry '3-1' for key 'favoritt.PRIMARY' |
| DELETE Flettevotter | Favoritten slettes (CASCADE) | ✅ Bare Aussie lue-favoritten ble igjen |

### JOIN for N:M: «Gurus favoritter»

```sql
SELECT navn, tittel, vanskelighetsgrad, notater, datoLagret
FROM Favoritt
JOIN Strikker  ON Favoritt.brukerId = Strikker.brukerId
JOIN Oppskrift ON Favoritt.oppskriftId = Oppskrift.oppskriftId
WHERE Favoritt.brukerId = 3;
```

**Mønsteret for N:M:** Koblingstabellen står i FROM, og du JOINer ut til begge sider: Strikker ← Favoritt → Oppskrift.

### Feilkoder jeg kjenner

| Kode | Betyr | Regel |
|---|---|---|
| 1046 | Ingen database valgt | Mangler USE |
| 1062 | Verdien finnes allerede | UNIQUE / PRIMARY KEY |
| 1067 | Ugyldig standardverdi | Feil datatype til DEFAULT |
| 1452 | Child peker på en parent som ikke finnes | FOREIGN KEY |
| 1451 | Parent har fortsatt children | FOREIGN KEY + RESTRICT |
| 3819 | Verdien bryter en CHECK-regel | CHECK |

### Nye SQL-kommandoer

| Kommando | Gjør |
|---|---|
| `ALTER TABLE … DROP COLUMN …` | Fjerner en kolonne, dataene ellers beholdes (brukt på tykkelse) |
| `ALTER TABLE … ADD COLUMN …` | Legger til en kolonne |
| `INSERT … VALUES (…), (…);` | Flere rader i én INSERT |
| `NULL` uten anførselstegn | Ingen verdi (`'NULL'` er teksten NULL) |
| `SHOW INDEX FROM tabell;` | Viser hvilke indekser tabellen har |

## Også gjort
**Tykkelse fjernet fra ProdusentGarn**, fordi den kan avledes fra pinnestørrelse. Samme prinsipp som antall nøster: Det som kan regnes ut, lagres ikke. Skript og modell oppdatert.
