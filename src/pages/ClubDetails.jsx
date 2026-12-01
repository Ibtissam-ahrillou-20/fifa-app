
import { useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";

function ClubDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const club = useSelector(state =>
    state.club.clubs.find(c => c.id === Number(id))
  );

  const players = useSelector(state =>
    state.player.players.filter(p => p.clubId === Number(id))
  );

  const matches = useSelector(state =>
    state.match.matchs.filter(m =>
      m.homeClubId === Number(id) ||
      m.awayClubId === Number(id)
    )
  );

  const leagues = useSelector(state => state.league.leagues);

  if (!club) return <p>Club introuvable</p>;

  const league = leagues.find(l => l.id === club.leagueId);

  const playedMatches = matches.filter(m => m.status === "Terminé");

  const wins = playedMatches.filter(m =>
    (m.homeClubId === Number(id) && m.homeScore > m.awayScore) ||
    (m.awayClubId === Number(id) && m.awayScore > m.homeScore)
  ).length;

  return (
    <div className="page">

      <h2>{club.name}</h2>

      <img src={club.logo} alt={club.name} className="club-logo" />

      <p>Nombre des joueurs : {players.length}</p>
      <p>Matchs joués : {playedMatches.length}</p>
      <p>Matchs gagnés : {wins}</p>

      <p>Nom : {club.name}</p>
      <p>Abréviation : {club.abbr}</p>
      <p>Pays : {club.country}</p>
      <p>Ville : {club.city}</p>
      <p>Championnat : {league?.name}</p>

      <h3>Liste des joueurs</h3>

      {players.map(player => (
        <div className="card" key={player.id}>
          <img src={player.photo} alt={player.name} className="player-photo" />
          <h4>{player.name}</h4>
          <p>{player.position}</p>
          <p>{player.age} ans</p>
          <Link to={`/players/${player.id}`}>Détails</Link>
        </div>
      ))}

      <button onClick={() => navigate("/clubs")}>
        Retour
      </button>

    </div>
  );
}

export default ClubDetails;
