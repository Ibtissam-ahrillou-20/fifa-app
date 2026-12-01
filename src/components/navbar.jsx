
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    navigate("/logout");
  };

  return (
    <nav className="navbar">

      <Link to="/">FIFA</Link>

      <Link to="/about">À propos</Link>

      <Link to="/leagues">Championnats</Link>

      <Link to="/clubs">Clubs</Link>

      <Link to="/matches">Matchs</Link>

      <Link to="/players">Joueurs</Link>

      <button onClick={logout}>
        Déconnexion
      </button>

    </nav>
  );
}

export default Navbar;
