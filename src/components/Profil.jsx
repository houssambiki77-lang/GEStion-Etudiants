import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const valeursParDefaut = {
  prenom: "Admin",
  etablissement: "EST Laâyoune",
  departement: "Informatique",
};

function Profil() {
  const { utilisateur, modifierUtilisateur } = useContext(AuthContext);
  const infos = { ...valeursParDefaut, ...utilisateur };

  const [edition, setEdition] = useState(false);
  const [formulaire, setFormulaire] = useState(infos);

  const initiales = utilisateur.nom.slice(0, 2).toUpperCase();

  const handleChange = (e) => {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  };

  const enregistrer = async () => {
    try {
      await modifierUtilisateur(formulaire);
      setEdition(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const annuler = () => {
    setFormulaire(infos);
    setEdition(false);
  };

  const champs = [
    { name: "nom", label: "Nom" },
    { name: "prenom", label: "Prénom" },
    { name: "email", label: "Email" },
    { name: "role", label: "Rôle" },
    { name: "etablissement", label: "Établissement" },
    { name: "departement", label: "Département" },
  ];

  return (
    <div className="profil-grid">
      <div className="carte profil-identite">
        <div className="avatar avatar-grand">{initiales}</div>
        <h3>{utilisateur.nom}</h3>
        <p className="muted">{utilisateur.email}</p>
        <span className="badge badge-dai">👑 {utilisateur.role}</span>
        {!edition && (
          <button className="btn btn-bleu" onClick={() => setEdition(true)}>
            ✏️ Modifier le profil
          </button>
        )}
      </div>

      <div className="carte">
        <h3 className="carte-titre">📇 Informations personnelles</h3>
        <div className="form-grid">
          {champs.map((c) => (
            <div key={c.name}>
              <label>{c.label}</label>
              <input
                name={c.name}
                value={formulaire[c.name]}
                onChange={handleChange}
                disabled={!edition}
              />
            </div>
          ))}
        </div>

        {edition && (
          <div className="actions">
            <button className="btn btn-vert" onClick={enregistrer}>
              💾 Enregistrer
            </button>
            <button className="btn btn-gris" onClick={annuler}>
              Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profil;
