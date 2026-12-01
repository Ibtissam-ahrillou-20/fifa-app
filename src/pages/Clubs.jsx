import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function ClubList() {
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const players = useSelector((state) => state.player.players);

  const [selectedLeague, setSelectedLeague] = useState("");
  const [minPlayers, setMinPlayers] = useState(0);
  const [sortOrder, setSortOrder] = useState("asc");

  const countPlayers = (clubId) => players.filter((p) => p.clubId === clubId).length;

  const filteredClubs = clubs
    .filter((c) => (selectedLeague ? c.leagueId === Number(selectedLeague) : true))
    .filter((c) => countPlayers(c.id) >= Number(minPlayers))
    .sort((a, b) => (sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <div className="page-header">
        <h1>Clubs ({filteredClubs.length})</h1>
        <Link to="/add-club" className="btn-primary">
  + Ajouter un club
</Link>
      </div>

      <div className="filters-bar">
        <select value={selectedLeague} onChange={(e) => setSelectedLeague(e.target.value)}>
          <option value="">Tous les championnats</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          placeholder="Nombre min de joueurs"
          value={minPlayers}
          onChange={(e) => setMinPlayers(e.target.value)}
        />

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Ordre A - Z</option>
          <option value="desc">Ordre Z - A</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredClubs.map((c) => (
          <div key={c.id} className="card text-center">
            <img src={c.logo} alt={c.name} className="club-logo" />
            <h3>{c.name}</h3>
            <p>{countPlayers(c.id)} joueur(s)</p>
            <div className="card-actions">
              <Link to={`/clubs/${c.id}`} className="btn-info">Détails</Link>
             <Link to={`/edit-club/${c.id}`} className="btn-warning">Modifier</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}