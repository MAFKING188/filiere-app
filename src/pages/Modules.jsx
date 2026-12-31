import TitrePage from "../components/TitrePage";
import { modules } from "../data/filiere";

export default function Modules() {
  return (
    <>
      <TitrePage
        titre="Modules"
        sousTitre="Liste des modules enseignés dans la filière."
      />
      <div className="container py-4">
        <table className="tableau table table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Module</th>
              <th>Semestre</th>
              <th>Horaire</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.nom}</td>
                <td>{m.semestre}</td>
                <td>{m.heures} h</td>
                <td>{m.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
