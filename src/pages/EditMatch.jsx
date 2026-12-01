
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

function EditMatch() {

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const match = useSelector(state =>
    state.match.matchs.find(m => m.id === Number(id))
  );

  const players = useSelector(state => state.player.players);

  const [homeScore, setHomeScore] = useState(match?.homeScore ?? 0);
  const [awayScore, setAwayScore] = useState(match?.awayScore ?? 0);
  const [duration, setDuration] = useState(match?.duration || 0);
  const [status, setStatus] = useState(match?.status || "À venir");
  const [homeScorers, setHomeScorers] = useState(
    match?.homeScorers || []
  );
  const [awayScorers, setAwayScorers] = useState(
    match?.awayScorers || []
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "UPDATE_MATCH",
      payload: {
        ...match,
        homeScore: status === "À venir" ? 0 : Number(homeScore),
        awayScore: status === "À venir" ? 0 : Number(awayScore),
        duration: status === "À venir" ? 0 : Number(duration),
        status,
        homeScorers: status === "À venir" ? [] : homeScorers,
        awayScorers: status === "À venir" ? [] : awayScorers
      }
    });

    navigate("/matchs");
  };

  if (!match) return <p>Match introuvable</p>;

  const homePlayers = players.filter(p => p.clubId === match.homeClubId);
  const awayPlayers = players.filter(p => p.clubId === match.awayClubId);

  return (
    <div className="page">

      <h2>Modifier un match</h2>

      <form onSubmit={handleSubmit}>

        <label>Score domicile</label>
        <input
          type="number"
          min="0"
          value={homeScore}
          onChange={e => setHomeScore(e.target.value)}
        />

        <label>Score extérieur</label>
        <input
          type="number"
          min="0"
          value={awayScore}
          onChange={e => setAwayScore(e.target.value)}
        />

        <label>Durée en minutes</label>
        <input
          type="number"
          min="0"
          value={duration}
          onChange={e => setDuration(e.target.value)}
        />

        <label>Statut</label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>

        <label>Buteurs du club à domicile</label>
        {homePlayers.map(p => (
          <label key={p.id}>
            <input
              type="checkbox"
              checked={homeScorers.includes(p.name)}
              onChange={e => {
                if (e.target.checked) {
                  setHomeScorers([...homeScorers, p.name]);
                } else {
                  setHomeScorers(homeScorers.filter(n => n !== p.name));
                }
              }}
            />
            {p.name}
          </label>
        ))}

        <label>Buteurs du club à l'extérieur</label>
        {awayPlayers.map(p => (
          <label key={p.id}>
            <input
              type="checkbox"
              checked={awayScorers.includes(p.name)}
              onChange={e => {
                if (e.target.checked) {
                  setAwayScorers([...awayScorers, p.name]);
                } else {
                  setAwayScorers(awayScorers.filter(n => n !== p.name));
                }
              }}
            />
            {p.name}
          </label>
        ))}

        <button type="submit">Modifier</button>

      </form>

      <button onClick={() => navigate("/matchs")}>Retour</button>

    </div>
  );
}

export default EditMatch;
