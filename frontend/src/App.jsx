import { useState } from "react";
import './App.css'
import Garnmengde from './Garnmengde.jsx'
import Pinnestorrelse from './Pinnestorrelse.jsx'
import StorrelseJustering from './StorrelseJustering.jsx'
import TovingKalkulator from './TovingKalkulator.jsx'

function App() {
const [valg, setValg] = useState("");
  return (
    <>
        <div>
          <h1>Strikkekalkulator</h1>    
        </div>

        <button onClick={() => setValg("garnmengde")}> Garnmengde </button>
        <button onClick={() => setValg("pinnestørrelse")}> Pinnestørrelse </button>
        <button onClick={() => setValg("størrelsejustering")}> Størrelsejustering </button>
        <button onClick={() => setValg("tovingkalkulator")}> Tovingskalkulator </button>
        {valg === "garnmengde" && <Garnmengde/>}
        {valg === "pinnestørrelse" && <Pinnestorrelse/>}
        {valg === "størrelsejustering" && <StorrelseJustering/>}
        {valg === "tovingkalkulator" && <TovingKalkulator/>}

     </>
  )
}  
export default App
