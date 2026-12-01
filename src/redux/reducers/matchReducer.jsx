const initialState = {
  matchs: [
    { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-01-10T20:00", stadium: "Etihad Stadium", duration: 90, homeScore: 2, awayScore: 1, homeScorers: ["Erling Haaland", "Phil Foden"], awayScorers: ["Bukayo Saka"], status: "Terminé" },
    { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-01-15T21:00", stadium: "Santiago Bernabéu", duration: 90, homeScore: 2, awayScore: 2, homeScorers: ["Jude Bellingham"], awayScorers: ["Lamine Yamal"], status: "Terminé" },
    { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-11-22T19:00", stadium: "Stade Mohammed V", duration: 0, homeScore: 0, awayScore: 0, homeScorers: [], awayScorers: [], status: "À venir" },
    { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: "2026-11-25T20:45", stadium: "San Siro", duration: 0, homeScore: 0, awayScore: 0, homeScorers: [], awayScorers: [], status: "À venir" },
    { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-11-28T17:30", stadium: "Emirates Stadium", duration: 0, homeScore: 0, awayScore: 0, homeScorers: [], awayScorers: [], status: "À venir" },
  ],
};

export default function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_MATCH":
      return { ...state, matchs: [...state.matchs, action.payload] };
    case "UPDATE_MATCH":
      return {
        ...state,
        matchs: state.matchs.map((m) => (m.id === action.payload.id ? action.payload : m)),
      };
    default:
      return state;
  }
}