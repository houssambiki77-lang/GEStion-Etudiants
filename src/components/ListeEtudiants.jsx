import { useState } from "react";

function ListeEtudiants({ etudiants, supprimerEtudiant, allerNouveau }) {
  const [recherche, setRecherche] = useState("");
  const [filiereChoisie, setFiliereChoisie] = useState("Toutes");

  const texte = recherche.trim().toLowerCase();

  const etudiantsAffiches = etudiants
    .filter(
      (e) =>
        e.nom.toLowerCase().includes(texte) ||
        e.prenom.toLowerCase().includes(texte)
    )
    .filter((e) => filiereChoisie === "Toutes" || e.filiere === filiereChoisie);

  return (
    <div className="carte">
      <div className="barre-outils">
        <div className="champ-icone recherche">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Rechercher par nom ou prénom..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <select
          className="select-filiere"
          value={filiereChoisie}
          onChange={(e) => setFiliereChoisie(e.target.value)}
        >
          <option value="Toutes">Filière : Toutes</option>
          <option value="DAI">Filière : DAI</option>
          <option value="DS">Filière : DS</option>
        </select>
        <button className="btn btn-bleu" onClick={allerNouveau}>
          + Nouvel étudiant
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Âge</th>
            <th>Filière</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {etudiantsAffiches.map((etudiant) => (
            <tr key={etudiant.id}>
              <td>
                <strong>#{etudiant.id}</strong>
              </td>
              <td>{etudiant.nom}</td>
              <td>{etudiant.prenom}</td>
              <td>{etudiant.age} ans</td>
              <td>
                <span className={etudiant.filiere === "DAI" ? "badge badge-dai" : "badge badge-ds"}>
                  {etudiant.filiere}
                </span>
              </td>
              <td>
                <span className="icone-action">👁️</span>
                <span className="icone-action">✏️</span>
                <button
                  className="btn-icone"
                  title="Supprimer"
                  onClick={() => supprimerEtudiant(etudiant.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pied-table">
        <span>
          Affichage de {etudiantsAffiches.length} étudiants sur {etudiants.length}
        </span>
        <span className="pagination">
          <strong>1</strong> 2 ›
        </span>
      </div>
    </div>
  );
}

export default ListeEtudiants;
