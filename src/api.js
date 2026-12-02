// Tous les appels vers le backend Express (/api/...)
const BASE = import.meta.env.VITE_API_URL || "/api";
const CLE_TOKEN = "gestetud_token";

export const getToken = () => localStorage.getItem(CLE_TOKEN);
export const setToken = (t) => localStorage.setItem(CLE_TOKEN, t);
export const clearToken = () => localStorage.removeItem(CLE_TOKEN);

async function requete(chemin, { method = "GET", body } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(BASE + chemin, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Impossible de contacter le serveur");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && chemin !== "/auth/login") {
      clearToken();
      window.dispatchEvent(new Event("session-expiree"));
    }
    throw new Error(data.message || "Erreur serveur");
  }
  return data;
}

export const api = {
  login: (email, motDePasse) =>
    requete("/auth/login", { method: "POST", body: { email, motDePasse } }),
  moi: () => requete("/auth/me"),
  modifierMoi: (infos) => requete("/auth/me", { method: "PUT", body: infos }),

  listerEtudiants: () => requete("/etudiants"),
  ajouterEtudiant: (e) => requete("/etudiants", { method: "POST", body: e }),
  supprimerEtudiant: (id) => requete(`/etudiants/${id}`, { method: "DELETE" }),
};
