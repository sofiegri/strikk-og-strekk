import { useState } from "react";
import "./App.css";

function KompatibilitetsSjekk() {
  const [pinne, setPinne] = useState("");
  const [anbefalt, setAnbefalt] = useState("");
  const ut = Number(pinne) === Number(anbefalt) ? "Pinnen passer perfekt til garnet!" : 
             Number(pinne) > Number(anbefalt) ? "Pinnen er litt stor - sjekk strikkefastheten." : 
             "Pinnen er litt liten - du kan få strammere strikk."; 


  return (
    <div className="kalkulator">
      <h2> Kompatibilitetssjekk</h2>
      <p className="beskrivelse"> Sjekker om pinnestørrelsen din passer med garnets anbefalte pinnestørrelse.</p> 
      <label htmlFor="pinne"> Oppgi pinnestørrelse:</label>
      <input
        id="pinne"
        type="number"
        placeholder="f.eks 3.5"
        value={pinne}
        onChange={(e) => setPinne(e.target.value)}
      />
      <label htmlFor="anbefalt"> Oppgi garnets anbefalte pinnestørrelse:</label>
      <input
        id="anbefalt"
        type="number"
        placeholder="f.eks 2.0"
        value={anbefalt}
        onChange={(e) => setAnbefalt(e.target.value)}
      />

      <p className="resultat">
        {" "}
        {Number(pinne) > 0 && Number(anbefalt) > 0 ? (
          <> {ut} </>
        ) : (
          "Fyll inn begge feltene"
        )}
        </p>
    </div>
  );
}
export default KompatibilitetsSjekk;




