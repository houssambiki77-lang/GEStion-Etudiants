import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { api } from "./api";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const { utilisateur, chargement } = useContext(AuthContext);
  const [etudiants, setEtudiants] = useState([]);
  const connecte = utilisateur !== null;

  // Charge les étudiants depuis MongoDB dès que l'utilisateur est connecté
  useEffect(() => {
    if (!connecte) {
      setEtudiants([]);
      return;
    }
    api
      .listerEtudiants()
      .then(setEtudiants)
      .catch((err) => alert(err.message));
  }, [connecte]);

  const ajouterEtudiant = async (etudiant) => {
    const cree = await api.ajouterEtudiant(etudiant);
    setEtudiants((liste) => [...liste, cree]);
  };

  const supprimerEtudiant = async (id) => {
    try {
      await api.supprimerEtudiant(id);
      setEtudiants((liste) => liste.filter((e) => e.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (chargement) return null;

  if (utilisateur === null) {
    return <Login />;
  }

  return (
    <Dashboard
      etudiants={etudiants}
      ajouterEtudiant={ajouterEtudiant}
      supprimerEtudiant={supprimerEtudiant}
    />
  );
}

export default App;
