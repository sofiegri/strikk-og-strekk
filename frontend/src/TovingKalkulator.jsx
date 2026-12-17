import { useState } from "react";
import "./App.css";

function TovingKalkulator () {
const [forToving, setForToving] = useState("");
const lengde = Number(forToving) * 0.85
const etter = lengde.toFixed(1)
      
  return (
    <div className="kalkulator">
      <h2>Tovingskalkulator</h2>  
      <label htmlFor="forToving"> Lengde før toving (cm)</label>
      <input
        id="forToving"
        type="number"
        placeholder="f.eks 80"
        value={forToving}
        onChange={(e) => setForToving(e.target.value)}
      />
    
        <p>
         {" "}
         {Number(forToving) > 0 ? (
        <> Lengden på plagget etter toving: {etter} cm </>
        ) : (
          "Fyll inn feltet"
        )}
         </p>
    </div>
  );
}
export default TovingKalkulator;

