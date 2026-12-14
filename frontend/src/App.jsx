import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [nosteVekt, setNosteVekt] = useState('')
  const [oppskriftVekt, setOppskriftVekt] = useState('')
  const total = Math.ceil(Number (oppskriftVekt) / Number (nosteVekt)) 

  return (
    <>
     
        {/* <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div> */}
        <div>
          <h1>Strikkekalkulator</h1>
        </div>
        
        <label htmlFor= "nostevekt">Nøstevekt (gram)</label>
        <input
          id= "nostevekt"
          type="number"
          placeholder = "f.eks 50"
           value= {nosteVekt}
           onChange={(e) => setNosteVekt(e.target.value)}
           
        />
        <label htmlFor= "oppskriftvekt"> Oppskriftvekt (gram)</label>
        <input
          id="oppskriftvekt"
          type="number"
          placeholder= "f.eks 350"
           value= {oppskriftVekt}
           onChange={(e) => setOppskriftVekt(e.target.value)}
           
        />
        <p> {
           (Number (nosteVekt) > 0) && (Number(oppskriftVekt) > 0) ? <> Antall garnnøster: {total} </>  : "Fyll inn begge feltene"
        }
        </p>
        
   </>
  )
}  
export default App





