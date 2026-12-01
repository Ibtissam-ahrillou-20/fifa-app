const initialState = {
  players: [
    { id: 1, name: "Erling Haaland", position: "Attaquant", number: 9, country: "Norvège", clubId: 1, age: 25, goals: 22, matchesPlayed: 20, photo: "https://img.a.transfermarkt.technology/portrait/big/418560-1709108116.png" },
    { id: 2, name: "Phil Foden", position: "Milieu", number: 47, country: "Angleterre", clubId: 1, age: 25, goals: 11, matchesPlayed: 21, photo: "https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg" },
    { id: 3, name: "Bukayo Saka", position: "Attaquant", number: 7, country: "Angleterre", clubId: 2, age: 24, goals: 14, matchesPlayed: 22, photo: "https://img.a.transfermarkt.technology/portrait/big/433177-1684155052.jpg" },
    { id: 4, name: "Jude Bellingham", position: "Milieu", number: 5, country: "Angleterre", clubId: 3, age: 22, goals: 16, matchesPlayed: 20, photo: "https://img.a.transfermarkt.technology/portrait/big/581678-1693987944.jpg" },
    { id: 5, name: "Lamine Yamal", position: "Attaquant", number: 19, country: "Espagne", clubId: 4, age: 18, goals: 10, matchesPlayed: 23, photo: "https://img.a.transfermarkt.technology/portrait/big/937958-1718193769.jpg" },
    { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", number: 25, country: "Maroc", clubId: 5, age: 31, goals: 2, matchesPlayed: 18, photo: "https://img.a.transfermarkt.technology/portrait/big/256734-1668523980.jpg" },
    { id: 7, name: "Rafael Leão", position: "Attaquant", number: 10, country: "Portugal", clubId: 7, age: 26, goals: 12, matchesPlayed: 21, photo: "https://img.a.transfermarkt.technology/portrait/big/357164-1661352687.jpg" },
  ],
};

export default function playerReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_PLAYER":
      return { ...state, players: [...state.players, action.payload] };
    case "UPDATE_PLAYER":
      return {
        ...state,
        players: state.players.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    default:
      return state;
  }
}