import "./App.css";
import { Link } from "react-router";

function Forside() {
  return (
    <div className="side">
      <div className="panel">
        {/*overskrift*/}
        <div className="rutenett">
        <h1> Velkommen! </h1>
          <Link to="/oppskrifter" className="kort">
            <h2> Finn oppskrift til garn</h2>
          </Link>
        </div>
      </div>
    </div> 
  );
}
export default Forside;
