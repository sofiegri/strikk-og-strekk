import "./App.css";
import { Link } from "react-router";

function Forside() {
  return (
    <div className="side">
      <div className="panel">
        <h1> Velkommen til Strikk og Strekk! </h1>
        <div className="rutenettForside">
          {/*KORT: Finn oppskrifter til garn*/}
          <Link to="/oppskrifter" className="kort">
            <div className="plassholderBilde"> Bilde</div>
            <h2> Finn oppskrift til garn</h2>
            <p className="beskrivelse">
              Enkelt å finne oppskrifter som passer til garnet du har i
              garnlageret ditt.{" "}
            </p>
          </Link>

          {/*KORT:Anbefalte oppskrifer */}
          <div className="kort dempet">
            <div className="plassholderBilde"> Kommer snart</div>
            <h2>Anbefalte oppskrifter </h2>
            <p className="beskrivelse">
              Anbefalte oppskrifter basert på det du har strikket i det
              siste.{" "}
            </p>
          </div>

           {/*KORT: Favoritter*/}
          <div className="kort dempet">
            <div className="plassholderBilde"> Kommer snart</div>
            <h2> Favoritter </h2>
            <p className="beskrivelse">
              Dine lagrede favorittoppskrifter.{" "}
            </p>
          </div>

           {/*KORT:Garnlager */}
          <div className="kort dempet">
            <div className="plassholderBilde"> Kommer snart</div>
            <h2> Garnlager </h2>
            <p className="beskrivelse">
              Ditt personlige garnlager.{" "}
            </p>
          </div>

           {/*KORT: Mine prosjekter */}
          <div className="kort dempet">
            <div className="plassholderBilde"> Kommer snart</div>
            <h2> Mine prosjekter  </h2>
            <p className="beskrivelse">
              Dine lagrede prosjekter.{" "}
            </p>
          </div>

           {/*KORT: Nytt fra produsent */}
          <div className="kort dempet">
            <div className="plassholderBilde"> Kommer snart</div>
            <h2> Nytt fra produsenten </h2>
            <p className="beskrivelse">
              Nyheter fra prdusenten som for eksempel nytt garn, 
              tilbehør og kommende nyheter.{" "}
            </p>
          </div>



          
        </div>
      </div>
    </div>
  );
}
export default Forside;
