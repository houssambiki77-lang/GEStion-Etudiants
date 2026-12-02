import { createContext, useEffect, useState } from "react";
import { api, clearToken, getToken, setToken } from "../api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);
  const [chargement, setChargement] = useState(Boolean(getToken()));

  // Si un token existe déjà (page rafraîchie), on récupère l'utilisateur
  useEffect(() => {
    if (!getToken()) return;
    api
      .moi()
      .then(setUtilisateur)
      .catch(() => clearToken())
      .finally(() => setChargement(false));
  }, []);

  // Token expiré => retour à la page de connexion
  useEffect(() => {
    const surExpiration = () => setUtilisateur(null);
    window.addEventListener("session-expiree", surExpiration);
    return () => window.removeEventListener("session-expiree", surExpiration);
  }, []);

  // Lance une erreur si email / mot de passe incorrect
  const login = async (email, motDePasse) => {
    const { token, utilisateur } = await api.login(email, motDePasse);
    setToken(token);
    setUtilisateur(utilisateur);
  };

  const logout = () => {
    clearToken();
    setUtilisateur(null);
  };

  const modifierUtilisateur = async (infos) => {
    const misAJour = await api.modifierMoi(infos);
    setUtilisateur(misAJour);
  };

  return (
    <AuthContext.Provider
      value={{ utilisateur, chargement, login, logout, modifierUtilisateur }}>
      {children}
    </AuthContext.Provider>
  );
}
