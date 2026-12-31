import { Link } from "react-router";
import { filiere } from "../data/filiere";
function Entete() {
 return (
 <header className="container py-3">
 <Link to="/" className="d-flex align-items-center text-decoration-none">
 <img className="logo me-3" src="/logo.png" alt="Université Cadi Ayyad" />
 <span className="border-start ps-3 text-body">
 <span className="d-block">{filiere.etablissement}</span>
 <strong className="d-block fs-4">Filière {filiere.sigle}</strong>
 </span>
 </Link>
 </header>
 );
}
export default Entete;