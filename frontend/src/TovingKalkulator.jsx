import { useState } from "react";
import "./App.css";
import Info from "./Info";

function TovingKalkulator () {
const [forToving, setForToving] = useState("");
const lengde = Number(forToving) * 0.85
const etter = lengde.toFixed(1)
      
  return (
    <div className="kalkulator">
      <div className="tittelrad">
        <h2> Tovingskalkulator </h2>
        <Info>
          <p>
            {" "}
            <strong> Hva menes med lengde før toving? </strong> Det er hvor mange cm er plagget før du skal tove det.{" "}
          </p>
        </Info>
      </div>
      
      <p className="beskrivelse"> Regner ut hvor mange cm plagget krymper etter toving.</p>
      <label htmlFor="forToving"> Lengde før toving (cm)</label>
      <input
        id="forToving"
        type="number"
        placeholder="f.eks 80"
        value={forToving}
        onChange={(e) => setForToving(e.target.value)}
      />
    
        <p className="resultat">
         {" "}
         {Number(forToving) > 0 ? (
        <> Lengden på plagget etter toving blir ca {etter} cm </>
        ) : (
          "Fyll inn feltet"
        )}
         </p>
    </div>
  );
}
export default TovingKalkulator;

