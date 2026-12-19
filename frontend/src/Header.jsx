import { Link } from "react-router"

function Header() {
  return (
    <header>
      <Link to="/"className="logo">Strikk og strekk</Link>

      <nav className="meny">
        <ul>
          <li>Video</li>
          <li>Garn</li>
          <li>Tilbehør</li>
          <li><Link to="/oppskrifter">Oppskrifter</Link></li>
          <li><Link to="/kalkulator">Kalkulator</Link></li>
          <li>Gavekort </li>
          <li>Kontakt oss </li>
        </ul>
      </nav>

      
      
    </header>
  );
}
export default Header;
