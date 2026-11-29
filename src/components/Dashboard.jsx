import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Profil from "./Profil";
import ListeEtudiants from "./ListeEtudiants";
import FormulaireEtudiant from "./FormulaireEtudiant";
import Statistiques from "./Statistiques";

const menu = [
  { cle: "accueil", icone: "🏠", libelle: "Dashboard", titre: "Tableau de bord", sousTitre: "Bienvenue, voici un résumé de votre application" },
  { cle: "profil", icone: "👤", libelle: "Profil", titre: "Mon profil", sousTitre: "Informations de l’utilisateur connecté" },
  { cle: "consultation", icone: "📋", libelle: "Consultation", titre: "Liste des étudiants", sousTitre: "Rechercher, filtrer et gérer les étudiants" },
  { cle: "nouveau", icone: "➕", libelle: "Nouvel étudiant", titre: "Ajouter un étudiant", sousTitre: "Remplissez le formulaire puis validez" },
  { cle: "stats", icone: "📊", libelle: "Statistiques", titre: "Statistiques", sousTitre: "Analyse des données des étudiants" },
];

function Dashboard({ etudiants, ajouterEtudiant, supprimerEtudiant }) {
  const { utilisateur, logout } = useContext(AuthContext);
  const [page, setPage] = useState("accueil");

  const pageActive = menu.find((m) => m.cle === page);
  const initiales = utilisateur.nom.slice(0, 2).toUpperCase();

  const total = etudiants.length;
  const nbDAI = etudiants.filter((e) => e.filiere === "DAI").length;
  const nbDS = etudiants.filter((e) => e.filiere === "DS").length;
  const ageMoyen =
    total === 0
      ? "0"
      : (etudiants.reduce((somme, e) => somme + e.age, 0) / total)
          .toFixed(1)
          .replace(".", ",");
  const derniers = etudiants.slice(-4).reverse();

  const cartes = [
    { icone: "👥", couleur: "bleu", valeur: total, libelle: "Total étudiants" },
    { icone: "💻", couleur: "vert", valeur: nbDAI, libelle: "Filière DAI" },
    { icone: "📈", couleur: "violet", valeur: nbDS, libelle: "Filière DS" },
    { icone: "🎂", couleur: "orange", valeur: ageMoyen, libelle: "Âge moyen" },
  ];

  const accueil = (
    <div>
      <div className="banniere">
        <div>
          <h2>Bonjour, {utilisateur.nom} 👋</h2>
          <p>Vous avez {total} étudiants enregistrés cette année.</p>
        </div>
        <div className="banniere-boutons">
          <button className="btn btn-blanc" onClick={() => setPage("nouveau")}>
            + Nouvel étudiant
          </button>
          <button className="btn btn-translucide" onClick={() => setPage("consultation")}>
            📋 Consulter
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {cartes.map((c) => (
          <div key={c.libelle} className="stat-card">
            <div className={"stat-icone " + c.couleur}>{c.icone}</div>
            <div>
              <div className="stat-valeur">{c.valeur}</div>
              <div className="stat-libelle">{c.libelle}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="carte">
        <h3 className="carte-titre">🕒 Derniers étudiants ajoutés</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Étudiant</th>
              <th>Âge</th>
              <th>Filière</th>
            </tr>
          </thead>
          <tbody>
            {derniers.map((e) => (
              <tr key={e.id}>
                <td>
                  {e.nom} {e.prenom}
                </td>
                <td>{e.age} ans</td>
                <td>
                  <span className={e.filiere === "DAI" ? "badge badge-dai" : "badge badge-ds"}>
                    {e.filiere}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icone">🎓</div>
          <div>
            <div className="sidebar-logo-nom">GestEtud</div>
            <div className="sidebar-logo-sous">EST Laâyoune</div>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menu.map((item) => (
            <button
              key={item.cle}
              className={page === item.cle ? "menu-item actif" : "menu-item"}
              onClick={() => setPage(item.cle)}
            >
              <span>{item.icone}</span> {item.libelle}
            </button>
          ))}
        </nav>

        <button className="deconnexion" onClick={logout}>
          <span>🚪</span> Déconnexion
        </button>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>{pageActive.titre}</h1>
            <p>{pageActive.sousTitre}</p>
          </div>
          <div className="user-pill">
            <span className="avatar avatar-petit">{initiales}</span>
            <strong>{utilisateur.prenom || "Admin"}</strong>
          </div>
        </header>

        {page === "accueil" && accueil}
        {page === "profil" && <Profil />}
        {page === "consultation" && (
          <ListeEtudiants
            etudiants={etudiants}
            supprimerEtudiant={supprimerEtudiant}
            allerNouveau={() => setPage("nouveau")}
          />
        )}
        {page === "nouveau" && (
          <FormulaireEtudiant ajouterEtudiant={ajouterEtudiant} />
        )}
        {page === "stats" && <Statistiques etudiants={etudiants} />}
      </main>
    </div>
  );
}

export default Dashboard;
