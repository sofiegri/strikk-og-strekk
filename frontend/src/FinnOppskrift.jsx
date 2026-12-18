import { oppskrifter, garnlager, garnforslag } from "./testdata.js";

function FinnOppskrift() {
  return (
    <div>
      <h2>Oppskrifter basert på garnet</h2>
      {oppskrifter.map((oppskrift) => (
        <div key={oppskrift.oppskriftId}>
          <h3>{oppskrift.tittel}</h3>
          <p>{oppskrift.beskrivelse}</p>
        </div>
      ))}

      <h2>Har du garnet i garnlageret ditt?</h2>
      {garnlager.map((garn) => (
        <div key={garn.garnId}>
          <h3>{garn.navn} - {garn.produsent} </h3>
          <p>{garn.mengde} g </p>
        </div>
      ))}

      <h2>Andre garnforslag til oppskriften</h2>
      {garnforslag.map((forslag) => (
        <div key={forslag.forslagId}>
            <h3>{forslag.navn} - {forslag.produsent}</h3>
            <p>Garnvekt: {forslag.vektgarn} g </p>
            <p> 
                Pinnestørrelse:{" "} 
                {forslag.pinnestrMin === forslag.pinnestrMax 
                ? forslag.pinnestrMin 
                : <>{forslag.pinnestrMin} - {forslag.pinnestrMax}</>} {" "} mm 
            </p>
            <p> 
                Strikkefasthet:{" "} 
                {forslag.strikkefastMin === forslag.strikkefastMax 
                ? forslag.strikkefastMin
                : <>{forslag.strikkefastMin} - {forslag.strikkefastMax}</>} {" "} masker per 10 cm 
            </p>
            <p>Løpelengde: {forslag.loplengde} meter</p>
            <p>Sammensetning: {forslag.sammensatt}</p>

        </div>
      ))}

    </div>
  );
}
export default FinnOppskrift;
