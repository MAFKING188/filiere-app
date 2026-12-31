import { Link } from "react-router";
import { filiere } from "../data/filiere";
function Presentation() {
 return (
 <section>
 <h1 className="mb-3">{filiere.nom}</h1>
 <p className="fs-5 mb-4">{filiere.description}</p>
 <Link className="btn btn-brun me-2 mb-2" to="/modules">Voir les modules</Link>
 <Link className="btn btn-outline-light mb-2" to="/contact">
 Contacter la filière
 </Link>
 </section>
 );
}
export default Presentation;