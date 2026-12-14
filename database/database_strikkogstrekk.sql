CREATE DATABASE strikkenettside; -- lager databasen
-- bruker databasen, husk -> kjøre denne først hver gang du skal legge til noe nytt!!
USE strikkenettside; 
-- -----------------------------------------------------------------------------------------
-- MALER 
-- -----------------------------------------------------------------------------------------
-- ********************
-- NESTE USECASE
-- ********************
-- ====================
-- TEST:
-- ====================

-- JOIN spørring 
SELECT kolonner
FROM TabellA
JOIN TabellB ON TabellA.fremmednøkkel = TabellB.primærnøkkel;
        
-- UPDATE oppsett 
UPDATE tabell SET kolonne = nyVerdi WHERE betingelse;


-- *******************************************************************************************
-- USECASE: Registrere bruker
-- *******************************************************************************************
     -- lager Strikker kontoen 
		CREATE TABLE IF NOT EXISTS Strikker (
		brukerId INT AUTO_INCREMENT PRIMARY KEY, 
		navn VARCHAR(250) NOT NULL,
		epost VARCHAR(255) UNIQUE NOT NULL, 
		passord_hash CHAR(60) NOT NULL
		);
		-- lager Brukerprofil tabellen 
		CREATE TABLE  IF NOT EXISTS Brukerprofil (
		brukerId INT PRIMARY KEY,
		brukernavn VARCHAR(50) UNIQUE NOT NULL,
		beskrivelse TEXT, 
		profilbilde VARCHAR(250),
		FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE CASCADE 
		); 
		-- oppretter konto 
		INSERT INTO Strikker (navn, epost, passord_hash)
		VALUES ('Sofie','grimsrud@test.no','hash1029384756fhENtisjjtirn22TTSStjehg');
		SELECT * FROM Strikker; -- viser tabellen 

		-- legger til i info i brukerprofil 
		INSERT INTO Brukerprofil (brukerId,brukernavn, beskrivelse, profilbilde)
		VALUES (1,'Sofie', 'Jeg elskser å strikke å inspirere andre.', 'profilbilde123');
		SELECT * FROM Brukerprofil; -- viser tabellen 

		-- test: prøver å legge til en bruker som ikke finnes i brukerprofil 
		INSERT INTO Brukerprofil (brukerId,brukernavn, beskrivelse, profilbilde)
		VALUES (99, 'Guro5', 'hallo i luken','bildeseriefemten'); 

		-- sletter brukeren fra tabellen 
		DELETE FROM Strikker WHERE brukerId = 1;

-- *******************************************************************************************
-- USECASE: Registrere garn 
-- *******************************************************************************************
     -- drop table -> fordi jeg kjørte tabellen før den var ferdig. 
     -- Garn må droppes først også ProdusentGarn etterpå. 
		DROP TABLE Garn; 
		DROP TABLE ProdusentGarn; 

     -- lager produsentgarn tabellen 
		CREATE TABLE ProdusentGarn (
		produsentGarnId INT AUTO_INCREMENT PRIMARY KEY,
		garnNavn VARCHAR(250) NOT NULL,
		produsent VARCHAR(150) NOT NULL,
		strikkefasthetMin INT NOT NULL,
        strikkefasthetMax INT NOT NULL,
        pinnestrMin DECIMAL(3,1) NOT NULL,
		pinnestrMax DECIMAL(3,1) NOT NULL , 
		meterPerNoste INT NOT NULL ,
		nosteVekt INT NOT NULL , 
        UNIQUE(garnNavn,produsent),
        CHECK (strikkefasthetMin <= strikkefasthetMax), 
        CHECK (pinnestrMin <= pinnestrMax)
		);
        
     -- lager Garn tabellen 
		CREATE TABLE Garn (
		garnId INT AUTO_INCREMENT PRIMARY KEY,
		brukerId INT NOT NULL, 
		produsentGarnId INT NOT NULL, 
		farge VARCHAR(255) NOT NULL,
		partiNr VARCHAR(50), 
		mengdeGram INT NOT NULL,
		FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE CASCADE,
		FOREIGN KEY (produsentGarnId) REFERENCES  ProdusentGarn(produsentGarnId)  
		); 

     -- oppretter ny bruker 
        INSERT INTO Strikker (navn, epost, passord_hash)
		VALUES ('Guro','finnius@test.no','hash6574839392tjehg');
		SELECT * FROM Strikker; -- viser tabellen 
	 
     -- oppretter to produsentgarn 
        INSERT INTO ProdusentGarn (garnNavn, produsent, strikkefasthetMin,strikkefasthetMax, pinnestrMin,pinnestrMax,
                                   meterPerNoste, nosteVekt)
		VALUES ('PETUNIA', 'Rauma garn',20 ,22 ,3 ,4 , 110, 50);  
         
        INSERT INTO ProdusentGarn (garnNavn, produsent, strikkefasthetMin,strikkefasthetMax, pinnestrMin,pinnestrMax,
                                   meterPerNoste, nosteVekt)
	    VALUE ('SISU', 'Sandnes garn', 27, 27, 2.5, 3, 175, 50);
        SELECT * FROM ProdusentGarn; 
        
	 -- legger til garn i garnlageret til Guro (brukerId 3)
        INSERT INTO Garn (brukerId, produsentGarnId, farge, partiNr, mengdeGram)
        VALUES (3, 1, 'Grønn',0405 ,200);
        -- oppdaterer partinr så det blir riktig. 
        UPDATE Garn SET partiNr = '0405' WHERE garnId = 1;
        
		INSERT INTO Garn (brukerId, produsentGarnId, farge, partiNr, mengdeGram)
        VALUES (3, 2, 'Hvit', 2026, 400);
        SELECT * FROM Garn; 
	
     -- sletter det ekstra garnet jeg la til
        DELETE FROM Garn WHERE garnId = 3;
 -- ==========================================================================================
 -- TEST: prøver og slette SISU fra produsentgarn 
 -- ==========================================================================================
        DELETE FROM ProdusentGarn WHERE produsentGarnId = 2;
        
     -- kobler Garn tabellen, ProdusentGarn og Strikker tabellen sammen.
     -- viser en felles tabell med navn på strikker, garnnavn, produsent, farge og mengde 
     -- SE MAL - for hvordan en join skal skrives. 
		SELECT navn, garnNavn, produsent, farge, mengdeGram
		FROM Garn 
		JOIN ProdusentGarn ON Garn.produsentGarnId = ProdusentGarn.produsentGarnId
        JOIN Strikker ON Garn.brukerId = Strikker.brukerId
        WHERE Garn.brukerId = 3; 
	 
     -- fjerner kolonnen tykkelse fra tabellen ProdusentGarn 
     -- for å unngå fritekstproblemer og fortsatt oppretholde behovet til nybegynnere.
        ALTER TABLE ProdusentGarn DROP COLUMN tykkelse;
        
