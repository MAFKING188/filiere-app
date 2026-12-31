import TitrePage from "../components/TitrePage";
import { activites } from "../data/filiere";

export default function Activites() {
  return (
    <>
      <TitrePage
        titre="Activités"
        sousTitre="Événements et temps forts de l'année universitaire."
      />
      <div className="container py-4">
        <div className="row g-4">
          {activites.map((a) => (
            <article key={a.id} className="col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <span className="badge bg-brun mb-2">{a.type}</span>
                  <p className="date mb-2">{a.date}</p>
                  <h3 className="h5 card-title mb-2">{a.titre}</h3>
                  <p className="card-text mb-3">{a.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
