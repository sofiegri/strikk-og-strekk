import { oppskrifter, garnlager, garnforslag } from "./testdata.js";

function FinnOppskrift() {
  return (
    <div className="side">
      <div className="panel">
        <h1> Finn oppskrift basert på garn </h1>

        {/*SEKSJON: oppskrift basert på garn*/}
        <section className="seksjonsboks">
          <h2>Oppskrifter basert på garnet</h2>
          {oppskrifter.map((oppskrift) => (
            <div className="liggendeKort" key={oppskrift.oppskriftId}>
              <div className="plassholderBilde"> Bilde</div>
              <div>
                <h3>{oppskrift.tittel}</h3>
                <p>{oppskrift.beskrivelse}</p>
              </div>
            </div>
          ))}
        </section>

        {/*SEKSJON: garn i garnlageret*/}
        <section className="seksjonsboks">
          <h2>Har du garnet i garnlageret ditt?</h2>
          {garnlager.map((garn) => (
            <div className="liggendeKort" key={garn.garnId}>
              <div className="plassholderBilde"> Bilde</div>
              <div>
                <h3>
                  {garn.navn} - {garn.produsent}{" "}
                </h3>
                <p>{garn.mengde} g </p>
              </div>
            </div>
          ))}
        </section>

        {/*SEKSJON: andre garnforsag til oppskriften*/}
        <section className="seksjonsboks">
          <h2>Andre garnforslag til oppskriften</h2>
          {garnforslag.map((forslag) => (
            <div className="liggendeKort" key={forslag.forslagId}>
              <div className="plassholderBilde"> Bilde</div>
              <div>
                <h3>
                  {forslag.navn} - {forslag.produsent}
                </h3>
                <ul>
                  <li>Garnvekt: {forslag.vektgarn} g </li>
                  <li>
                    Pinnestørrelse:{" "}
                    {forslag.pinnestrMin === forslag.pinnestrMax ? (
                      forslag.pinnestrMin
                    ) : (
                      <>
                        {forslag.pinnestrMin} - {forslag.pinnestrMax}
                      </>
                    )}{" "}
                    mm
                  </li>
                  <li>
                    Strikkefasthet:{" "}
                    {forslag.strikkefastMin === forslag.strikkefastMax ? (
                      forslag.strikkefastMin
                    ) : (
                      <>
                        {forslag.strikkefastMin} - {forslag.strikkefastMax}
                      </>
                    )}{" "}
                    masker per 10 cm
                  </li>
                  <li>Løpelengde: {forslag.loplengde} meter</li>
                  <li>Sammensetning: {forslag.sammensatt}</li>
                </ul>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
export default FinnOppskrift;