-- *******************************************************************************************
-- USE CASE: Lagre favorittoppskrifter 
-- *******************************************************************************************
-- husk og bruke Strikker tabellen her

	-- lager tabellen oppskrift 
		CREATE TABLE Oppskrift (
		oppskriftId INT AUTO_INCREMENT PRIMARY KEY,
		tittel VARCHAR(250) NOT NULL,
		beskrivelse TEXT NOT NULL,
		oppskriftFil VARCHAR(255),
		vanskelighetsgrad VARCHAR(10) NOT NULL, 
		garnmengde INT,
		CHECK (vanskelighetsgrad IN ('Lett', 'Middels','Vanskelig'))      
		);

	-- lager tabellen favoritt 
		CREATE TABLE Favoritt (
		brukerId INT,
		oppskriftId INT,
		datoLagret DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
		notater TEXT,
		PRIMARY KEY (brukerId, oppskriftId),
		FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE CASCADE,
		FOREIGN KEY (oppskriftId) REFERENCES Oppskrift(oppskriftId) ON DELETE CASCADE
		);

	-- legger til oppskriftFil i oppskrift for å kunne legge til pdf av oppskriften. 
		ALTER TABLE Oppskrift ADD COLUMN oppskriftFil VARCHAR(255);

	-- legge inn oppskrifter 
		-- Lue 
		INSERT INTO Oppskrift ( tittel, beskrivelse, oppskriftFil, vanskelighetsgrad, garnmengde)
		VALUES ('Aussie lue', 'Enkel lue med dobbel vrangbord', 'Aussielue.pdf','Lett', 200);
		-- Votter 
		INSERT INTO Oppskrift (tittel, beskrivelse, oppskriftFil, vanskelighetsgrad, garnmengde)
		VALUES ('Flettevotter', 'votter med perlestrikk og flette', 'Flettevotter.pdf', 'Middels', 100);

		SELECT * FROM Oppskrift; 
