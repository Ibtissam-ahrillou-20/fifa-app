import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function LeagueList() {
  const leagues = useSelector((state) => state.league.leagues);
  const [filterCountry, setFilterCountry] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const filtered = leagues
    .filter((l) => (l.country || "").toLowerCase().includes(filterCountry.toLowerCase()))
    .sort((a, b) => (sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <div className="page-header">
        <h1>Championnats ({filtered.length})</h1>
        <Link to="/add-league" className="btn-primary">+ Ajouter un championnat</Link>
      </div>

      <div className="filters-bar">
        <input placeholder="Filtrer par pays..." value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)} />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Ordre A - Z</option>
          <option value="desc">Ordre Z - A</option>
        </select>
      </div>

      <div className="cards-grid">
        {filtered.map((l) => (
          <div key={l.id} className="card">
            <h3>{l.name}</h3>
            <p><strong>Pays :</strong> {l.country}</p>
            <p><strong>Saison :</strong> {l.season}</p>
            <div className="card-actions">
              <Link to={`/leagues/${l.id}`} className="btn-info">Détails</Link>
              <Link to={`/edit-league/${l.id}`} className="btn-warning">Modifier</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}