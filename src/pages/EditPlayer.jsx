
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

function EditPlayer() {

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const player = useSelector(state =>
    state.player.players.find(p => p.id === Number(id))
  );

  const clubs = useSelector(state => state.club.clubs);

  const [name, setName] = useState(player?.name || "");
  const [age, setAge] = useState(player?.age || "");
  const [position, setPosition] = useState(player?.position || "");
  const [number, setNumber] = useState(player?.number || "");
  const [country, setCountry] = useState(player?.country || "");
  const [photo, setPhoto] = useState(player?.photo || "");
  const [clubId, setClubId] = useState(player?.clubId || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "UPDATE_PLAYER",
      payload: {
        ...player,
        name,
        age: Number(age),
        position,
        number: Number(number),
        country,
        photo,
        clubId: Number(clubId)
      }
    });

    navigate("/players");
  };

  if (!player) return <p>Joueur introuvable</p>;

  return (
    <div className="page">

      <h2>Modifier un joueur</h2>

      <form onSubmit={handleSubmit}>

        <input value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nom" required />

        <input type="number" value={age}
          onChange={e => setAge(e.target.value)}
          placeholder="Age" required />

        <input value={position}
          onChange={e => setPosition(e.target.value)}
          placeholder="Position" required />

        <input type="number" value={number}
          onChange={e => setNumber(e.target.value)}
          placeholder="Numéro" required />

        <input value={country}
          onChange={e => setCountry(e.target.value)}
          placeholder="Pays" required />

        <input value={photo}
          onChange={e => setPhoto(e.target.value)}
          placeholder="Photo (URL)" />

        <select value={clubId}
          onChange={e => setClubId(e.target.value)}
          required>

          <option value="">Choisir un club</option>

          {clubs.map(club => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}

        </select>

        <button type="submit">Modifier</button>

      </form>

      <button onClick={() => navigate("/players")}>Retour</button>

    </div>
  );
}

export default EditPlayer;