-- ==========================================================================================
-- TEST: prøve å legge inn oppskrift med vanselighetsgrad Enkel istedenfor Lett 
-- ==========================================================================================
		INSERT INTO Oppskrift (tittel, beskrivelse, oppskriftFil, vanskelighetsgrad, garnmengde)
		VALUES ('Gulla skjerf', 'Enkelt skjerf med glattstrikk', 'Gullaskjerf.pdf', 'Enkel', 500);

	 -- Legge inn oppskrifter i favoritter til Guro
	 -- også kjørt en duplikastsjekk: prøvde å legge til denne en gang til, 
	 -- men da kom feilkode 1062= verdien finnes allerede pga PK 
		-- lue 
		INSERT INTO Favoritt (brukerId, oppskriftId, notater)
		VALUES (3, 1, 'Husk å telle økningene.'); 

		-- votter - har slettet denne fra tabellen - se linje 193 
		INSERT INTO Favoritt (brukerId, oppskriftId, notater)
		VALUES (3, 2, NULL);

	-- Tabellen som viser oversikten over begge oppskriftene og dato/tid det ble lagret 
		SELECT * FROM Favoritt;  

	-- Samler info fra flere tabeller for å vise en samlet 
	-- oversikt over favorittoppskriftene til Guro. 
		SELECT navn, tittel, vanskelighetsgrad, notater, datoLagret
		FROM Favoritt 
		JOIN Strikker ON Favoritt.brukerId = Strikker.brukerId
		JOIN Oppskrift ON Favoritt.oppskriftId = Oppskrift.oppskriftId
		WHERE Favoritt.brukerId = 3; 

	-- Viser indexene til tabellen Favoritt
		SHOW INDEX FROM Favoritt; 

	-- TEST: sletter flettevotter fra oppskrift 
		DELETE FROM Oppskrift WHERE oppskriftId = 2;
-- *******************************************************************************************
-- USE CASE: Kjøpe garn 
-- *******************************************************************************************
	-- legger til beskrivelse i produksentgarn 
	   ALTER TABLE ProdusentGarn ADD COLUMN beskrivelse VARCHAR(500); 
       SELECT * FROM ProdusentGarn;
       
	-- flytter beskrivelse til etter produsent
	   ALTER TABLE ProdusentGarn MODIFY COLUMN beskrivelse VARCHAR (500) AFTER produsent; 
       SELECT * FROM ProdusentGarn;

	-- lager Bestilling tabellen 
		CREATE TABLE Bestilling (
		bestillingId INT AUTO_INCREMENT PRIMARY KEY,
		brukerId INT NOT NULL,
		dato DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
		bestillingStatus VARCHAR (20) NOT NULL DEFAULT 'handlekurv', 
		CHECK (bestillingStatus IN ('handlekurv', 'betalt','sendt', 'kansellert')), 
		FOREIGN KEY (brukerId) REFERENCES Strikker(brukerId) ON DELETE RESTRICT
		);     

	-- lager Garnprodukt
		CREATE TABLE Garnprodukt (
		garnProduktId INT AUTO_INCREMENT PRIMARY KEY,
		produsentGarnId INT NOT NULL,
		pris DECIMAL (6,2) NOT NULL,
		bilde VARCHAR(255), 
		farge VARCHAR(50) NOT NULL,
		lagerAntall INT NOT NULL DEFAULT 0,
		UNIQUE (produsentGarnId, farge),
		FOREIGN KEY (produsentGarnId) REFERENCES ProdusentGarn(produsentGarnId) ON DELETE RESTRICT,
		CHECK (lagerAntall >= 0)
		);

	 -- lager ordrelinje tabellen 
		CREATE TABLE Ordrelinje (
		bestillingId INT NOT NULL,
		garnProduktId INT NOT NULL, 
		antall INT NOT NULL,
		pris DECIMAL (6,2) NOT NULL,
		CHECK (antall >= 1),
		PRIMARY KEY (bestillingId, garnProduktId),
		FOREIGN KEY (bestillingId) REFERENCES Bestilling(bestillingId) ON DELETE CASCADE,
		FOREIGN KEY (garnProduktId) REFERENCES Garnprodukt(garnProduktId) ON DELETE RESTRICT 
		); 

	 -- legger til to garn i garnprodukter 
		INSERT INTO Garnprodukt (produsentGarnId, pris, bilde, farge, lagerAntall)
		VALUES (1, 69.50, 'petunia_gronn.jpg', 'grønn', 10),
			   (2, 59.00, 'SISU_hvit.jpg', 'hvit', 3);
		SELECT * FROM Garnprodukt; 

	 -- lager en bestilling for Guro (brukerId3)
		INSERT INTO Bestilling (brukerId)
		VALUES (3);
		SELECT * FROM Bestilling; 

	 -- legge noe i handlekurven 
		INSERT INTO Ordrelinje (bestillingId,garnProduktId, antall, pris)
		VALUES (1,2, 2, 59.00);
		SELECT * FROM Ordrelinje; 

	 -- Transaksjon - Guro betaler for garn og lagerantallet minsker
		START TRANSACTION; 
		UPDATE Bestilling SET bestillingStatus = 'betalt' WHERE bestillingId = 1; 
		UPDATE Garnprodukt SET lagerAntall = lagerAntall - 2 WHERE garnProduktId = 2;
		COMMIT;
		-- ROLLBACK; brukes istedet for commit hvis noe går galt 
        -- SAVEPOINT: brukes når det steget skal lagres 
		SELECT * FROM Bestilling; 
		SELECT * FROM Garnprodukt; 
