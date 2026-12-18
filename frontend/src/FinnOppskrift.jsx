import { oppskrifter, garnlager } from "./testdata.js";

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
    </div>
  );
}
export default FinnOppskrift;
