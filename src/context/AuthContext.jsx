import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);

  const login = (email, motDePasse) => {
    if (email === "admin@est.ma" && motDePasse === "admin123") {
      setUtilisateur({ nom: "Administrateur", email, role: "Administrateur" });
      return true;
    }
    return false;
  };

  const logout = () => setUtilisateur(null);
  const modifierUtilisateur = (infos) => setUtilisateur(infos);

  return (
    <AuthContext.Provider
      value={{ utilisateur, login, logout, modifierUtilisateur }}>
      {children}
    </AuthContext.Provider>
  );
}
