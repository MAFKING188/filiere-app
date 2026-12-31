import Presentation from "../components/Presentation";
import CoursDuJour from "../components/CoursDuJour";
import LienRapide from "../components/LienRapide";
import { modules, clubs, activites } from "../data/filiere";
function Accueil() {
 return (
 <>
 <div className="presentation py-5">
 <div className="container">
 <div className="row gy-5 gx-lg-5 align-items-center">
 <div className="col-lg-7"><Presentation /></div>
 <div className="col-lg-5"><CoursDuJour /></div>
 </div>
 </div>
 </div>
 <div className="container py-5">
 <div className="row gy-5 gx-lg-5">
 <section className="col-lg-7">
 <h2 className="h4 mb-3">Activités de l'année</h2>
 {activites.map((a) => (
 <article className="border-top py-3" key={a.id}>
 <p className="date mb-1">{a.date}</p>
 <h3 className="h5 mb-1">{a.titre}</h3>
 <p className="mb-0">{a.description}</p>
 </article>
 ))}
 </section>
 <section className="col-lg-5">
 <h2 className="h4 mb-3">Accès rapide</h2>
 <div className="list-group rounded-0">
 <LienRapide icone="bi-book" texte="Modules"
 nombre={modules.length} lien="/modules" />
 <LienRapide icone="bi-calendar-event" texte="Activités"
 nombre={activites.length} lien="/activites" />
 <LienRapide icone="bi-people" texte="Clubs"
 nombre={clubs.length} lien="/clubs" />
 <LienRapide icone="bi-clock" texte="Total heures"
 nombre={modules.reduce((t, m) => t + m.heures, 0)} lien="/modules" />
 </div>
 </section>
 </div>
 </div>
 </>
 );
}
export default Accueil;