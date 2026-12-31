import { Link } from "react-router";
import TitrePage from "../components/TitrePage";
function PageIntrouvable() {
 return (
 <>
 <TitrePage titre="Page introuvable"
 sousTitre="Cette adresse ne correspond à aucune page du site." />
 <div className="container py-5">
 <Link className="btn btn-brun" to="/">Revenir à l'accueil</Link>
 </div>
 </>
 );
}
export default PageIntrouvable;