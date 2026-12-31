import { useState } from "react";
import TitrePage from "../components/TitrePage";
import { filiere } from "../data/filiere";
const formulaireVide = { nom: "", email: "", message: "" };
function Contact() {
 const [form, setForm] = useState(formulaireVide);
 const [erreur, setErreur] = useState("");
 const [envoyeA, setEnvoyeA] = useState("");
 function modifier(e) {
 // On copie l'ancien objet et on change seulement le champ modifié
 setForm({ ...form, [e.target.name]: e.target.value });
 }
 function envoyer(e) {
 e.preventDefault(); // pas de rechargement
 if (form.nom.trim() === "" || form.message.trim().length < 10) {
 setErreur("Écrivez votre nom et un message de 10 caractères minimum.");
 setEnvoyeA("");
 return;
 }
 setErreur("");
 setEnvoyeA(form.nom);
 setForm(formulaireVide);
 }
 return (
 <>
 <TitrePage titre="Contact" sousTitre="Une question sur la filière ?" />
 <div className="container py-5">
 <div className="row gy-5 gx-lg-5">
 <form className="col-lg-7" onSubmit={envoyer}>
 <label className="form-label" htmlFor="nom">Nom</label>
 <input className="form-control mb-3" id="nom" name="nom"
 value={form.nom} onChange={modifier} />
 <label className="form-label" htmlFor="email">E-mail</label>
 <input className="form-control mb-3" id="email" name="email" type="email"
 required value={form.email} onChange={modifier} />
 <label className="form-label" htmlFor="message">Message</label>
 <textarea className="form-control mb-3" id="message" name="message"
 rows="5" value={form.message} onChange={modifier} />
 {erreur && <p className="alert alert-danger">{erreur}</p>}
 {envoyeA && (
 <p className="alert alert-success">Merci {envoyeA}, formulaire valide.</p>
 )}
 <button className="btn btn-brun">Envoyer le message</button>
 </form>
 <address className="col-lg-5">
 <h2 className="h5">{filiere.etablissement}</h2>
 <p>{filiere.adresse}</p>
 <p className="mb-1">Téléphone : {filiere.telephone}</p>
 <p>E-mail : {filiere.email}</p>
 </address>
 </div>
 </div>
 </>
 );
}
export default Contact;