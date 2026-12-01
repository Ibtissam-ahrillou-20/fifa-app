
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

function PlayerDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const player = useSelector(state =>
    state.player.players.find(p => p.id === Number(id))
  );

  const clubs = useSelector(state => state.club.clubs);

  if (!player) return <p>Joueur introuvable</p>;

  const club = clubs.find(c => c.id === player.clubId);

  return (
    <div className="page">

      <h2>{player.name}</h2>

      <img src={player.photo} alt={player.name} className="player-photo" />

      <p>Nom : {player.name}</p>
      <p>Pays : {player.country}</p>
      <p>Club : {club?.name}</p>
      <p>Position : {player.position}</p>
      <p>Numéro : {player.number}</p>
      <p>Âge : {player.age}</p>

      <p>Nombre de matchs : {player.matchesPlayed || 0}</p>
      <p>Nombre de buts : {player.goals || 0}</p>

      <button onClick={() => navigate("/players")}>
        Retour
      </button>

    </div>
  );
}

export default PlayerDetails;
