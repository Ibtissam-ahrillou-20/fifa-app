
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Register() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    const user = {
      nom,
      prenom,
      username,
      email,
      password
    };

    dispatch({
      type: "REGISTER_USER",
      payload: user
    });

    navigate("/login");
  };

  return (
    <div className="page">

      <style>
        {`
          .page {
            width: 350px;
            margin: 40px auto;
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
            gap: 12px;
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
            margin-top: 5px;
          }

          .page button:hover {
            background: #1b2b45;
          }

          .page p {
            color: red;
            font-size: 13px;
          }
        `}
      </style>

      <h2>Inscription</h2>

      <form onSubmit={handleRegister}>

        <input
          placeholder="Nom"
          value={nom}
          onChange={e => setNom(e.target.value)}
          required
        />

        <input
          placeholder="Prénom"
          value={prenom}
          onChange={e => setPrenom(e.target.value)}
          required
        />

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirmation"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">S'inscrire</button>

      </form>

      <p>{error}</p>

    </div>
  );
}

export default Register;
