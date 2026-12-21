import { useState } from "react";
import "./App.css";

function StorrelseJustering() {
  const [onsketBredde, setOnsketBredde] = useState("");
  const [storrelseFasthet, setStorrelseFasthet] = useState("")
  const masker = Math.round(Number(onsketBredde) / 10 * Number(storrelseFasthet));

  return (
    <div className="kalkulator">
      <h2>Størrelsejustering:</h2>  
      <p className="beskrivelse">Regner ut hvor mange masker du skal legge opp til ønsket størrelse.</p> 
      <label htmlFor="onsketBredde"> Ønsket bredde (cm):</label>
      <input
        id="onsketBredde"
        type="number"
        placeholder="f.eks 75"
        value={onsketBredde}
        onChange={(e) => setOnsketBredde(e.target.value)}
      />

      <label htmlFor="storrelseJustering"> Strikkefasthet (masker per 10 cm): </label>
      <input
        id="storrelseJustering"
        type="number"
        placeholder="f.eks 27"
        value={storrelseFasthet}
        onChange={(e) => setStorrelseFasthet(e.target.value)}
      />

      <p className="resultat">
        {" "}
        {Number(onsketBredde) > 0 && Number(storrelseFasthet) > 0 ? (
          <> For å få den størrelsen skal du legge opp {masker} masker. </>
        ) : (
          "Fyll inn begge feltene"
        )}
      </p>
    </div>
  )
}
export default StorrelseJustering;