-- ==========================================================================================
-- TEST - Guro prøver å kjøpe to nøster som ikke finnes i lageret 
-- ==========================================================================================
	 -- lager en ny bestilling for Guro 
		INSERT INTO Bestilling (brukerId)
		VALUES (3);

	 -- legge noe i handlekurven 
		INSERT INTO Ordrelinje (bestillingId,garnProduktId, antall, pris)
		VALUES (2,2, 2, 59.00);
		SELECT * FROM Ordrelinje; 

	 -- Transksjonen - Guro prøver å kjøpe to nøster som ikke finnes i lageret 
		START TRANSACTION; 
		UPDATE Bestilling SET bestillingStatus = 'betalt' WHERE bestillingId = 2; 
		UPDATE Garnprodukt SET lagerAntall = lagerAntall - 2 WHERE garnProduktId = 2;
		ROLLBACK; 
		SELECT * FROM Bestilling; 
		SELECT * FROM Garnprodukt; 

-- ///////////////////////////////////////////////////////////////////////////////////////////
-- TRIGGER: når en ordrelinje legges i handlekurven, henter databasen prisen fra Garnprodukt automatisk.
-- ///////////////////////////////////////////////////////////////////////////////////////////
DELIMITER //
CREATE TRIGGER settPrisOrdrelinje             -- hva triggeren gjør
BEFORE INSERT ON Ordrelinje  
FOR EACH ROW
BEGIN
    SET NEW.pris = (SELECT pris FROM Garnprodukt WHERE garnProduktId = NEW.garnProduktId);       -- henter prisen fra Garnprodukt
END //
DELIMITER ;
-- ==========================================================================================
-- TEST: legger til garn med feil pris, vil triggeren overskrive prisen ?
-- ==========================================================================================
INSERT INTO Ordrelinje (bestillingId,garnProduktId, antall, pris)
VALUES (2, 1,1, 5.90); 

SELECT * FROM Ordrelinje;  

-- ///////////////////////////////////////////////////////////////////////////////////////////
-- TRIGGER: hvis Guro endret antallet på noe som allerede ligger i kurven. 
-- ///////////////////////////////////////////////////////////////////////////////////////////

DELIMITER //
CREATE TRIGGER oppdaterPrisOrdrelinje             -- hva triggeren gjør
BEFORE UPDATE ON Ordrelinje  
FOR EACH ROW
BEGIN
    SET NEW.pris = (SELECT pris FROM Garnprodukt WHERE garnProduktId = NEW.garnProduktId);       -- henter prisen fra Garnprodukt
END //
DELIMITER ;

-- ==========================================================================================
-- TEST: rauma setter opp prisen og Guro endrer antallet 
-- ==========================================================================================
-- Rauma endrer prisen fra 69.90 til 79.00
UPDATE Garnprodukt SET pris = 79.00 WHERE garnProduktId = 1;  

-- Guro endrer antallet i handlekurven 
UPDATE Ordrelinje SET antall = 3 WHERE garnProduktId = 1 AND bestillingId = 2;

SELECT * FROM Ordrelinje;  


-- *******************************************************************************************
-- Loggføre produkter som er fjernet fra handlekurv.  
-- *******************************************************************************************

-- lager loggtabellen 
CREATE TABLE FjernetFraKurv (
fjernetId INT AUTO_INCREMENT PRIMARY KEY, 
garnProduktId INT NOT NULL,
bestillingId INT NOT NULL,
fjernetAntall INT NOT NULL, 
datoFjernet  DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- ///////////////////////////////////////////////////////////////////////////////////////////
-- TRIGGER: fjerner produkter fra kurven og loggfører 
-- ///////////////////////////////////////////////////////////////////////////////////////////
DELIMITER //
CREATE TRIGGER fjernerProduktFraKurv
AFTER DELETE ON Ordrelinje
FOR EACH ROW
BEGIN
    INSERT INTO FjernetFraKurv(garnProduktId, bestillingId, fjernetAntall)
    VALUES (OLD.garnProduktId, OLD.bestillingId, OLD.antall);
END //
DELIMITER ;

-- ==========================================================================================
-- TEST: Fjerner petunia fra handlekurven 
-- ==========================================================================================
-- fjerner garnet fra handlekurven 
DELETE FROM Ordrelinje WHERE garnProduktId = 1 AND bestillingId = 2; 

-- viser tabellen uten garnProduktId 1 = Petunia 
SELECT * FROM Ordrelinje; 

-- viser tabellen med bestillingen som er fjernet 
SELECT * FROM FjernetFraKurv ;






























