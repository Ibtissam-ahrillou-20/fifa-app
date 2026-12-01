import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function LeagueDetails() {

    const { id } = useParams();

    const leagues = useSelector(state => state.league.leagues);
    const clubs = useSelector(state => state.club.clubs);
    const matchs = useSelector(state => state.match.matchs);

    const league = leagues.find(l => l.id === Number(id));

    if (!league) {
        return <p>Championnat introuvable</p>;
    }

    const nbClubs = clubs.filter(c => c.leagueId === league.id).length;
    const nbMatchs = matchs.filter(m => m.leagueId === league.id).length;

    return (
        <div>
            <h1>{league.name}</h1>
            <p>Pays : {league.country}</p>
            <p>Saison : {league.season}</p>
            <p>Année : {league.year}</p>

            <h2>Statistiques</h2>
            <p>Nombre de matchs : {nbMatchs}</p>
            <p>Nombre de clubs : {nbClubs}</p>

            <Link to="/leagues">
                <button>Retour</button>
            </Link>
        </div>
    );
}

export default LeagueDetails;
