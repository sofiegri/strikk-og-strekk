import { useState } from "react";
import "./App.css";
import Info from "./Info";

function AvviksKalkulator() {
  const [onsketFasthet, setOnsketFasthet] = useState("");
  const [faktiskFasthet, setFaktiskFasthet] = useState("");
  const prosentAvvik = (Number(faktiskFasthet - Number(onsketFasthet)) / Number(onsketFasthet)) * 100;
  const avvikAvrundet = Math.abs(prosentAvvik).toFixed(1);
  const avvik = Number(prosentAvvik) > 0 ? "det gjøre at plagget blir mindre enn planlagt" : 
                Number(prosentAvvik) < 0 ? "det gjøre at plagget blir større enn planlagt" :
                "det ikke bli noe avvik så det er en perfekt strikkefasthet!";

  return (
    <div className="kalkulator">
      <div className="tittelrad">
        <h2> Avvikskalkulator </h2>
        <Info>
          <p>
            {" "}
            <strong> Hva er strikkefasthet? </strong> Det er hvor mange masker i
            bredden og omganger i høyden du får på 10 × 10 cm.{" "}
          </p>
        </Info>
      </div>
      <p className="beskrivelse">
        {" "}
        Regner ut hvor mye strikkefastheten din avviker fra oppskriften.
      </p>
      <label htmlFor="onsketFasthet">
        {" "}
        Ønsket strikkefasthet (masker per 10 cm):
      </label>
      <input
        id="onsketFasthet"
        type="number"
        placeholder="f.eks 22"
        value={onsketFasthet}
        onChange={(e) => setOnsketFasthet(e.target.value)}
      />
      <label htmlFor="faktiskFasthet"> Din faktiske strikkefasthet:</label>
      <input
        id="faktiskFasthet"
        type="number"
        placeholder="f.eks 25"
        value={faktiskFasthet}
        onChange={(e) => setFaktiskFasthet(e.target.value)}
      />

      <p className="resultat">
        {" "}
        {Number(onsketFasthet) > 0 && Number(faktiskFasthet) > 0 ? (
          <>
            {" "}
            Med din strikkefasthet så vil {avvik}
            {prosentAvvik !== 0 ? (
              <>, med et avvik på {avvikAvrundet} % </>
            ) : (
              " "
            )}{" "}
          </>
        ) : (
          "Fyll inn begge feltene"
        )}
      </p>
    </div>
  );
}
export default AvviksKalkulator;
