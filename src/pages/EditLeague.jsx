
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

function EditLeague() {

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const leagues = useSelector(state => state.league.leagues);

  const league = leagues.find(l => l.id === Number(id));

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [season, setSeason] = useState("");

  useEffect(() => {
    if (league) {
      setName(league.name || "");
      setCountry(league.country || "");
      setSeason(league.season || "");
    }
  }, [league]);

  function handleSubmit(e) {
    e.preventDefault();

    dispatch({
      type: "UPDATE_LEAGUE",
      payload: {
        ...league,
        name,
        country,
        season
      }
    });

    navigate("/leagues");
  }

  if (!league) {
    return <p>Championnat introuvable</p>;
  }

  return (
    <div className="page">

      <h2>Modifier un championnat</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Nom du championnat"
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
          placeholder="Saison"
          value={season}
          onChange={e => setSeason(e.target.value)}
          required
        />

        <button type="submit">Modifier</button>

        <button type="button" onClick={() => navigate("/leagues")}>
          Retour
        </button>

      </form>

    </div>
  );
}

export default EditLeague;
