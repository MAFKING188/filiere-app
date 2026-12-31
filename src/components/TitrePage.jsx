import { Link } from "react-router";
function TitrePage({ titre, sousTitre }) {
 return (
 <div className="titre-page py-4">
 <div className="container">
 <nav aria-label="Fil d'Ariane">
 <ol className="breadcrumb mb-2">
 <li className="breadcrumb-item"><Link to="/">Accueil</Link></li>
 <li className="breadcrumb-item active" aria-current="page">{titre}</li>
 </ol>
 </nav>
 <h1 className="h2 mb-1">{titre}</h1>
 <p className="mb-0">{sousTitre}</p>
 </div>
 </div>
 );
}
export default TitrePage;