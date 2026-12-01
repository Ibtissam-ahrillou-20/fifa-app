
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const users = useSelector(state => state.auth.users);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(u =>
      u.username === username && u.password === password
    );

    if (user) {

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: user
      });

      navigate("/");

    } else {
      setError("Login ou mot de passe n'est pas valide");
    }
  };

  return (
    <div className="page">

      <style>
        {`
          .page {
            width: 350px;
            margin: 80px auto;
            padding: 30px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.15);
            text-align: center;
          }

          .page h2 {
            color: #263b5e;
            margin-bottom: 25px;
          }

          .page form {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .page input {
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 7px;
            outline: none;
            font-size: 14px;
          }

          .page input:focus {
            border-color: #263b5e;
          }

          .page button {
            padding: 12px;
            background: #263b5e;
            color: white;
            border: none;
            border-radius: 7px;
            cursor: pointer;
            font-size: 15px;
          }

          .page button:hover {
            background: #1b2b45;
          }

          .page p {
            color: red;
            font-size: 13px;
          }

          .page a {
            display: block;
            margin-top: 15px;
            color: #263b5e;
            text-decoration: none;
            font-size: 13px;
          }

          .page a:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <h2>Connexion</h2>

      <form onSubmit={handleLogin}>

        <input
          required
          placeholder="Nom utilisateur"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          required
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Se connecter</button>

      </form>

      <p>{error}</p>

      <Link to="/register">
        Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!
      </Link>

    </div>
  );
}

export default Login;
