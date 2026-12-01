import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function MatchList() {
  const matchs = useSelector((state) => state.match.matchs);
  const clubs = useSelector((state) => state.club.clubs);

  const [filterStatus, setFilterStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const getClubName = (id) => clubs.find((c) => c.id === id)?.name || "Club";

  const filteredMatchs = matchs
    .filter((m) => (filterStatus ? m.status === filterStatus : true))
    .sort((a, b) => (sortOrder === "asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));

  return (
    <div>
      <div className="page-header">
        <h1>Matchs ({filteredMatchs.length})</h1>
        <Link to="/add-match" className="btn-primary">
  + Ajouter un match
</Link>
      </div>

      <div className="filters-bar">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Date croissante</option>
          <option value="desc">Date décroissante</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredMatchs.map((m) => (
          <div key={m.id} className="card">
            <h3>{getClubName(m.homeClubId)} vs {getClubName(m.awayClubId)}</h3>
            <p><strong>Statut :</strong> {m.status}</p>
            {m.status === "Terminé" && (
              <p className="score-box">Score : {m.homeScore} - {m.awayScore}</p>
            )}
            <div className="card-actions">
              <Link to={`/matchs/${m.id}`} className="btn-info">Détails</Link>
              <Link to={`/matchs/${m.id}/edit`} className="btn-warning">Modifier</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}