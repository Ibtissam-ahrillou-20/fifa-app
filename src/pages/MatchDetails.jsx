
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

function MatchDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const match = useSelector(state =>
    state.match.matchs.find(m => m.id === Number(id))
  );

  const clubs = useSelector(state => state.club.clubs);
  const leagues = useSelector(state => state.league.leagues);

  if (!match) return <p>Match introuvable</p>;

  const home = clubs.find(c => c.id === match.homeClubId);
  const away = clubs.find(c => c.id === match.awayClubId);
  const league = leagues.find(l => l.id === match.leagueId);

  let winner = "Match nul";

  if (match.status === "Terminé") {
    if (match.homeScore > match.awayScore) {
      winner = home?.name;
    } else if (match.awayScore > match.homeScore) {
      winner = away?.name;
    }
  } else {
    winner = "Pas encore terminé";
  }

  return (
    <div className="page">

      <h2>Détail du match</h2>

      <p>Gagnant : {winner}</p>
      <p>Championnat : {league?.name}</p>
      <p>Pays : {league?.country}</p>
      <p>Date : {match.date}</p>
      <p>Stade : {match.stadium}</p>
      <p>Durée : {match.status === "À venir" ? 0 : match.duration || 0} minutes</p>
      <p>Statut : {match.status}</p>

      <h3>Club à domicile : {home?.name}</h3>

      <p>Score : {match.status === "À venir" ? 0 : match.homeScore}</p>

      <p>
        Buteurs : {match.status === "À venir"
          ? "Aucun"
          : (match.homeScorers || []).join(", ") || "Non renseignés"}
      </p>

      <h3>Club à l'extérieur : {away?.name}</h3>

      <p>Score : {match.status === "À venir" ? 0 : match.awayScore}</p>

      <p>
        Buteurs : {match.status === "À venir"
          ? "Aucun"
          : (match.awayScorers || []).join(", ") || "Non renseignés"}
      </p>

      <button onClick={() => navigate("/matchs")}>
        Retour
      </button>

    </div>
  );
}

export default MatchDetails;
