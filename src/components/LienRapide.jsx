import { Link } from "react-router";
function LienRapide({ icone, texte, nombre, lien }) {
 return (
 <Link to={lien}
 className="list-group-item list-group-item-action d-flex py-3">
 <i className={`bi ${icone} me-3`}></i>
 <span className="flex-grow-1">{texte}</span>
 <strong>{nombre}</strong>
 </Link>
 );
}
export default LienRapide;