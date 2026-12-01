export const fetchLeagues = () => {
  return async (dispatch) => {
    try {
      const response = await fetch("https://worldcup26.ir/get/soccer/leagues");

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des championnats");
      }

      const data = await response.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.leagues)
          ? data.leagues
          : Array.isArray(data.data)
            ? data.data
            : [];

      const leagues = list.map((league, index) => ({
        id: Number(league.id) + 10000 || 10000 + index,
        name: league.name || league.league_name || "Championnat",
        country: typeof league.country === "object"
          ? league.country?.name || ""
          : league.country || "",
        season: typeof league.season === "object"
          ? league.season?.name || ""
          : league.season || "",
        year: 2026,
        statistics: { matchs: 0, clubs: 0 },
        status: "active"
      }));

      dispatch({ type: "SET_LEAGUES", payload: leagues });
    } catch (error) {
      console.error("Chargement API des championnats :", error);
    }
  };
};
