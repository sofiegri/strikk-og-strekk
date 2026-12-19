import "./App.css"
import FinnOppskrift from "./FinnOppskrift.jsx"
import Kalkulator from "./Kalkulator.jsx"
import { Routes } from "react-router"
import { Route } from "react-router"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Kalkulator/>} />
      <Route path="/oppskrifter" element={<FinnOppskrift/>} />
    </Routes>
  )
}
export default App;
