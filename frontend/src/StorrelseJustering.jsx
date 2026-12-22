import { useState } from "react";
import "./App.css";
import Info from "./Info";

function StorrelseJustering() {
  const [onsketBredde, setOnsketBredde] = useState("");
  const [storrelseFasthet, setStorrelseFasthet] = useState("")
  const masker = Math.round(Number(onsketBredde) / 10 * Number(storrelseFasthet));

  return (
    <div className="kalkulator">
       <div className="tittelrad">
        <h2> Størrelsejustering </h2>
        <Info>
          <p>
            {" "}
            <strong> Hva menes med ønsket bredde? </strong> Det er hvor bredt du øsnker at plagget skal være. 
            For eksempel at et teppe skal være 200 cm bredt. {" "}
          </p>
          <p>
            {" "}
            <strong> Hva er strikkefasthet? </strong> Det er hvor mange masker i
            bredden og omganger i høyden du får på 10 × 10 cm. 
            Strikkefastheten brukes til å justere hvor mange masker du skal legge opp for å få riktig størrelse{" "}
          </p>
        </Info>
      </div>
      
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