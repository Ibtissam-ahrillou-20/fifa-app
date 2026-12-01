const initialState = {
    leagues: [
        {
            id: 1,
            name: "Premier League",
            country: "Angleterre",
            season: "2026-27 English Premier League",
            year: 2026,
            statistics: { matchs: 15, clubs: 20 },
            status: "active"
        },
        {
            id: 2,
            name: "La Liga",
            country: "Espagne",
            season: "2026-27 Spanish LALIGA",
            year: 2026,
            statistics: { matchs: 15, clubs: 20 },
            status: "active"
        },
        {
            id: 3,
            name: "Botola Pro",
            country: "Maroc",
            season: "2026-27 Botola",
            year: 2026,
            statistics: { matchs: 15, clubs: 20 },
            status: "active"
        },
        {
            id: 4,
            name: "Serie A",
            country: "Italie",
            season: "2026-27 Italian Serie a",
            year: 2026,
            statistics: { matchs: 15, clubs: 20 },
            status: "suspendu"
        }
    ]
};

function leagueReducer(state = initialState, action) {
    switch (action.type) {

        case "ADD_LEAGUE":
            return {
                ...state,
                leagues: [...state.leagues, action.payload]
            };

        case "UPDATE_LEAGUE":
            return {
                ...state,
                leagues: state.leagues.map(l =>
                    l.id === action.payload.id ? action.payload : l
                )
            };

        case "DELETE_LEAGUE":
            return {
                ...state,
                leagues: state.leagues.filter(
                    l => l.id !== action.payload
                )
            };

        case "SET_LEAGUES":
            // keep our leagues and add the new ones from the API
            const newLeagues = action.payload.filter(
                a => a.name && !state.leagues.some(l => l.name === a.name)
            );

            return {
                ...state,
                leagues: [...state.leagues, ...newLeagues]
            };

        default:
            return state;
    }
}

export default leagueReducer;