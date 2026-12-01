
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Home() {
  const leagues = useSelector(state => state.league?.leagues || []);
  const clubs = useSelector(state => state.club?.clubs || []);
  const players = useSelector(state => state.player?.players || []);
  const matchs = useSelector(state => state.match?.matchs || []);

  const upcomingMatches = matchs.filter(
    match => match.status === "À venir"
  );

  return (
    <div className="page">
      <h1>Welcome to FIFA HUB ⚽</h1>

      <p>Manage your football data in one place.</p>

      <div className="home-cards">
        <div className="card">
          <h3>🏆 Leagues</h3>
          <h2>{leagues.length}</h2>
          <Link to="/leagues">View Leagues</Link>
        </div>

        <div className="card">
          <h3>🛡 Clubs</h3>
          <h2>{clubs.length}</h2>
          <Link to="/clubs">View Clubs</Link>
        </div>

        <div className="card">
          <h3>👥 Players</h3>
          <h2>{players.length}</h2>
          <Link to="/players">View Players</Link>
        </div>

        <div className="card">
          <h3>⚽ Upcoming Matches</h3>
          <h2>{upcomingMatches.length}</h2>
          <Link to="/matches">View Matches</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
