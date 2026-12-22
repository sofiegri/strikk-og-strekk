import { useState } from "react";
import Garnmengde from "./Garnmengde.jsx";
import Pinnestorrelse from "./Pinnestorrelse.jsx";
import StorrelseJustering from "./StorrelseJustering.jsx";
import TovingKalkulator from "./TovingKalkulator.jsx";
import AvviksKalkulator from "./AvviksKalkulator.jsx";
import KompatibilitetsSjekk from "./KompatibilitetsSjekk.jsx";

function Kalkulator() {
  const [valg, setValg] = useState("");
  return (
    <div className="side">
      <div className="panel">
        {/*overskrift*/}
        <h1>Strikkekalkulator</h1>
        <div className="oppsett">
          {/*bokser med kalkulatorer*/}
          {/*Garnmengde*/}
          <div className="rutenett">
            <button
              className={valg === "garnmengde" ? "kort valgt" : "kort"}
              onClick={() => setValg("garnmengde")}
            >
              <h2>Garnmengde</h2>
  
            </button>

            {/*Pinnestørrelse*/}
            <button
              className={valg === "pinnestørrelse" ? "kort valgt" : "kort"}
              onClick={() => setValg("pinnestørrelse")}
            >
              <h2>Pinnestørrelse </h2>
             {/* <p>Hvilken pinne trenger du for å få riktig strikkefasthet?</p> */}
            </button>

            {/* Størrelsejustering*/}
            <button
              className={valg === "størrelsejustering" ? "kort valgt" : "kort"}
              onClick={() => setValg("størrelsejustering")}
            >
              <h2> Størrelsejustering </h2>
              {/* <p> Regner ut hvor mange masker du skal legge opp. </p> */}
            </button>

            {/*Toving*/}
            <button
              className={valg === "tovingkalkulator" ? "kort valgt" : "kort"}
              onClick={() => setValg("tovingkalkulator")}
            >
              <h2>Tovingskalkulator </h2>
              {/* <p>Finn ut hvor mye plagget krymper når det toves. </p> */}
            </button>

            {/*Avvikskalkulator*/}
            <button
              className={valg === "avvikskalkulator" ? "kort valgt" : "kort"}
              onClick={() => setValg("avvikskalkulator")}
            >
              <h2> Avvikskalkulator</h2>
            </button>

             {/*Kompatibilitetssjekk*/}
            <button
              className={valg === "kompatibilitetssjekk" ? "kort valgt" : "kort"}
              onClick={() => setValg("kompatibilitetssjekk")}
            >
              <h2>  Kompatibilitetssjekk</h2>
            </button>


            {/*Info knapp */}
            
            
          </div>
          <div className="visning">
            {valg === "garnmengde" && <Garnmengde />}
            {valg === "pinnestørrelse" && <Pinnestorrelse />}
            {valg === "størrelsejustering" && <StorrelseJustering />}
            {valg === "tovingkalkulator" && <TovingKalkulator />}
            {valg === "avvikskalkulator" && <AvviksKalkulator/>}
            {valg === "kompatibilitetssjekk" && <KompatibilitetsSjekk/>}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Kalkulator;
