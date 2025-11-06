import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar">
      <h1>🌌 Cosmic Encyclopedia</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/planets">Planets</Link></li>
        <li><Link to="/stars">Stars</Link></li>
        <li><Link to="/nebulae">Nebulae</Link></li>
        <li><Link to="/galaxies">Galaxies</Link></li>
      </ul>
    </nav>
  );
}
