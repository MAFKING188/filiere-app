import { Link } from "react-router";
import { filiere } from "../data/filiere";
function Footer() {
 return (
 <footer className="pied mt-auto pt-5 pb-4">
 <div className="container">
 <div className="row g-4">
 <div className="col-md-5">
 <h2 className="h5">{filiere.etablissement}</h2>
 <p className="mb-0">{filiere.nom} ({filiere.sigle})</p>
 </div>
 <div className="col-md-4">
 <h2 className="h5">Adresse</h2>
 <p className="mb-0">{filiere.adresse}</p>
 </div>
 <div className="col-md-3">
 <h2 className="h5">Contact</h2>
 <p className="mb-0">{filiere.telephone}</p>
 <Link to="/contact">Écrire à la filière</Link>
 </div>
 </div>
 <p className="border-top border-secondary mt-4 pt-3 mb-0">
 Année universitaire {filiere.annee}
 </p>
 </div>
 </footer>
 );
}
export default Footer;