
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

function EditClub() {

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const club = useSelector(state =>
    state.club.clubs.find(c => c.id === Number(id))
  );

  const [name, setName] = useState(club?.name || "");
  const [country, setCountry] = useState(club?.country || "");
  const [city, setCity] = useState(club?.city || "");
  const [logo, setLogo] = useState(club?.logo || "");
  const [abbr, setAbbr] = useState(club?.abbr || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "UPDATE_CLUB",
      payload: {
        ...club,
        name,
        country,
        city,
        logo,
        abbr
      }
    });

    navigate("/clubs");
  };

  if (!club) return <p>Club introuvable</p>;

  return (
    <div className="page">

      <h2>Modifier un club</h2>

      <form onSubmit={handleSubmit}>

        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nom"
          required
        />

        <input
          value={country}
          onChange={e => setCountry(e.target.value)}
          placeholder="Pays"
          required
        />

        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="Ville"
          required
        />

        <input
          value={logo}
          onChange={e => setLogo(e.target.value)}
          placeholder="Logo (URL)"
        />

        <input
          value={abbr}
          onChange={e => setAbbr(e.target.value)}
          placeholder="Abréviation"
        />

        <button type="submit">Modifier</button>

      </form>

      <button onClick={() => navigate("/clubs")}>
        Retour
      </button>

    </div>
  );
}

export default EditClub;
