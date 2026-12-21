import { useState } from "react";
import "./App.css";

function Garnmengde() {
  const [nosteVekt, setNosteVekt] = useState("");
  const [oppskriftVekt, setOppskriftVekt] = useState("");
  const total = Math.ceil(Number(oppskriftVekt) / Number(nosteVekt));

  return (
    <div className="kalkulator">
      <h2> Garnmengde:</h2>
      <p className="beskrivelse">Regner ut hvor mange nøster du trenger til oppskriften.</p> 
      <label htmlFor="nostevekt"> Nøstevekt (gram)</label>
      <input
        id="nostevekt"
        type="number"
        placeholder="f.eks 50"
        value={nosteVekt}
        onChange={(e) => setNosteVekt(e.target.value)}
      />
      <label htmlFor="oppskriftvekt"> Oppskriftvekt (gram)</label>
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



 
