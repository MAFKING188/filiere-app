// Toutes les informations de la filière sont ici.
// Remplacez les exemples par les vraies informations de VOTRE filière.
export const filiere = {
 sigle: "IRISI",
 nom: "Ingénierie des Réseaux Informatiques et Systèmes d'Information",
 etablissement: "Faculté des Sciences et Techniques de Marrakech",
 annee: "2026-2027",
 description:
 "La filière forme des ingénieurs capables de développer des applications, " +
 "d'administrer des réseaux et de protéger les systèmes d'information.",
 adresse: "Av. Abdelkarim Elkhattabi, B.P. 549, Guéliz, Marrakech",
 telephone: "05 24 43 34 04",
 email: "filiere@exemple.ma",
};
export const modules = [
 { id: 1, nom: "Développement Web Front End", semestre: "S1", heures: 48,
 description: "HTML, CSS, JavaScript, Bootstrap et React." },
 { id: 2, nom: "Réseaux informatiques", semestre: "S1", heures: 50,
 description: "Modèle OSI, adressage IP et routage." },
 { id: 3, nom: "Bases de données", semestre: "S1", heures: 46,
 description: "Modélisation, SQL et normalisation." },
 { id: 4, nom: "Programmation orientée objet", semestre: "S2", heures: 50,
 description: "Classes, héritage et interfaces." },
 { id: 5, nom: "Systèmes d'exploitation", semestre: "S2", heures: 44,
 description: "Processus, mémoire et scripts Linux." },
 { id: 6, nom: "Sécurité informatique", semestre: "S2", heures: 42,
 description: "Menaces, chiffrement et bonnes pratiques." },
 { id: 7, nom: "Génie logiciel", semestre: "S3", heures: 48,
 description: "Cycle de développement, tests et qualité." },
 { id: 8, nom: "Administration réseau", semestre: "S3", heures: 52,
 description: "Serveurs, virtualisation et services réseau." },
];
export const creneaux = ["08h30 - 10h15", "10h30 - 12h15", "14h30 - 16h15"];
// Une séance par créneau ; "" signifie que le créneau est libre.
export const emploiDuTemps = [
 { jour: "Lundi", seances: ["Web Front End", "Réseaux", ""] },
 { jour: "Mardi", seances: ["Bases de données", "", "TP Web"] },
 { jour: "Mercredi", seances: ["Réseaux", "TP Réseaux", ""] },
 { jour: "Jeudi", seances: ["", "Anglais", "TP Bases de données"] },
 { jour: "Vendredi", seances: ["Projet", "Projet", ""] },
];
export const clubs = [
 { id: 1, nom: "Club Informatique", icone: "bi-laptop",
 description: "Ateliers de programmation et entraide.", reunion: "Mercredi 16h30" },
 { id: 2, nom: "Club Robotique", icone: "bi-robot",
 description: "Construction de robots et compétitions.", reunion: "Jeudi 16h30" },
 { id: 3, nom: "Club Culturel", icone: "bi-music-note-beamed",
 description: "Musique, théâtre et sorties.", reunion: "Vendredi 16h30" },
];
export const activites = [
 { id: 1, titre: "Journée d'intégration", date: "Octobre 2026", type: "Vie étudiante",
 description: "Accueil des nouveaux étudiants et présentation des clubs." },
 { id: 2, titre: "Hackathon de la filière", date: "Février 2027", type: "Compétition",
 description: "24 heures pour réaliser une application en équipe." },
 { id: 3, titre: "Visite d'entreprise", date: "Avril 2027", type: "Professionnel",
 description: "Rencontre avec des ingénieurs et découverte des métiers." },
 { id: 4, titre: "Conférence cybersécurité", date: "Mai 2027", type: "Conférence",
 description: "Intervention d'un expert sur les menaces actuelles et la protection des données." },
];