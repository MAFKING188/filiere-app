import { useState } from "react";
import TitrePage from "../components/TitrePage";
import ModuleLigne from "../components/ModuleLigne";
import { modules } from "../data/filiere";

export default function Modules() {
  const [recherche, setRecherche] = useState("");
  const [semestre, setSemestre] = useState("Tous");

  const semestres = ["Tous", ...new Set(modules.map((m) => m.semestre))];

  const resultat = modules.filter((m) => {
    const bonNom = m.nom.toLowerCase().includes(recherche.toLowerCase());
    const bonSemestre = semestre === "Tous" || m.semestre === semestre;
    return bonNom && bonSemestre;
  });

  return (
    <>
      <TitrePage
        titre="Modules"
        sousTitre="Programme de l'année universitaire"
      />
      <div className="container py-5">
        <div className="row g-3 mb-4 align-items-end">
          <div className="col-md-6">
            <label className="form-label" htmlFor="recherche">
              Rechercher un module
            </label>
            <input
              className="form-control"
              id="recherche"
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="semestre">
              Semestre
            </label>
            <select
              className="form-select"
              id="semestre"
              value={semestre}
              onChange={(e) => setSemestre(e.target.value)}
            >
              {semestres.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <p className="col-md-3 mb-2 text-md-end">
            {resultat.length} module(s) sur {modules.length}
          </p>
        </div>

        <table className="table tableau align-middle">
          <thead>
            <tr>
              <th>Module</th>
              <th>Semestre</th>
              <th>Volume horaire</th>
            </tr>
          </thead>
          <tbody>
            {resultat.map((m) => (
              <ModuleLigne key={m.id} module={m} />
            ))}
          </tbody>
        </table>
        {resultat.length === 0 && (
          <p>Aucun module trouvé. Essayez un autre nom ou un autre semestre.</p>
        )}
      </div>
    </>
  );
}
