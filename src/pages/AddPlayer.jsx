
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddPlayer() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clubs = useSelector(state => state.club.clubs);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [position, setPosition] = useState("");
  const [clubId, setClubId] = useState("");
  const [number, setNumber] = useState("");
  const [country, setCountry] = useState("");
  const [photo, setPhoto] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_PLAYER",
      payload: {
        id: Date.now(),
        name,
        age: Number(age),
        position,
        clubId: Number(clubId),
        number: Number(number),
        country,
        photo,
        goals: 0,
        matchesPlayed: 0
      }
    });

    navigate("/players");
  };

  return (
    <div className="page">

      <h2>Ajouter un joueur</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Nom"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
          required
        />

        <input
          placeholder="Position"
          value={position}
          onChange={e => setPosition(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Numéro"
          value={number}
          onChange={e => setNumber(e.target.value)}
          required
        />

        <input
          placeholder="Pays"
          value={country}
          onChange={e => setCountry(e.target.value)}
          required
        />

        <input
          placeholder="Photo (URL)"
          value={photo}
          onChange={e => setPhoto(e.target.value)}
        />

        <select
          value={clubId}
          onChange={e => setClubId(e.target.value)}
          required
        >
          <option value="">Choisir un club</option>

          {clubs.map(club => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <button type="submit">Ajouter</button>

        <button
          type="button"
          onClick={() => navigate("/players")}
        >
          Retour
        </button>

      </form>

    </div>
  );
}

export default AddPlayer;
