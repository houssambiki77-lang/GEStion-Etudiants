import { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { etudiantsInitiaux } from "./data/etudiants";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const { utilisateur } = useContext(AuthContext);
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  const ajouterEtudiant = (etudiant) => {
    const nouvelId = etudiants.reduce((max, e) => Math.max(max, e.id), 0) + 1;
    const nouvelEtudiant = { ...etudiant, id: nouvelId };
    setEtudiants([...etudiants, nouvelEtudiant]);
  };

  const supprimerEtudiant = (id) => {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  };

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
