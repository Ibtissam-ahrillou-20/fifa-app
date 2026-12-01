
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddMatch() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const leagues = useSelector(state => state.league.leagues);
  const clubs = useSelector(state => state.club.clubs);

  const [leagueId, setLeagueId] = useState("");
  const [homeClubId, setHomeClubId] = useState("");
  const [awayClubId, setAwayClubId] = useState("");
  const [date, setDate] = useState("");
  const [stadium, setStadium] = useState("");

  const filteredClubs = clubs.filter(
    club => club.leagueId === Number(leagueId)
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_MATCH",
      payload: {
        id: Date.now(),
        leagueId: Number(leagueId),
        homeClubId: Number(homeClubId),
        awayClubId: Number(awayClubId),
        date,
        stadium,
        homeScore: 0,
        awayScore: 0,
        duration: 0,
        homeScorers: [],
        awayScorers: [],
        status: "À venir"
      }
    });

    navigate("/matchs");
  };

  return (
    <div className="page">

      <h2>Ajouter un match</h2>

      <form onSubmit={handleSubmit}>

        <select required value={leagueId} onChange={e => {
          setLeagueId(e.target.value);
          setHomeClubId("");
          setAwayClubId("");
        }}>
          <option value="">Choisir un championnat</option>

          {leagues.map(league => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <select required value={homeClubId}
          onChange={e => setHomeClubId(e.target.value)}>
          <option value="">Club à domicile</option>

          {filteredClubs.map(club => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <select required value={awayClubId}
          onChange={e => setAwayClubId(e.target.value)}>
          <option value="">Club à l'extérieur</option>

          {filteredClubs
            .filter(club => club.id !== Number(homeClubId))
            .map(club => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
        </select>

        <input
          type="datetime-local"
          required
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Stade"
          value={stadium}
          onChange={e => setStadium(e.target.value)}
          required
        />

        <button type="submit">Ajouter</button>

        <button type="button" onClick={() =>navigate("/matches")}>
          Retour
        </button>

      </form>

    </div>
  );
}

export default AddMatch;
