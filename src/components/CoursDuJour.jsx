import { Link } from "react-router";
import { creneaux, emploiDuTemps } from "../data/filiere";
// Le jour est lu une seule fois, au chargement. Exemple : "lundi"
const aujourdhui = new Date().toLocaleDateString("fr-FR", { weekday: "long" });
function CoursDuJour() {
 const ligne = emploiDuTemps.find((l) => l.jour.toLowerCase() === aujourdhui);
 return (
 <section className="bg-white text-body p-4">
 <h2 className="h5 mb-3">Cours de ce {aujourdhui}</h2>
 {ligne ? (
 <ul className="list-group list-group-flush mb-3">
 {ligne.seances.map((seance, i) => (
 <li className="list-group-item d-flex px-0" key={creneaux[i]}>
 <span className="w-50">{creneaux[i]}</span>
 <strong>{seance === "" ? "Libre" : seance}</strong>
 </li>
 ))}
 </ul>
 ) : (
 <p>Pas de cours aujourd'hui.</p>
 )}
 <Link to="/emploi">Emploi du temps de la semaine</Link>
 </section>
 );
}
export default CoursDuJour;