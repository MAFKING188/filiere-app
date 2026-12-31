import TitrePage from "../components/TitrePage";
import { creneaux, emploiDuTemps } from "../data/filiere";
// Choisit la classe CSS selon le type de séance
function typeSeance(seance) {
 if (seance === "") return "libre";
 return seance.startsWith("TP") ? "tp" : "cours";
}
function EmploiDuTemps() {
 return (
 <>
 <TitrePage titre="Emploi du temps"
 sousTitre="Les travaux pratiques sont sur fond coloré" />
 <div className="container py-5 table-responsive">
 <table className="table table-bordered tableau">
 <thead>
 <tr>
 <th>Jour</th>
 {creneaux.map((c) => <th key={c}>{c}</th>)}
 </tr>
 </thead>
 <tbody>
 {emploiDuTemps.map((ligne) => (
 <tr key={ligne.jour}>
 <th>{ligne.jour}</th>
 {ligne.seances.map((seance, i) => (
 <td key={creneaux[i]} className={typeSeance(seance)}>
 {seance === "" ? "Libre" : seance}
 </td>
 ))}
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </>
 );
}
export default EmploiDuTemps;