
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Dashboard.css";

function Dashboard() {
  const leagues = useSelector(state => state.league?.leagues || []);
  const clubs = useSelector(state => state.club?.clubs || []);
  const players = useSelector(state => state.player?.players || []);
  const matchs = useSelector(state => state.match?.matchs || []);

  const upcomingMatches = matchs
    .filter(match => match.status === "À venir")
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const getClub = id => clubs.find(club => club.id === id);

  return (
    <div className="fifa-dashboard">

      {/* SIDEBAR */}
      <aside className="fifa-sidebar">
        <div className="fifa-logo">
          <div className="logo-ball">🏆</div>
          <h2>FIFA<span>HUB</span></h2>
        </div>

        <nav className="sidebar-links">
          <Link to="/" className="active">⌂ Dashboard</Link>
          <Link to="/leagues">🏆 Leagues</Link>
          <Link to="/clubs">🛡 Clubs</Link>
          <Link to="/players">👥 Players</Link>
          <Link to="/matches">▦ Matches</Link>
          <Link to="/about">ⓘ About</Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-trophy">🏆</div>
          <p>Football unites the world</p>
        </div>
      </aside>

      {/* MAIN */}
      <main className="fifa-main">

        {/* TOPBAR */}
        <header className="fifa-topbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search for leagues, clubs, players..."
            />
          </div>

          <div className="admin-profile">
            <span className="notification">♧</span>
            <span className="admin-avatar">⚽</span>
            <strong>Admin</strong>
          </div>
        </header>

        {/* HERO */}
        <section className="fifa-hero">
          <div className="hero-text">
            <span>FOOTBALL MANAGEMENT</span>
            <h1>
              Manage the game.
              <br />
              <span>Own</span> the season.
            </h1>

            <p>
              Your FIFA dashboard for managing leagues,
              <br />
              clubs and matches.
            </p>

            <Link to="/leagues" className="hero-btn">
              Explore Now <span>→</span>
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="fifa-statistics">

          <div className="fifa-stat green-stat">
            <div className="stat-icon">🏆</div>
            <div>
              <h2>{leagues.length}</h2>
              <p>Leagues</p>
            </div>
          </div>

          <div className="fifa-stat blue-stat">
            <div className="stat-icon">🛡️</div>
            <div>
              <h2>{clubs.length}</h2>
              <p>Clubs</p>
            </div>
          </div>

          <div className="fifa-stat purple-stat">
            <div className="stat-icon">👥</div>
            <div>
              <h2>{players.length}</h2>
              <p>Players</p>
            </div>
          </div>

          <div className="fifa-stat orange-stat">
            <div className="stat-icon">▦</div>
            <div>
              <h2>{matchs.filter(m => m.status === "À venir").length}</h2>
              <p>Upcoming Matches</p>
            </div>
          </div>

        </section>

        {/* CONTENT */}
        <section className="fifa-content">

          <div className="upcoming-panel">
            <div className="panel-heading">
              <h2>⚽ Upcoming Matches</h2>
              <Link to="/matches">View All →</Link>
            </div>

            <div className="match-list">
              {upcomingMatches.length === 0 ? (
                <p className="no-match">
                  No upcoming matches available.
                </p>
              ) : (
                upcomingMatches.map(match => {
                  const home = getClub(match.homeClubId);
                  const away = getClub(match.awayClubId);

                  return (
                    <article className="fifa-match" key={match.id}>
                      <div className="match-stadium">
                        <div className="match-team">
                          {home?.logo ? (
                            <img src={home.logo} alt={home.name} />
                          ) : (
                            <span className="team-placeholder">⚽</span>
                          )}
                          <strong>{home?.name || "Home Club"}</strong>
                        </div>

                        <span className="match-vs">VS</span>

                        <div className="match-team">
                          {away?.logo ? (
                            <img src={away.logo} alt={away.name} />
                          ) : (
                            <span className="team-placeholder">⚽</span>
                          )}
                          <strong>{away?.name || "Away Club"}</strong>
                        </div>
                      </div>

                      <div className="match-date">
                        📅 {new Date(match.date).toLocaleDateString("en-GB")}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>

          {/* TOP LEAGUES */}
          <div className="top-leagues-panel">
            <h2>⭐ Top Leagues</h2>

            {leagues.slice(0, 5).map((league, index) => (
              <Link
                to={`/leagues/${league.id}`}
                className="league-item"
                key={league.id}
              >
                <span className="league-icon">
                  {["🏆", "⚽", "🌍", "🥇", "🏅"][index]}
                </span>

                <span>{league.name}</span>
                <span className="league-arrow">›</span>
              </Link>
            ))}

            {leagues.length === 0 && (
              <p className="no-match">No leagues available.</p>
            )}
          </div>

        </section>

        <footer className="fifa-footer">
          <span>⚽ Football unites the world</span>
          <span>FIFA HUB © 2026 - All rights reserved.</span>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
