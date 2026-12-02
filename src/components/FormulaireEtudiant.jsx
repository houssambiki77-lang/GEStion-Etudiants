import { useState } from "react";

const vide = { nom: "", prenom: "", age: "", filiere: "", email: "" };

function FormulaireEtudiant({ ajouterEtudiant }) {
  const [formulaire, setFormulaire] = useState(vide);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  const handleChange = (e) => {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
    setSucces("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formulaire.nom.trim() === "" ||
      formulaire.prenom.trim() === "" ||
      formulaire.age === "" ||
      formulaire.filiere === ""
    ) {
      setErreur("Nom, prénom, âge et filière sont obligatoires.");
      setSucces("");
      return;
    }

    if (Number(formulaire.age) <= 0) {
      setErreur("L’âge doit être supérieur à 0.");
      setSucces("");
      return;
    }

    try {
      await ajouterEtudiant({
        nom: formulaire.nom.trim(),
        prenom: formulaire.prenom.trim(),
        age: Number(formulaire.age),
        filiere: formulaire.filiere,
        email: formulaire.email.trim(),
      });
    } catch (err) {
      setErreur(err.message);
      setSucces("");
      return;
    }

    setFormulaire(vide);
    setErreur("");
    setSucces("Étudiant ajouté avec succès !");
  };

  const reinitialiser = () => {
    setFormulaire(vide);
    setErreur("");
    setSucces("");
  };

  return (
    <form className="carte carte-formulaire" onSubmit={handleSubmit} noValidate>
      {succes && <div className="message succes">✅ {succes}</div>}
      {erreur && <div className="message erreur">⚠️ {erreur}</div>}

      <h3 className="carte-titre">📝 Informations de l’étudiant</h3>

      <div className="form-grid">
        <div>
          <label>Nom *</label>
          <input
            name="nom"
            placeholder="Ex : Alami"
            value={formulaire.nom}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Prénom *</label>
          <input
            name="prenom"
            placeholder="Ex : Ahmed"
            value={formulaire.prenom}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Âge *</label>
          <input
            type="number"
            name="age"
            placeholder="Ex : 20"
            value={formulaire.age}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Filière *</label>
          <select name="filiere" value={formulaire.filiere} onChange={handleChange}>
            <option value="">Sélectionner une filière</option>
            <option value="DAI">DAI</option>
            <option value="DS">DS</option>
          </select>
        </div>
        <div className="pleine-largeur">
          <label>Email</label>
          <div className="champ-icone">
            <span>✉️</span>
            <input
              type="email"
              name="email"
              placeholder="etudiant@exemple.ma"
              value={formulaire.email}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="btn btn-vert">
          + Ajouter l’étudiant
        </button>
        <button type="button" className="btn btn-gris" onClick={reinitialiser}>
          🔄 Réinitialiser
        </button>
      </div>
    </form>
  );
}

export default FormulaireEtudiant;
