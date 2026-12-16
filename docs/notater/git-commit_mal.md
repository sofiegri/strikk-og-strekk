# Git-jukselapp: slik committer jeg

*Står i terminalen i VS Code. Alle kommandoene kjøres fra `strikk-og-strekk`-mappen.*

## 0. Står jeg i riktig mappe?
Se på stien foran markøren. Den skal slutte på:
```
...\strikk-og-strekk>
```
Står du i `frontend`? Skriv `cd ..` for å gå én mappe opp.
(Vite kjører i én terminal – åpne en ny med **+** for Git.)

## 1. Virker det?
- Test i nettleseren at det du har laget fungerer.
- Ingen røde feil i F12 → Console.
- Ingen utkommentert kode som skal bort.

## 2. Se hva som er endret
```
git status
```
- **Rødt** = endret, men ikke lagt klar ennå.
- **Grønt** = lagt klar (staget).
- Sjekk at `node_modules` **ikke** står i listen.
- Sjekk at ingen filer har ekte passord eller tilkoblingsinfo.

## 3. Legg alt klart
```
git add .
```
Advarselen om **LF / CRLF** er ufarlig – bare fortsett.

## 4. Commit med en beskrivende melding
```
git commit -m "Hva jeg har gjort"
```
Gode meldinger sier *hva* som er gjort:
- `"Legger til Tovingskalkulator"`
- `"Fikser melding når feltet er tomt i Toving"`
- `"Oppdatert databaseskript med triggere"`

## 5. Send til GitHub
```
git push
```

## 6. Sjekk at det gikk
```
git log --oneline
```
Øverste linje skal være committen din, med `origin/main` ved siden av. Da ligger den på GitHub.
Kryss gjerne av i GitHub-oppgaven «Demo-nettside: fremvisning til familien».

---

## Når skal jeg committe?
Hver gang **noe virker** – f.eks. en ny kalkulator er ferdig og testet. Små commits = lett å gå tilbake hvis noe går galt.

## Hvis noe går galt
| Det skjer | Betyr | Gjør |
|---|---|---|
| `nothing to commit` | Ingenting er endret siden forrige commit | Har du lagret filene (Ctrl + S)? |
| `main+` nederst i VS Code | Filer er staget, men ikke committet | Kjør steg 4 |
| Committet noe feil, **ikke** pushet ennå | Kan fikses | Rett filen → `git add .` → `git commit --amend --no-edit` |
| Committet noe feil og **har** pushet | Ikke farlig | Rett filen og lag en ny commit |
| `fatal: not a git repository` | Feil mappe | Gå til `strikk-og-strekk` (steg 0) |