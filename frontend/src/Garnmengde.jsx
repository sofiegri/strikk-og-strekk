import { useState } from "react";
import "./App.css";
import Info from "./Info";

function Garnmengde() {
  const [nosteVekt, setNosteVekt] = useState("");
  const [oppskriftVekt, setOppskriftVekt] = useState("");
  const total = Math.ceil(Number(oppskriftVekt) / Number(nosteVekt));

  return (
    <div className="kalkulator">
      <div className="tittelrad">
        <h2>Garnmengde </h2>
        <Info>
          <p>
            {" "}
            <strong>Hva er nøstevekt?</strong> Det er hvor mange gram et nøste
            veier. Det finner du på båndet som er rundt nøstet.{" "}
          </p>
          <p>
            {" "}
            <strong>Hva er oppskriftvekt?</strong> Det er hvor mange gram
            oppskriften sier at du trenger til prosjektet du skal strikke.{" "}
          </p>
        </Info>
      </div>
      <p className="beskrivelse">
        Regner ut hvor mange nøster du trenger til oppskriften.
      </p>
      <label htmlFor="nostevekt"> Nøstevekt (gram):</label>
      <input
        id="nostevekt"
        type="number"
        placeholder="f.eks 50"
        value={nosteVekt}
        onChange={(e) => setNosteVekt(e.target.value)}
      />
      <label htmlFor="oppskriftvekt"> Oppskriftvekt (gram):</label>
      <input
        id="oppskriftvekt"
        type="number"
        placeholder="f.eks 350"
        value={oppskriftVekt}
        onChange={(e) => setOppskriftVekt(e.target.value)}
      />

      <p className="resultat">
        {" "}
        {Number(nosteVekt) > 0 && Number(oppskriftVekt) > 0 ? (
          <> Da trenger du {total} garnnøster til det prosjektet. </>
        ) : (
          "Fyll inn begge feltene"
        )}
      </p>
    </div>
  );
}
export default Garnmengde;
