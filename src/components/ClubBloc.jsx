import { useState } from "react";
function ClubBloc({ club }) {
 const [inscrit, setInscrit] = useState(false);
 return (
 <article className="border-top py-4 row g-3 align-items-center">
 <div className="col-md-6">
 <h2 className="h5 mb-1">
 <i className={`bi ${club.icone} me-2`}></i>{club.nom}
 </h2>
 <p className="mb-0">{club.description}</p>
 </div>
 <p className="col-md-3 mb-0">Réunion : {club.reunion}</p>
 <div className="col-md-3 text-md-end">
 <button type="button" aria-pressed={inscrit}
 className={inscrit ? "btn btn-success" : "btn btn-brun"}
 onClick={() => setInscrit(!inscrit)}>
 {inscrit ? "Vous êtes inscrit" : "Rejoindre le club"}
 </button>
 </div>
 </article>
 );
}
export default ClubBloc;