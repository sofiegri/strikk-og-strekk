import { useState } from "react";
import "./App.css";
import Info from "./Info";

function Pinnestorrelse() {
  const [fasthet, setFasthet] = useState("");
  const forslag =  Number(fasthet) >= 26 ? "Prøv pinne 2.5-3.0 mm" :
                   Number(fasthet) >= 22 ? "Prøv pinne 3.5-4.0 mm" : 
                   Number(fasthet) >= 18 ? "Prøv pinne 4.5-5.0 mm":
                   "Prøv pinne 5.5 mm eller større";
   
  return (
    <div className="kalkulator">
      <div className="tittelrad">
        <h2> Pinnestørrelse </h2>
        <Info>
          <p>
            {" "}
            <strong> Hva er strikkefasthet? </strong> Det er hvor mange masker i
            bredden og omganger i høyden du får på 10 × 10 cm.{" "}
          </p>
          
        </Info>
      </div>
      <p className="beskrivelse"> Regner ut anbefalt pinnestørrelse til strikkefastheten.</p> 
      <label htmlFor="fasthet"> Strikkefasthet (masker per 10 cm) </label>
      <input
        id="fasthet"
        type="number"
        placeholder="f.eks 22"
        value={fasthet}
        onChange={(e) => setFasthet(e.target.value)}
      />
      
      <p className="resultat"> {Number(fasthet) > 0 ? forslag : "Fyll inn feltet"} </p>
      
    </div>
  );
}
export default Pinnestorrelse;
