
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddClub() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const leagues = useSelector(state => state.league.leagues);

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [city, setCity] = useState("");
  const [logo, setLogo] = useState("");
  const [abbr, setAbbr] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    dispatch({
      type: "ADD_CLUB",
      payload: {
        id: Date.now(),
        name,
        country,
        leagueId: Number(leagueId),
        city,
        logo,
        abbr
      }
    });

    navigate("/clubs");
  }

  return (
    <div className="page">

      <h2>Ajouter un club</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Nom du club"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Pays"
          value={country}
          onChange={e => setCountry(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Ville"
          value={city}
          onChange={e => setCity(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Logo (URL)"
          value={logo}
          onChange={e => setLogo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Abréviation"
          value={abbr}
          onChange={e => setAbbr(e.target.value)}
        />

        <select
          value={leagueId}
          onChange={e => setLeagueId(e.target.value)}
          required
        >
          <option value="">Choisir un championnat</option>

          {leagues.map(league => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <button type="submit">Ajouter</button>

        <button type="button" onClick={() => navigate("/clubs")}>
          Retour
        </button>

      </form>

    </div>
  );
}

export default AddClub;
