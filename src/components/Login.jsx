import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/logo-est.png";

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(email, motDePasse);
    if (!ok) {
      setErreur("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-logo">
          <img src={logo} alt="École Supérieure de Technologie - Laâyoune" />
        </div>
        <h1>
          Application de gestion
          <br />
          des étudiants
        </h1>
        <p>Consultez, ajoutez et analysez les données de vos étudiants en quelques clics.</p>
        <div className="pills">
          <span className="pill">⚛️ React.js</span>
          <span className="pill">🔐 Authentification</span>
          <span className="pill">📊 Statistiques</span>
        </div>
      </div>

      <div className="login-right">
        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <h2>Bienvenue 👋</h2>
          <p className="login-sous-titre">
            Connectez-vous pour accéder au tableau de bord
          </p>

          {erreur && <div className="message erreur">⚠️ {erreur}</div>}

          <label>Adresse email</label>
          <div className="champ-icone">
            <span>✉️</span>
            <input
              type="email"
              placeholder="admin@est.ma"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Mot de passe</label>
          <div className="champ-icone">
            <span>🔒</span>
            <input
              type="password"
              placeholder="••••••••"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-bleu btn-plein">
            Se connecter →
          </button>

          <div className="compte-test">
            Compte de test : <strong>admin@est.ma</strong> /{" "}
            <strong>admin123</strong>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
