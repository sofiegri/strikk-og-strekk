import { useState } from "react";
import './App.css'
import Garnmengde from './Garnmengde.jsx'
import Pinnestorrelse from './Pinnestorrelse.jsx'

function App() {
const [valg, setValg] = useState("");
  return (
    <>
        <div>
          <h1>Strikkekalkulator</h1>    
        </div>

        <button onClick={() => setValg("garnmengde")}> Garnmengde </button>
        <button onClick={() => setValg("pinnestørrelse")}> Pinnestørrelse </button>
        {valg === "garnmengde" && <Garnmengde/>}
         {valg === "pinnestørrelse" && <Pinnestorrelse/>}
     </>
  )
}  
export default App
