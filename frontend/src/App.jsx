import "./App.css"
import FinnOppskrift from "./FinnOppskrift.jsx"
import Forside from "./Forside.jsx"
import Kalkulator from "./Kalkulator.jsx"
import { Routes, Route } from "react-router"
import Header from "./Header.jsx"
 

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Forside/>} />
      <Route path="/kalkulator" element={<Kalkulator/>} />
      <Route path="/oppskrifter" element={<FinnOppskrift/>} />
    </Routes>
    </>
  )
}
export default App;
