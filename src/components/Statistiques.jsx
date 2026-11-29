function Statistiques({ etudiants }) {
  const total = etudiants.length;
  const ages = etudiants.map((e) => e.age);

  const ageMoyen =
    total === 0
      ? "0"
      : (ages.reduce((somme, a) => somme + a, 0) / total)
          .toFixed(1)
          .replace(".", ",");
  const ageMin = total === 0 ? 0 : Math.min(...ages);
  const ageMax = total === 0 ? 0 : Math.max(...ages);

  const filieres = [
    { nom: "DAI", couleur: "#2563eb" },
    { nom: "DS", couleur: "#7c3aed" },
  ];

  const parFiliere = filieres.map((f) => {
    const nombre = etudiants.filter((e) => e.filiere === f.nom).length;
    const pourcentage = total === 0 ? 0 : (nombre / total) * 100;
    return { ...f, nombre, pourcentage };
  });
  const maxFiliere = Math.max(1, ...parFiliere.map((f) => f.nombre));

  const pourcentageDAI = parFiliere[0].pourcentage;
  const donut =
    total === 0
      ? "#e2e8f0"
      : `conic-gradient(#2563eb 0 ${pourcentageDAI}%, #7c3aed ${pourcentageDAI}% 100%)`;

  const agesDistincts = [...new Set(ages)].sort((a, b) => a - b);
  const parAge = agesDistincts.map((age) => ({
    age,
    nombre: etudiants.filter((e) => e.age === age).length,
  }));
  const maxAge = Math.max(1, ...parAge.map((a) => a.nombre));

  const cartes = [
    { icone: "👥", couleur: "bleu", valeur: total, libelle: "Total" },
    { icone: "🎂", couleur: "vert", valeur: ageMoyen, libelle: "Âge moyen" },
    { icone: "⬆️", couleur: "orange", valeur: ageMax, libelle: "Âge maximum" },
    { icone: "⬇️", couleur: "violet", valeur: ageMin, libelle: "Âge minimum" },
  ];

  return (
    <div>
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

      <div className="stats-deux">
        <div className="carte">
          <h3 className="carte-titre">🎓 Répartition par filière</h3>
          <div className="donut-zone">
            <div className="donut" style={{ background: donut }}>
              <div className="donut-centre">{total}</div>
            </div>
            <ul className="legende">
              {parFiliere.map((f) => (
                <li key={f.nom}>
                  <span className="point" style={{ background: f.couleur }}></span>
                  {f.nom} — {f.nombre} (
                  {String(Number(f.pourcentage.toFixed(1))).replace(".", ",")} %)
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="carte">
          <h3 className="carte-titre">📊 Nombre d’étudiants par filière</h3>
          {parFiliere.map((f) => (
            <div key={f.nom} className="hbar-ligne">
              <strong className="hbar-nom">{f.nom}</strong>
              <div className="hbar-fond">
                <div
                  className="hbar"
                  style={{
                    width: (f.nombre / maxFiliere) * 100 + "%",
                    background: f.couleur,
                  }}
                >
                  {f.nombre}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carte">
        <h3 className="carte-titre">🎂 Répartition par âge</h3>
        <div className="histogramme">
          {parAge.map((a) => (
            <div key={a.age} className="histo-col">
              <div className="histo-zone">
                <div
                  className="histo-barre"
                  style={{ height: (a.nombre / maxAge) * 100 + "%" }}
                ></div>
              </div>
              <div className="histo-label">
                {a.age} ans <span>({a.nombre})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Statistiques;
