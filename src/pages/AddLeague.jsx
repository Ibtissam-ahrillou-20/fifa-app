
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddLeague() {

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [season, setSeason] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newLeague = {
      id: Date.now(),
      name,
      country,
      season,
      year: 2026,
      statistics: { matchs: 0, clubs: 0 },
      status: "active"
    };

    dispatch({
      type: "ADD_LEAGUE",
      payload: newLeague
    });

    navigate("/leagues");
  }

  return (
    <div className="page">

      <h1>Ajouter un championnat</h1>

      <form onSubmit={handleSubmit}>

        <input
          required
          placeholder="Nom"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          required
          placeholder="Pays"
          value={country}
          onChange={e => setCountry(e.target.value)}
        />

        <input
          required
          placeholder="Saison"
          value={season}
          onChange={e => setSeason(e.target.value)}
        />

        <button type="submit">Ajouter</button>

        <button
          type="button"
          onClick={() => navigate("/leagues")}
        >
          Retour
        </button>

      </form>

    </div>
  );
}

export default AddLeague;
