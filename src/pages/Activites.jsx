import TitrePage from "../components/TitrePage";
import ActiviteLigne from "../components/ActiviteLigne";
import { activites } from "../data/filiere";

export default function Activites() {
  return (
    <>
      <TitrePage
        titre="Activités"
        sousTitre="Événements et temps forts de l'année universitaire."
      />
      <div className="container py-5">
        {activites.map((a) => (
          <ActiviteLigne key={a.id} activite={a} />
        ))}
      </div>
    </>
  );
}
