import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function PlayerList() {
  const players = useSelector((state) => state.player.players);
  const [filterPosition, setFilterPosition] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredPlayers = players
    .filter((p) => (filterPosition ? p.position === filterPosition : true))
    .sort((a, b) => (sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <div className="page-header">
        <h1>Joueurs ({filteredPlayers.length})</h1>
        <Link to="/add-player" className="btn-primary">+ Ajouter un joueur</Link>
      </div>

      <div className="filters-bar">
        <select value={filterPosition} onChange={(e) => setFilterPosition(e.target.value)}>
          <option value="">Tous les postes</option>
          <option value="Attaquant">Attaquant</option>
          <option value="Milieu">Milieu</option>
          <option value="Défenseur">Défenseur</option>
          <option value="Gardien">Gardien</option>
        </select>

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Nom A - Z</option>
          <option value="desc">Nom Z - A</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredPlayers.map((p) => (
          <div key={p.id} className="card text-center">
            <img src={p.photo} alt={p.name} className="player-photo" />
            <h3>{p.name}</h3>
            <p>Numéro : <strong>#{p.number}</strong></p>
            <div className="card-actions">
              <Link to={`/players/${p.id}`} className="btn-info">Détails</Link>
              <Link to={`/edit-player/${p.id}`} className="btn-warning">Modifier</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}