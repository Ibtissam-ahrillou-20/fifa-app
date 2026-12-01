const initialState = {
  isAuthenticated: false,
  user: null,
  users: [
    {
      nom: "Doe",
      prenom: "John",
      username: "admin",
      email: "admin@fifa.com",
      password: "123",
    },
  ],
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "REGISTER_USER":
      return { ...state, users: [...state.users, action.payload] };
    case "LOGIN_SUCCESS":
      return { ...state, isAuthenticated: true, user: action.payload };
    case "LOGOUT":
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}