import { useState } from "react";
import { NavLink } from "react-router";
const liens = [
 { chemin: "/", texte: "Accueil" },
 { chemin: "/modules", texte: "Modules" },
 { chemin: "/emploi", texte: "Emploi du temps" },
 { chemin: "/activites", texte: "Activités" },
 { chemin: "/clubs", texte: "Clubs" },
 { chemin: "/contact", texte: "Contact" },
];
function Navbar() {
 const [ouvert, setOuvert] = useState(false); // menu sur téléphone
 return (
 <nav className="navbar navbar-expand-lg navbar-dark menu p-0">
 <div className="container">
 <button className="navbar-toggler my-2" type="button"
 aria-label="Ouvrir le menu" aria-expanded={ouvert}
 onClick={() => setOuvert(!ouvert)}>
 <span className="navbar-toggler-icon"></span>
 </button>
 <div className={`collapse navbar-collapse ${ouvert ? "show" : ""}`}>
 <ul className="navbar-nav">
 {liens.map((lien) => (
 <li className="nav-item" key={lien.chemin}>
 <NavLink className="nav-link" to={lien.chemin}
 onClick={() => setOuvert(false)}>
 {lien.texte}
 </NavLink>
 </li>
 ))}
 </ul>
 </div>
 </div>
 </nav>
 );
}
export default Navbar;