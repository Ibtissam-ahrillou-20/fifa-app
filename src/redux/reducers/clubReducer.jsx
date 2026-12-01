const initialState = {
  clubs: [
    { id: 1, name: "Manchester City", abbr: "MCI", city: "Manchester", country: "Angleterre", leagueId: 1, logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" },
    { id: 2, name: "Arsenal", abbr: "ARS", city: "Londres", country: "Angleterre", leagueId: 1, logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
    { id: 3, name: "Real Madrid", abbr: "RMA", city: "Madrid", country: "Espagne", leagueId: 2, logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
    { id: 4, name: "FC Barcelona", abbr: "FCB", city: "Barcelone", country: "Espagne", leagueId: 2, logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
    { id: 5, name: "Wydad AC", abbr: "WAC", city: "Casablanca", country: "Maroc", leagueId: 3, logo: "https://upload.wikimedia.org/wikipedia/en/2/2c/Wydad_AC_logo.svg" },
    { id: 6, name: "Raja CA", abbr: "RCA", city: "Casablanca", country: "Maroc", leagueId: 3, logo: "https://upload.wikimedia.org/wikipedia/en/f/f0/Raja_Casablanca_logo.svg" },
    { id: 7, name: "AC Milan", abbr: "ACM", city: "Milan", country: "Italie", leagueId: 4, logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg" },
  ],
};

export default function clubReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_CLUB":
      return { ...state, clubs: [...state.clubs, action.payload] };
    case "UPDATE_CLUB":
      return {
        ...state,
        clubs: state.clubs.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };
    default:
      return state;
  }
}