// ===== Appli prise de masse =====
// Tout est stocké dans le téléphone (localStorage). Pas de serveur.

const REPAS_DEPART = [
  { id: "matin", nom: "Matin" },
  { id: "dix", nom: "10h" },
  { id: "midi", nom: "Midi" },
  { id: "gouter", nom: "Goûter" },
  { id: "soir", nom: "Soir" },
];
const CATEGORIES = ["Viandes/poissons", "Féculents", "Légumes", "Produits laitiers", "Boissons", "Snacks", "Autres"];

// ---------- 1. Données de départ ----------
// unite "g" ou "ml" : valeurs pour 100 g / 100 ml. unite "pièce" : valeurs pour 1 pièce.
const ALIMENTS_DEFAUT = [
  { id: "poulet", nom: "Poulet cru (Intermarché)", cat: "Viandes/poissons", unite: "g", kcal: 106, prot: 23 },
  { id: "steak", nom: "Steak haché 5% cru (Netto, 125 g)", cat: "Viandes/poissons", unite: "pièce", kcal: 161, prot: 27.5 },
  { id: "poischiches", nom: "Pois chiches cuits (Picard)", cat: "Féculents", unite: "g", kcal: 147, prot: 8.3 },
  { id: "lentillescuites", nom: "Lentilles cuites (Picard)", cat: "Féculents", unite: "g", kcal: 125, prot: 11 },
  { id: "palmier", nom: "Palmier (biscuit, ~8 g)", cat: "Snacks", unite: "pièce", kcal: 43, prot: 0.5 },
  { id: "fromageblanc0", nom: "Fromage blanc 0% (Intermarché)", cat: "Produits laitiers", unite: "g", kcal: 46, prot: 7.5 },
  { id: "thon", nom: "Thon barquette nature", cat: "Viandes/poissons", unite: "pièce", kcal: 65, prot: 15 },
  { id: "jambon", nom: "Jambon -25% sel (tranche)", cat: "Viandes/poissons", unite: "pièce", kcal: 37, prot: 7 },
  { id: "chorizo", nom: "Chorizo (tranche 5 g)", cat: "Viandes/poissons", unite: "pièce", kcal: 17.05, prot: 1.2 }, // 341/24 pour 100 g x 5 g
  { id: "patates", nom: "Patates crues", cat: "Féculents", unite: "g", kcal: 77, prot: 2 },
  { id: "riz", nom: "Riz cru", cat: "Féculents", unite: "g", kcal: 350, prot: 7 },
  { id: "pates", nom: "Pâtes crues", cat: "Féculents", unite: "g", kcal: 350, prot: 12 },
  { id: "lentilles", nom: "Lentilles crues", cat: "Féculents", unite: "g", kcal: 350, prot: 25 },
  { id: "baguette", nom: "Baguette entière", cat: "Féculents", unite: "pièce", kcal: 700, prot: 21 },
  { id: "pois", nom: "Petits pois", cat: "Légumes", unite: "g", kcal: 70, prot: 5 },
  { id: "carottes", nom: "Carottes en rondelles (Picard)", cat: "Légumes", unite: "g", kcal: 31, prot: 0.6 },
  { id: "fromageblanc", nom: "Fromage blanc entier", cat: "Produits laitiers", unite: "g", kcal: 75, prot: 8 },
  { id: "lait", nom: "Lait entier", cat: "Boissons", unite: "ml", kcal: 64, prot: 3.3 },
  { id: "jus", nom: "Jus multifruits", cat: "Boissons", unite: "ml", kcal: 45, prot: 0.5 },
  { id: "granola", nom: "Paquet de granola (4 biscuits)", cat: "Snacks", unite: "pièce", kcal: 300, prot: 4 },
  { id: "banane", nom: "Banane", cat: "Snacks", unite: "pièce", kcal: 90, prot: 1 },
  { id: "compote", nom: "Compote (100 g)", cat: "Snacks", unite: "pièce", kcal: 65, prot: 0.5 },
  { id: "huile", nom: "Huile d'olive (1 c. à soupe)", cat: "Autres", unite: "pièce", kcal: 90, prot: 0 },
  // Aliments courants (valeurs moyennes)
  { id: "oeuf", nom: "Œuf (1 moyen)", cat: "Viandes/poissons", unite: "pièce", kcal: 90, prot: 7.5, glu: 0.5, lip: 6.5 },
  { id: "dinde", nom: "Escalope de dinde crue", cat: "Viandes/poissons", unite: "g", kcal: 105, prot: 24, glu: 0, lip: 1.5 },
  { id: "saumon", nom: "Saumon cru", cat: "Viandes/poissons", unite: "g", kcal: 200, prot: 20, glu: 0, lip: 13 },
  { id: "rizcuit", nom: "Riz cuit", cat: "Féculents", unite: "g", kcal: 130, prot: 2.7, glu: 28, lip: 0.3 },
  { id: "flocons", nom: "Flocons d'avoine", cat: "Féculents", unite: "g", kcal: 370, prot: 13, glu: 60, lip: 7 },
  { id: "painmie", nom: "Pain de mie (1 tranche)", cat: "Féculents", unite: "pièce", kcal: 80, prot: 2.5, glu: 14, lip: 1.5 },
  { id: "yaourt", nom: "Yaourt nature (125 g)", cat: "Produits laitiers", unite: "pièce", kcal: 70, prot: 5, glu: 6, lip: 2.5 },
  { id: "skyr", nom: "Skyr nature", cat: "Produits laitiers", unite: "g", kcal: 63, prot: 11, glu: 4, lip: 0.2 },
  { id: "fromagerape", nom: "Fromage râpé", cat: "Produits laitiers", unite: "g", kcal: 380, prot: 26, glu: 1, lip: 30 },
  { id: "whey", nom: "Whey (1 dose de 30 g)", cat: "Boissons", unite: "pièce", kcal: 120, prot: 24, glu: 3, lip: 1.5 },
  { id: "pomme", nom: "Pomme (1 moyenne)", cat: "Snacks", unite: "pièce", kcal: 78, prot: 0.4, glu: 17, lip: 0.3 },
  { id: "orange", nom: "Orange (1 moyenne)", cat: "Snacks", unite: "pièce", kcal: 62, prot: 1.2, glu: 14, lip: 0.2 },
  { id: "amandes", nom: "Amandes", cat: "Snacks", unite: "g", kcal: 600, prot: 21, glu: 7, lip: 53 },
  { id: "cacahuete", nom: "Beurre de cacahuète", cat: "Snacks", unite: "g", kcal: 600, prot: 25, glu: 14, lip: 50 },
  { id: "chocolatnoir", nom: "Chocolat noir", cat: "Snacks", unite: "g", kcal: 550, prot: 7, glu: 45, lip: 38 },
  { id: "avocat", nom: "Avocat (1 moyen)", cat: "Légumes", unite: "pièce", kcal: 240, prot: 3, glu: 2, lip: 22 },  { id: "mangue", nom: "Mangue", cat: "Snacks", unite: "g", kcal: 60, prot: 0.8, glu: 14, lip: 0.4 },
  { id: "kiwi", nom: "Kiwi", cat: "Snacks", unite: "g", kcal: 61, prot: 1.1, glu: 14.7, lip: 0.5 },
  { id: "fraise", nom: "Fraises", cat: "Snacks", unite: "g", kcal: 32, prot: 0.7, glu: 7.7, lip: 0.3 },
  { id: "raisin", nom: "Raisin", cat: "Snacks", unite: "g", kcal: 69, prot: 0.7, glu: 18, lip: 0.2 },
  { id: "ananas", nom: "Ananas", cat: "Snacks", unite: "g", kcal: 50, prot: 0.5, glu: 13, lip: 0.1 },
  { id: "poire", nom: "Poire", cat: "Snacks", unite: "g", kcal: 57, prot: 0.4, glu: 15, lip: 0.1 },
  { id: "peche", nom: "Pêche", cat: "Snacks", unite: "g", kcal: 39, prot: 0.9, glu: 9.5, lip: 0.3 },
  { id: "melon", nom: "Melon", cat: "Snacks", unite: "g", kcal: 34, prot: 0.8, glu: 8, lip: 0.2 },
  { id: "pasteque", nom: "Pastèque", cat: "Snacks", unite: "g", kcal: 30, prot: 0.6, glu: 7.5, lip: 0.2 },
  { id: "cerise", nom: "Cerises", cat: "Snacks", unite: "g", kcal: 63, prot: 1, glu: 16, lip: 0.2 },
  { id: "framboise", nom: "Framboises", cat: "Snacks", unite: "g", kcal: 52, prot: 1.2, glu: 12, lip: 0.7 },
  { id: "myrtille", nom: "Myrtilles", cat: "Snacks", unite: "g", kcal: 57, prot: 0.7, glu: 14, lip: 0.3 },
  { id: "tomate", nom: "Tomate", cat: "Légumes", unite: "g", kcal: 18, prot: 0.9, glu: 3.9, lip: 0.2 },
  { id: "concombre", nom: "Concombre", cat: "Légumes", unite: "g", kcal: 15, prot: 0.7, glu: 3.6, lip: 0.1 },
  { id: "courgette", nom: "Courgette", cat: "Légumes", unite: "g", kcal: 17, prot: 1.2, glu: 3.1, lip: 0.3 },
  { id: "brocoli", nom: "Brocoli", cat: "Légumes", unite: "g", kcal: 34, prot: 2.8, glu: 7, lip: 0.4 },
  { id: "epinards", nom: "Épinards", cat: "Légumes", unite: "g", kcal: 23, prot: 2.9, glu: 3.6, lip: 0.4 },
  { id: "salade", nom: "Salade verte", cat: "Légumes", unite: "g", kcal: 15, prot: 1.4, glu: 2.9, lip: 0.2 },
  { id: "poivron", nom: "Poivron", cat: "Légumes", unite: "g", kcal: 31, prot: 1, glu: 6, lip: 0.3 },
  { id: "champignons", nom: "Champignons", cat: "Légumes", unite: "g", kcal: 22, prot: 3.1, glu: 3.3, lip: 0.3 },
  { id: "oignon", nom: "Oignon", cat: "Légumes", unite: "g", kcal: 40, prot: 1.1, glu: 9.3, lip: 0.1 },
  { id: "haricotsverts", nom: "Haricots verts", cat: "Légumes", unite: "g", kcal: 31, prot: 1.8, glu: 7, lip: 0.1 },
  { id: "aubergine", nom: "Aubergine", cat: "Légumes", unite: "g", kcal: 25, prot: 1, glu: 6, lip: 0.2 },
  { id: "chouxfleur", nom: "Chou-fleur", cat: "Légumes", unite: "g", kcal: 25, prot: 1.9, glu: 5, lip: 0.3 },
  { id: "patatedouce", nom: "Patate douce", cat: "Féculents", unite: "g", kcal: 86, prot: 1.6, glu: 20, lip: 0.1 },
  { id: "quinoa", nom: "Quinoa cuit", cat: "Féculents", unite: "g", kcal: 120, prot: 4.4, glu: 21, lip: 1.9 },
  { id: "paincomplet", nom: "Pain complet", cat: "Féculents", unite: "g", kcal: 250, prot: 9, glu: 45, lip: 3 },
  { id: "boeufhache", nom: "Bœuf haché 15% cru", cat: "Viandes/poissons", unite: "g", kcal: 215, prot: 17.4, glu: 0, lip: 15.5 },
  { id: "crevettes", nom: "Crevettes", cat: "Viandes/poissons", unite: "g", kcal: 85, prot: 18, glu: 0.2, lip: 1 },
  { id: "cabillaud", nom: "Cabillaud cru", cat: "Viandes/poissons", unite: "g", kcal: 82, prot: 18, glu: 0, lip: 0.7 },
  { id: "tofu", nom: "Tofu", cat: "Viandes/poissons", unite: "g", kcal: 120, prot: 13, glu: 2, lip: 7 },
  { id: "emmental", nom: "Emmental", cat: "Produits laitiers", unite: "g", kcal: 380, prot: 28, glu: 0.5, lip: 29 },
  { id: "mozzarella", nom: "Mozzarella", cat: "Produits laitiers", unite: "g", kcal: 250, prot: 18, glu: 1, lip: 19 },
  { id: "beurre", nom: "Beurre", cat: "Autres", unite: "g", kcal: 740, prot: 0.7, glu: 0.6, lip: 82 },
  { id: "miel", nom: "Miel", cat: "Autres", unite: "g", kcal: 300, prot: 0.3, glu: 80, lip: 0 },
];

const REPAS_DEFAUT = {
  matin: [["jus", 200], ["lait", 250]],
  dix: [["granola", 2]],
  midi: [["baguette", 1], ["thon", 1], ["jambon", 4]],
  gouter: [["granola", 1], ["fromageblanc", 150]],
  soir: [["poulet", 200], ["patates", 350], ["pois", 100], ["chorizo", 5], ["compote", 1], ["huile", 1]],
};

// ---------- 2. Sauvegarde ----------
let etat = JSON.parse(localStorage.getItem("masse") || "null");
if (!etat) {
  etat = { aliments: ALIMENTS_DEFAUT, jours: {}, poids: {}, modeles: [], usage: {} };
}
// Mise à jour : les nouveaux aliments ajoutés dans le code arrivent aussi sur le téléphone.
// On ne touche pas aux aliments que tu as déjà (tes modifications restent).
ALIMENTS_DEFAUT.forEach(a => {
  if (!etat.aliments.some(x => x.id === a.id)) etat.aliments.push(a);
});
function sauver() {
  localStorage.setItem("masse", JSON.stringify(etat));
}

// ---------- 2b. Profil et calculs automatiques ----------
// Les 3 modes : combien de calories on ajoute ou on retire par rapport au maintien
const MODES = {
  masse:    { nom: "Prise de masse", ecart: 400,  protParKg: 2.0 },
  maintien: { nom: "Maintien",       ecart: 0,    protParKg: 1.8 },
  seche:    { nom: "Sèche",          ecart: -400, protParKg: 2.2 },
};
// Niveau d'activité : multiplicateur sur le métabolisme de base
const ACTIVITES = {
  1.2:   "Sédentaire (peu de sport)",
  1.375: "Léger (1-3 séances / semaine)",
  1.55:  "Modéré (3-5 séances / semaine)",
  1.725: "Intense (6-7 séances / semaine)",
};
// Glucides et lipides (en g) des aliments de départ : [glucides, lipides], mêmes unités que les kcal
const GLU_LIP = {
  poulet: [0, 2], steak: [0, 5.5], poischiches: [18, 3], lentillescuites: [17, 1], palmier: [4.5, 2.5],
  fromageblanc0: [4, 0], thon: [0, 0.5], jambon: [0.3, 1.2], chorizo: [0.1, 1.4], patates: [17, 0.1],
  riz: [77, 0.7], pates: [71, 1.5], lentilles: [55, 1.5], baguette: [140, 4], pois: [11, 0.5],
  carottes: [6, 0.2], fromageblanc: [4, 3], lait: [4.7, 3.6], jus: [10.5, 0.1], granola: [45, 11],
  banane: [20, 0.3], compote: [15, 0.1], huile: [0, 10],
};
// Remplit ce qui manque (utile pour les anciennes sauvegardes et les imports)
function completerEtat() {
  if (!etat.profil) {
    etat.profil = { prenom: "", age: 18, sexe: "h", taille: 175, poids: 70, activite: 1.55, mode: "masse" };
  }
  if (!etat.repas) etat.repas = REPAS_DEPART.map(r => ({ ...r }));
  if (!etat.mesures) etat.mesures = {};
  etat.aliments.forEach(a => {
    if (a.glu === undefined && GLU_LIP[a.id]) { a.glu = GLU_LIP[a.id][0]; a.lip = GLU_LIP[a.id][1]; }
  });
}
completerEtat();
function repasListe() {
  return etat.repas;
}
// Poids actuel : la dernière pesée si elle existe, sinon celui du profil
function poidsActuel() {
  const dates = Object.keys(etat.poids || {}).sort();
  return dates.length ? etat.poids[dates[dates.length - 1]] : etat.profil.poids;
}
// Formule de Mifflin-St Jeor (métabolisme de base), puis on ajuste selon le mode
function cibles() {
  const p = etat.profil;
  const poids = poidsActuel();
  const base = 10 * poids + 6.25 * p.taille - 5 * p.age + (p.sexe === "h" ? 5 : -161);
  const mode = MODES[p.mode];
  const kcal = Math.round(base * p.activite + mode.ecart);
  const prot = Math.round(mode.protParKg * poids);
  const lip = Math.round(kcal * 0.25 / 9);                 // 25 % des calories, 9 kcal par g
  const glu = Math.round((kcal - prot * 4 - lip * 9) / 4); // le reste, 4 kcal par g
  return { kcal, prot, lip, glu };
}

// ---------- 3. Petites fonctions utiles ----------
function aujourdhui() {
  return new Date().toLocaleDateString("sv"); // format AAAA-MM-JJ
}
function decaler(date, n) {
  const d = new Date(date + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv");
}
function aliment(id) {
  return etat.aliments.find(a => a.id === id);
}
// kcal et protéines d'une ligne { id, qte }
function calcul(ligne) {
  const a = aliment(ligne.id);
  if (!a) return { kcal: 0, prot: 0, glu: 0, lip: 0 };
  const facteur = a.unite === "pièce" ? ligne.qte : ligne.qte / 100;
  return { kcal: a.kcal * facteur, prot: a.prot * facteur, glu: (a.glu || 0) * facteur, lip: (a.lip || 0) * facteur };
}
function texteQte(ligne) {
  const a = aliment(ligne.id);
  return a.unite === "pièce" ? ligne.qte + " pièce(s)" : ligne.qte + " " + a.unite;
}
function arrondi(x) {
  return Math.round(x);
}
// Récupère le jour (le crée avec les repas par défaut s'il n'existe pas)
function getJour(date) {
  if (!etat.jours[date]) {
    const j = {};
    repasListe().forEach(r => {
      j[r.id] = []; // repas vierges chaque jour
    });
    etat.jours[date] = j;
    sauver();
  }
  // Si on a ajouté un repas depuis, ce jour-là n'a pas encore sa liste : on la crée
  repasListe().forEach(r => { if (!etat.jours[date][r.id]) etat.jours[date][r.id] = []; });
  return etat.jours[date];
}
function totalJour(date) {
  let kcal = 0, prot = 0, glu = 0, lip = 0;
  const j = getJour(date);
  repasListe().forEach(r => j[r.id].forEach(l => {
    const c = calcul(l);
    kcal += c.kcal; prot += c.prot; glu += c.glu; lip += c.lip;
  }));
  return { kcal, prot, glu, lip };
}

// ---------- 4. Fenêtre du bas ----------
let defilementSauve = 0;
function ouvrir(html) {
  const fond = document.getElementById("fond");
  // Première ouverture : on fige la page derrière pour qu'elle ne défile pas avec le doigt
  if (fond.classList.contains("cache")) {
    defilementSauve = window.scrollY;
    document.body.style.top = -defilementSauve + "px";
    document.body.classList.add("fige");
  }
  const fenetre = document.getElementById("fenetre");
  // Un bouton Annuler collé en haut de la fenêtre : plus besoin de descendre tout en bas
  fenetre.innerHTML = `<button class="annuler-haut" onclick="fermer()">✕ Annuler</button>` + html;
  fond.classList.remove("cache");
  fenetre.scrollTop = 0; // la fenêtre s'ouvre toujours tout en haut (à faire une fois qu'elle est visible)
  peindreTous();
}
function fermer() {
  arreterScan();
  document.getElementById("fond").classList.add("cache");
  document.body.classList.remove("fige");
  document.body.style.top = "";
  window.scrollTo(0, defilementSauve);
  afficher();
}
function fenetreOuverte() {
  return !document.getElementById("fond").classList.contains("cache");
}
// Clic à côté de la fenêtre = fermer
document.getElementById("fond").addEventListener("click", e => {
  if (e.target.id === "fond") fermer();
});

// ---------- 5. Navigation ----------
// On passe d'un écran à l'autre. "historique" garde les écrans visités pour pouvoir revenir.
let page = "accueil";
let historique = [];
let dateVue = aujourdhui();

function aller(nouvelle) {
  historique.push(page);
  page = nouvelle;
  history.pushState({ ecran: nouvelle }, ""); // pour que le "retour" du téléphone marche aussi
  afficher("entree");
}
// Le bouton ‹ Retour passe par l'historique du navigateur : l'événement "popstate" fait le travail
function retour() {
  history.back();
}
let dernierRetour = 0;
window.addEventListener("popstate", e => {
  dernierRetour = Date.now();
  if (fenetreOuverte()) fermer();
  historique.pop();
  // L'écran voulu est noté dans l'historique du navigateur : plus fiable qu'une liste à part
  page = (e.state && e.state.ecran) || "accueil";
  afficher("sortie");
});

// Glisser le doigt vers la droite depuis le bord gauche = revenir en arrière (comme sur iPhone)
let departX = 0, departY = 0;
document.addEventListener("touchstart", e => {
  departX = e.touches[0].clientX;
  departY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - departX;
  const dy = e.changedTouches[0].clientY - departY;
  if (departX > 60 || dx < 80 || Math.abs(dy) > 60) return;   // pas un glissement depuis le bord gauche
  if (fenetreOuverte()) return fermer();
  if (page === "accueil") return;
  // Si le téléphone a déjà fait le retour tout seul, on ne le refait pas
  setTimeout(() => { if (Date.now() - dernierRetour > 400) retour(); }, 150);
}, { passive: true });
// animation = "entree" ou "sortie" quand on change d'écran, rien sinon
// Sur les iPhone récents (iOS 18+), startViewTransition fait grandir / rétrécir les éléments qui
// ont le même "view-transition-name" dans l'ancien et le nouvel écran (voir style.css).
// Sur les autres téléphones, on garde une simple animation de zoom.
let transitionEnCours = false;
function afficher(animation) {
  const dessiner = () => {
    const ecrans = { accueil: pageAccueil, anneaux: pageAnneaux, jour: pageJour, mesures: pageMesures, poids: pagePoids, aliments: pageAliments, profil: pageProfil, muscu: pageMuscu, seances: pageSeances, seance: pageSeance, exercices: pageExercices };
    ecrans[page]();
    if (animation) window.scrollTo(0, 0); // un nouvel écran démarre en haut (sans animation = simple mise à jour : on reste où on est)
    peindreTous();
    const main = document.getElementById("contenu");
    main.dataset.page = page;
    if (page !== "accueil") main.insertAdjacentHTML("afterbegin", `<button class="retour" onclick="retour()">‹ Retour</button>`);
    if (animation) {
      main.className = "";
      void main.offsetWidth; // oblige le navigateur à relancer l'animation
      main.className = animation;
    }
  };
  if (animation && document.startViewTransition) {
    transitionEnCours = true;
    document.documentElement.dataset.sens = animation;
    document.startViewTransition(dessiner).finished.finally(() => {
      transitionEnCours = false;
      delete document.documentElement.dataset.sens;
    });
  } else {
    dessiner();
  }
}

// ---------- Page ACCUEIL ----------
// Les 4 anneaux : un cercle par valeur, de l'extérieur vers l'intérieur
const ANNEAUX = [
  { cle: "kcal", nom: "Calories",  couleur: "#ff5a5f", unite: "kcal" },
  { cle: "prot", nom: "Protéines", couleur: "#22d3ee", unite: "g" },
  { cle: "glu",  nom: "Glucides",  couleur: "#d4f04a", unite: "g" },
  { cle: "lip",  nom: "Lipides",   couleur: "#a78bfa", unite: "g" },
];

// Le personnage est fait de 30 images (un tour complet, une image tous les 12°), créées avec Gemini.
// On change d'image quand on glisse le doigt dessus : ça le fait tourner sur lui-même.
const NB_IMAGES = 30;
let imageHomme = 0; // 0 = de face
// Taille des images : 240 x 619 pixels. Les taches de lumière sont placées sur la vue de FACE.
const CADRE = { x: 0, y: 0, l: 480, h: 1238 };
// [zone, centre x, centre y, largeur, hauteur] (mêmes unités que CADRE)
const ZONES = [
  ["epaules", 85, 290, 100, 80], ["epaules", 395, 290, 100, 80],
  ["trapezes", 190, 250, 70, 45], ["trapezes", 290, 250, 70, 45],
  ["pectoraux", 185, 330, 110, 80], ["pectoraux", 300, 330, 110, 80],
  ["bras", 75, 440, 60, 150], ["bras", 410, 440, 60, 150],
  ["avant-bras", 50, 600, 55, 150], ["avant-bras", 435, 600, 55, 150],
  ["abdos", 240, 440, 110, 150],
  ["obliques", 150, 470, 45, 100], ["obliques", 330, 470, 45, 100],
  ["cuisses", 170, 830, 110, 230], ["cuisses", 315, 830, 110, 230],
  ["mollets", 140, 1030, 70, 170], ["mollets", 350, 1030, 70, 170],
];
const HOMME = `<div class="homme"><img src="homme/00.webp" alt=""><canvas class="muscles" data-src="homme/00.webp"></canvas></div>`;

// Affiche l'image numéro n du tour (0 à 29). Les lueurs ne se voient que quand il est presque de face.
function montrerImage(n) {
  imageHomme = (n % NB_IMAGES + NB_IMAGES) % NB_IMAGES;
  const img = document.querySelector(".homme img");
  if (!img) return;
  img.src = "homme/" + String(imageHomme).padStart(2, "0") + ".webp";
  const ecart = Math.min(imageHomme, NB_IMAGES - imageHomme); // distance à la vue de face
  document.querySelector(".homme .muscles").style.opacity = ecart == 0 ? 1 : 0; // les muscles allumés ne se voient que de face
}

// Glisser le doigt (ou la souris) sur le personnage = le faire tourner
function activerRotation() {
  const cadre = document.querySelector(".cadre-homme");
  if (!cadre) return;
  // On charge toutes les images à l'avance pour que la rotation soit fluide
  for (let i = 0; i < NB_IMAGES; i++) new Image().src = "homme/" + String(i).padStart(2, "0") + ".webp";
  let departX = 0, departImage = 0, glisse = false, actif = false;
  cadre.addEventListener("pointerdown", e => { actif = true; glisse = false; departX = e.clientX; departImage = imageHomme; cadre.setPointerCapture(e.pointerId); });
  cadre.addEventListener("pointermove", e => {
    if (!actif) return;
    const dx = e.clientX - departX;
    if (Math.abs(dx) > 6) glisse = true;
    if (glisse) montrerImage(departImage - Math.round(dx / 7)); // glisser vers la gauche = tourner
  });
  const fin = () => { actif = false; };
  cadre.addEventListener("pointerup", fin);
  cadre.addEventListener("pointercancel", fin);
  // Si on a glissé, ce n'est pas un clic : on n'ouvre pas « Ma journée »
  cadre.addEventListener("click", e => { if (glisse) { e.stopPropagation(); glisse = false; } });
  montrerImage(imageHomme);
}

// Dessine les 4 anneaux : un cercle par valeur, de l'extérieur vers l'intérieur
function cerclesAnneaux(t, c) {
  let cercles = "";
  ANNEAUX.forEach((a, i) => {
    const rayon = 92 - i * 18;                       // chaque anneau est plus petit que le précédent
    const longueur = 2 * Math.PI * rayon;
    const part = Math.min(1, t[a.cle] / c[a.cle]);
    cercles += `<circle cx="100" cy="100" r="${rayon}" class="fond-anneau"/>
      <circle cx="100" cy="100" r="${rayon}" class="anneau" stroke="${a.couleur}"
        stroke-dasharray="${longueur}" stroke-dashoffset="${longueur}" data-reste="${longueur * (1 - part)}"/>`;
  });
  return cercles;
}
// Les chiffres à côté (ou sous) les anneaux. detail = true : on ajoute ce qu'il reste à manger
function legendeAnneaux(t, c, detail) {
  return ANNEAUX.map(a => `
    <div class="leg"><span class="point" style="background:${a.couleur}"></span>
      <span>${a.nom}${detail ? `<br><span class="petit">${t[a.cle] >= c[a.cle] ? "objectif atteint" : "reste " + arrondi(c[a.cle] - t[a.cle]) + " " + a.unite}</span>` : ""}</span>
      <b><span data-compte="${arrondi(t[a.cle])}">${arrondi(t[a.cle])}</span> <span class="petit">/ ${c[a.cle]}${detail ? " " + a.unite : ""}</span></b></div>`).join("");
}
// On remplit les anneaux juste après l'affichage, pour que ça s'anime
function animerAnneaux() {
  if (transitionEnCours) {
    // l'écran grandit déjà : les anneaux sont montrés tout de suite remplis
    document.querySelectorAll(".anneau").forEach(e => { e.style.transition = "none"; e.style.strokeDashoffset = e.dataset.reste; });
    return;
  }
  setTimeout(() => document.querySelectorAll(".anneau").forEach(e => e.style.strokeDashoffset = e.dataset.reste), 60);
  animerChiffres();
}
// Les chiffres comptent de 0 jusqu'à leur valeur
function animerChiffres() {
  document.querySelectorAll("[data-compte]").forEach(e => {
    const fin = Number(e.dataset.compte), depart = performance.now(), duree = 1000;
    const pas = maintenant => {
      const k = Math.min(1, (maintenant - depart) / duree);
      e.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(pas);
    };
    e.textContent = 0;
    requestAnimationFrame(pas);
  });
}

// ---------- Page ANNEAUX (en grand) : on y arrive en touchant les anneaux de l'accueil ----------
function pageAnneaux() {
  const t = totalJour(aujourdhui());
  const c = cibles();
  document.getElementById("contenu").innerHTML = `
    <h2>Aujourd'hui</h2>
    <svg class="anneaux grand" viewBox="0 0 200 200"><g transform="rotate(-90 100 100)">${cerclesAnneaux(t, c)}</g></svg>
    <div class="carte legende grande">${legendeAnneaux(t, c, true)}</div>`;
  animerAnneaux();
}

function pageAccueil() {
  const t = totalJour(aujourdhui());
  const c = cibles();
  const p = etat.profil;

  const cercles = cerclesAnneaux(t, c);
  const legende = legendeAnneaux(t, c);

  const taille = p.taille ? p.taille + " cm" : "—";
  document.getElementById("contenu").innerHTML = `
    <div class="accueil">
      <div class="salut">
        <h1>Salut ${p.prenom || ""}</h1>
        <span class="mode">${MODES[p.mode].nom}</span>
      </div>
      <div class="haut" onclick="aller('anneaux')">
        <svg class="anneaux" viewBox="0 0 200 200"><g transform="rotate(-90 100 100)">${cercles}</g></svg>
        <div class="legende">${legende}</div>
      </div>

      <div class="carte moi" onclick="aller('jour')">
        <div class="infos">
          <div><span class="petit">Prénom</span><br><b>${p.prenom || "—"}</b></div>
          <div><span class="petit">Âge</span><br><b>${p.age} ans</b></div>
          <div><span class="petit">Poids</span><br><b>${poidsActuel()} kg</b></div>
          <div><span class="petit">Taille</span><br><b>${taille}</b></div>
          <div class="entrer">Ma journée ›</div>
        </div>
        <div class="cadre-homme">${HOMME}</div>
      </div>

      <div class="rangee gros">
        <button onclick="aller('muscu')">Muscu</button>
        <button onclick="aller('mesures')">Mesures</button>
        <button onclick="aller('aliments')">Aliments</button>
        <button onclick="aller('profil')">Profil</button>
      </div>
    </div>`;
  // On remplit les anneaux juste après l'affichage, pour que ça s'anime
  animerAnneaux();
  // Les muscles s'allument quand la mesure correspondante a augmenté depuis la première
  const allumes = ZONES.map(([z, cx, cy, l, h]) => [cx, cy, l, h, lueurMuscle(z)]).filter(x => x[4] > 0);
  document.querySelector(".homme .muscles").dataset.zones = JSON.stringify(allumes);
  peindreTous();
  activerRotation();
}

// Quelle mesure correspond à quelle zone du corps
const ZONE_MESURE = {
  trapezes: "epaules", epaules: "epaules", pectoraux: "poitrine", bras: "bras",
  "avant-bras": "avantbras", cuisses: "cuisse", mollets: "mollet",
};
// Gain en cm entre la première et la dernière mesure (null s'il n'y a rien)
function gainMesure(id) {
  const m = etat.mesures[id] || {};
  const dates = Object.keys(m).sort();
  if (!dates.length) return null;
  return m[dates[dates.length - 1]] - m[dates[0]];
}
// Lueur d'une zone : 0 sans mesure, 0.25 avec une mesure, jusqu'à 1 pour +3 cm gagnés
function lueurMuscle(zone) {
  const id = ZONE_MESURE[zone];
  const gain = id ? gainMesure(id) : null;
  const mesure = gain === null ? 0 : 0.25 + 0.75 * Math.min(1, Math.max(0, gain) / 3);
  return Math.max(mesure, lueurEntrainement(zone)); // on garde la plus forte des deux
}

// ---------- Page MESURES ----------
const MESURES = [
  { id: "epaules",   nom: "Épaules" },
  { id: "poitrine",  nom: "Poitrine" },
  { id: "bras",      nom: "Tour de bras" },
  { id: "avantbras", nom: "Avant-bras" },
  { id: "taille",    nom: "Tour de taille" },
  { id: "hanches",   nom: "Hanches" },
  { id: "cuisse",    nom: "Cuisse" },
  { id: "mollet",    nom: "Mollet" },
];
// Dernière valeur d'une mesure et la précédente : { date, val, avant }
function derniereMesure(id) {
  const m = etat.mesures[id] || {};
  const dates = Object.keys(m).sort();
  if (!dates.length) return null;
  const d = dates[dates.length - 1];
  return { date: d, val: m[d], avant: dates.length > 1 ? m[dates[dates.length - 2]] : null };
}
function pageMesures() {
  let h = `<h2>Mes mesures</h2>
    <div class="carte"><div class="ligne" onclick="aller('poids')">
      <span><b>Poids</b></span><span>${poidsActuel()} kg ›</span></div>`;
  MESURES.forEach(m => {
    const d = derniereMesure(m.id);
    let texte = `<span class="petit">à ajouter</span>`;
    if (d) {
      const diff = d.avant === null ? "" : ` <span class="petit">(${d.val - d.avant >= 0 ? "+" : ""}${(d.val - d.avant).toFixed(1)})</span>`;
      texte = `${d.val} cm${diff}`;
    }
    h += `<div class="ligne" onclick="ecranMesure('${m.id}')"><span><b>${m.nom}</b></span><span>${texte} ›</span></div>`;
  });
  document.getElementById("contenu").innerHTML = h + `</div>`;
}
function ecranMesure(id) {
  const m = MESURES.find(x => x.id === id);
  const histo = Object.entries(etat.mesures[id] || {}).sort().reverse().slice(0, 6);
  const d = derniereMesure(id);
  ouvrir(`
    <h2>${m.nom}</h2>
    <label class="petit">Mesure d'aujourd'hui (cm)</label>
    <input id="valMesure" type="number" step="0.1" inputmode="decimal" value="${d ? d.val : ""}">
    <button class="plein vert" onclick="enregistrerMesure('${id}')">Enregistrer</button>
    ${histo.map(([date, v]) => `<div class="ligne"><span class="petit">${date}</span><span>${v} cm</span></div>`).join("")}
    <button class="plein" onclick="fermer()">Fermer</button>`);
}
function enregistrerMesure(id) {
  const v = parseFloat(document.getElementById("valMesure").value);
  if (!v) return;
  if (!etat.mesures[id]) etat.mesures[id] = {};
  etat.mesures[id][aujourdhui()] = v;
  sauver();
  fermer();
}

// ---------- Page PROFIL ----------
function pageProfil() {
  const p = etat.profil;
  const c = cibles();
  const modes = Object.entries(MODES).map(([k, m]) =>
    `<option value="${k}" ${p.mode === k ? "selected" : ""}>${m.nom}</option>`).join("");
  const activites = Object.entries(ACTIVITES).map(([k, t]) =>
    `<option value="${k}" ${p.activite == k ? "selected" : ""}>${t}</option>`).join("");
  document.getElementById("contenu").innerHTML = `
    <h2>Mon profil</h2>
    <div class="carte">
      <input id="pr-prenom" placeholder="Prénom" value="${p.prenom}">
      <input id="pr-age" type="number" placeholder="Âge" value="${p.age}">
      <select id="pr-sexe">
        <option value="h" ${p.sexe === "h" ? "selected" : ""}>Homme</option>
        <option value="f" ${p.sexe === "f" ? "selected" : ""}>Femme</option>
      </select>
      <input id="pr-taille" type="number" placeholder="Taille (cm)" value="${p.taille}">
      <input id="pr-poids" type="number" step="0.1" placeholder="Poids (kg)" value="${poidsActuel()}">
      <select id="pr-activite">${activites}</select>
      <select id="pr-mode">${modes}</select>
      <button class="vert plein" onclick="sauverProfil()">Enregistrer</button>
    </div>
    <div class="carte">
      <b>Mes objectifs du jour (calculés)</b>
      <div class="ligne"><span>Calories</span><span>${c.kcal} kcal</span></div>
      <div class="ligne"><span>Protéines</span><span>${c.prot} g</span></div>
      <div class="ligne"><span>Glucides</span><span>${c.glu} g</span></div>
      <div class="ligne"><span>Lipides</span><span>${c.lip} g</span></div>
    </div>`;
}
function sauverProfil() {
  const v = id => document.getElementById(id).value;
  etat.profil = {
    prenom: v("pr-prenom"), age: +v("pr-age"), sexe: v("pr-sexe"),
    taille: +v("pr-taille"), poids: +v("pr-poids"),
    activite: +v("pr-activite"), mode: v("pr-mode"),
  };
  // Le poids du profil compte aussi comme pesée du jour
  etat.poids[aujourdhui()] = etat.profil.poids;
  sauver();
  afficher();
}

// ---------- 6. Page JOURNÉE ----------
function barre(valeur, cible, classe, couleur) {
  const pct = Math.min(100, (valeur / cible) * 100);
  return `<div class="barre"><div class="${classe}" style="width:${pct}%;${couleur ? "background:" + couleur : ""}"></div></div>`;
}

// Repas dont le bloc est ouvert (on touche le titre pour ouvrir / fermer)
const ouverts = new Set();
let dernierOuvert = null; // le repas qu'on vient d'ouvrir (pour l'animer une seule fois)
function basculer(id) {
  if (ouverts.has(id)) { ouverts.delete(id); dernierOuvert = null; } else { ouverts.add(id); dernierOuvert = id; }
  afficher();
  dernierOuvert = null;
}
function ajouterRepas() {
  const nom = prompt("Nom du nouveau repas ?");
  if (!nom) return;
  etat.repas.push({ id: "r" + Date.now(), nom });
  sauver();
  afficher();
}
function renommerRepas(id) {
  const r = etat.repas.find(x => x.id === id);
  const nom = prompt("Nouveau nom ?", r.nom);
  if (!nom) return;
  r.nom = nom;
  sauver();
  afficher();
}
function supprimerRepas(id) {
  if (!confirm("Supprimer ce repas ?")) return;
  etat.repas = etat.repas.filter(x => x.id !== id);
  sauver();
  afficher();
}

function pageJour() {
  const jour = getJour(dateVue);
  const t = totalJour(dateVue);
  const c = cibles();
  const estAujourdhui = dateVue === aujourdhui();

  // Résumé : une barre par valeur, avec la couleur de son anneau
  const resume = ANNEAUX.map(a => `
    <b>${a.nom} : ${arrondi(t[a.cle])} / ${c[a.cle]} ${a.unite}</b>
    ${barre(t[a.cle], c[a.cle], "", a.couleur)}`).join("");

  let h = `
    <div class="titre-repas">
      <button onclick="changerJour(-1)">◀</button>
      <h2>${estAujourdhui ? "Aujourd'hui" : dateVue}</h2>
      <button onclick="changerJour(1)">▶</button>
    </div>
    <div class="carte resume">${resume}</div>
`;

  repasListe().forEach(r => {
    const lignes = jour[r.id];
    let kc = 0;
    lignes.forEach(l => kc += calcul(l).kcal);
    const ouvert = ouverts.has(r.id);
    h += `<div class="carte bloc ${r.id === dernierOuvert ? "deplie" : ""}">
      <div class="titre-repas" onclick="basculer('${r.id}')">
        <b>${r.nom} <span class="petit">${arrondi(kc)} kcal${lignes.length ? " · " + lignes.length + " aliment(s)" : ""}</span></b>
        <button class="vert" onclick="event.stopPropagation(); ajouterAliment('${r.id}')">+</button>
      </div>`;
    if (ouvert) {
      lignes.forEach((l, i) => {
        const a = aliment(l.id);
        const cl = calcul(l);
        h += `<div class="ligne" onclick="modifierLigne('${r.id}', ${i})">
          <span>${a ? a.nom : "?"}<br><span class="petit">${a ? texteQte(l) : ""}</span></span>
          <span class="petit">${arrondi(cl.kcal)} kcal<br>${cl.prot.toFixed(1)} P · ${cl.glu.toFixed(1)} G · ${cl.lip.toFixed(1)} L</span>
        </div>`;
      });
      h += `<div class="rangee">
          <button onclick="copierRepasHier('${r.id}')">Copier hier</button>
          <button onclick="sauverModele('${r.id}')">Enregistrer modèle</button>
          <button onclick="chargerModele('${r.id}')">Modèles</button>
        </div>
        <div class="rangee">
          <button onclick="renommerRepas('${r.id}')">Renommer</button>
          <button class="rouge" onclick="supprimerRepas('${r.id}')">Supprimer ce repas</button>
        </div>`;
    }
    h += `</div>`;
  });
  h += `<button class="plein" onclick="ajouterRepas()">+ Ajouter un repas</button>
    <button class="plein" onclick="copierJourneeHier()">Copier la journée d'hier</button>`;
  document.getElementById("contenu").innerHTML = h;
}

function changerJour(n) {
  dateVue = decaler(dateVue, n);
  afficher();
}

function copierJourneeHier() {
  const hier = etat.jours[decaler(dateVue, -1)];
  if (!hier) return alert("Pas de journée d'hier enregistrée.");
  etat.jours[dateVue] = JSON.parse(JSON.stringify(hier));
  sauver();
  afficher();
}
function copierRepasHier(repas) {
  const hier = etat.jours[decaler(dateVue, -1)];
  if (!hier) return alert("Pas de journée d'hier enregistrée.");
  getJour(dateVue)[repas] = JSON.parse(JSON.stringify(hier[repas]));
  sauver();
  afficher();
}

// ----- Ajouter un aliment à un repas -----
let actionChoix = null; // fonction appelée quand on a choisi un aliment

function ajouterAliment(repas) {
  ecranChoix(id => {
    ecranQuantite(id, null, qte => {
      getJour(dateVue)[repas].push({ id, qte });
      etat.usage[id] = (etat.usage[id] || 0) + 1; // pour les favoris
      sauver();
      fermer();
    });
  });
}

// Écran : liste des aliments avec recherche
function ecranChoix(action) {
  actionChoix = action;
  ouvrir(`
    <input id="recherche" placeholder="Rechercher…" oninput="majListeChoix()">
    <select id="choixMagasin" onchange="etat.magasin = this.value; sauver()" style="width:100%;margin-top:8px">
      <option value="">Magasin : tous</option>
      ${MAGASINS.map(m => `<option ${etat.magasin === m ? "selected" : ""}>${m}</option>`).join("")}
    </select>
    <div class="rangee">
      <button onclick="chercherEnLigne()">🌐 Chercher en ligne</button>
      <button onclick="ecranScan()">📷 Scanner</button>
    </div>
    <div id="resultatsEnLigne"></div>
    <div id="listeChoix"></div>
    <button class="plein" onclick="ecranCreer()">+ Créer un aliment</button>
    <button class="plein" onclick="fermer()">Annuler</button>`);
  majListeChoix();
}
function majListeChoix() {
  const filtre = document.getElementById("recherche").value.toLowerCase();
  const visibles = etat.aliments.filter(a => a.nom.toLowerCase().includes(filtre));
  let h = "";
  const ligneAliment = a => `<div class="ligne" onclick="actionChoix('${a.id}')">
      <span>${a.nom}</span><span class="petit">${a.kcal} kcal / ${a.unite === "pièce" ? "pièce" : "100 " + a.unite}</span></div>`;

  // Favoris = les plus utilisés (seulement sans recherche)
  if (!filtre) {
    const favoris = visibles.filter(a => etat.usage[a.id]).sort((a, b) => etat.usage[b.id] - etat.usage[a.id]).slice(0, 5);
    if (favoris.length) {
      h += `<div class="categorie">⭐ Favoris</div>` + favoris.map(ligneAliment).join("");
    }
  }
  CATEGORIES.forEach(cat => {
    const dans = visibles.filter(a => a.cat === cat);
    if (dans.length) h += `<div class="categorie">${cat}</div>` + dans.map(ligneAliment).join("");
  });
  document.getElementById("listeChoix").innerHTML = h || "<p class='petit'>Aucun résultat.</p>";
}

// Écran : taper la quantité, voir kcal et protéines tout de suite
// ligneExistante = null (ajout) ou { repas, index } (modification)
let qteId = null;
function ecranQuantite(id, ligneExistante, valider) {
  const a = aliment(id);
  qteId = id;
  const unite = a.unite === "pièce" ? "pièce(s)" : a.unite;
  const depart = ligneExistante ? ligneExistante.qte : (a.unite === "pièce" ? 1 : 100);
  window.validerQte = valider;
  ouvrir(`
    <h2>${a.nom}</h2>
    <label>Quantité (${unite})</label>
    <input id="qte" type="number" inputmode="decimal" value="${depart}" oninput="majApercu()">
    <div class="apercu" id="apercu"></div>
    <button class="plein vert" onclick="window.validerQte(parseFloat(document.getElementById('qte').value) || 0)">Valider</button>
    ${ligneExistante ? `
      <button class="plein" onclick="remplacerLigne('${ligneExistante.repas}', ${ligneExistante.index})">Remplacer par un autre aliment</button>
      <button class="plein rouge" onclick="supprimerLigne('${ligneExistante.repas}', ${ligneExistante.index})">Supprimer</button>` : ""}
    <button class="plein" onclick="fermer()">Annuler</button>`);
  majApercu();
}
function majApercu() {
  const qte = parseFloat(document.getElementById("qte").value) || 0;
  const c = calcul({ id: qteId, qte });
  document.getElementById("apercu").textContent = `${arrondi(c.kcal)} kcal · ${c.prot.toFixed(1)} P · ${c.glu.toFixed(1)} G · ${c.lip.toFixed(1)} L`;
}

// ----- Modifier / remplacer / supprimer une ligne -----
function modifierLigne(repas, index) {
  const ligne = getJour(dateVue)[repas][index];
  ecranQuantite(ligne.id, { repas, index, qte: ligne.qte }, qte => {
    ligne.qte = qte;
    sauver();
    fermer();
  });
}
function supprimerLigne(repas, index) {
  getJour(dateVue)[repas].splice(index, 1);
  sauver();
  fermer();
}
// Remplacer : on choisit un autre aliment, la quantité reste la même
function remplacerLigne(repas, index) {
  const ligne = getJour(dateVue)[repas][index];
  ecranChoix(nouvelId => {
    ligne.id = nouvelId;
    sauver();
    fermer();
  });
}

// ----- Créer un aliment -----
// pre = valeurs de départ (venant d'un scan par exemple)
function ecranCreer(pre) {
  pre = pre || {};
  const txt = x => String(x === undefined ? "" : x).replace(/"/g, "&quot;");
  champsModifies = false;
  modeScan = "choix";
  ouvrir(`
    <h2>Nouvel aliment</h2>
    <input id="cNom" placeholder="Nom (ex : banane)" value="${txt(pre.nom)}" oninput="remplissageAuto()">
    <p class="petit" id="cEtat">Tape un nom : je remplis les valeurs tout seul.</p>
    <button class="plein" onclick="scannerPourCreer()">📷 Scanner un code-barres</button>
    <select id="cCat" style="width:100%;margin-top:8px">${CATEGORIES.map(c => `<option>${c}</option>`).join("")}</select>
    <select id="cUnite" style="width:100%;margin-top:8px">
      <option value="g">pour 100 g</option>
      <option value="ml">pour 100 ml</option>
      <option value="pièce">par pièce</option>
    </select>
    <input id="cKcal" type="number" inputmode="decimal" placeholder="kcal" value="${txt(pre.kcal)}" oninput="champsModifies = true" style="margin-top:8px">
    <input id="cProt" type="number" inputmode="decimal" placeholder="protéines (g)" value="${txt(pre.prot)}" oninput="champsModifies = true" style="margin-top:8px">
    <input id="cGlu" type="number" inputmode="decimal" placeholder="glucides (g)" value="${txt(pre.glu)}" oninput="champsModifies = true" style="margin-top:8px">
    <input id="cLip" type="number" inputmode="decimal" placeholder="lipides (g)" value="${txt(pre.lip)}" oninput="champsModifies = true" style="margin-top:8px">
    <button class="plein vert" onclick="creerAliment()">Créer</button>
    <button class="plein" onclick="fermer()">Annuler</button>`);
  if (pre.nom) document.getElementById("cEtat").textContent = "Valeurs trouvées pour ce produit (pour 100 g). Vérifie et ajuste si besoin.";
}

// Remplissage automatique : on attend que tu aies fini de taper, puis on cherche les valeurs
let champsModifies = false;
let minuteurAuto = null;
let versionAuto = 0;
function remplissageAuto() {
  clearTimeout(minuteurAuto);
  const nom = document.getElementById("cNom").value.trim();
  if (nom.length < 3) return;
  minuteurAuto = setTimeout(() => trouverValeurs(nom), 800);
}
// Enlève les accents et les majuscules pour comparer deux noms
function simple(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
// Choisit le résultat qui ressemble le plus au nom tapé.
// S'il y a plusieurs produits qui portent exactement ce nom (ex : "Mangue"), on prend celui du milieu
// pour éviter les valeurs bizarres (mangue séchée, par exemple).
function meilleurResultat(liste, nom) {
  const mot = simple(nom);
  const nomSeul = a => simple(a.nom.replace(/\s*\(.*\)\s*$/, ""));            // nom sans la marque
  const memeNom = liste.filter(a => [mot, mot + "s", mot + "es"].includes(nomSeul(a)));
  if (memeNom.length >= 3) {
    memeNom.sort((x, y) => x.kcal - y.kcal);
    return memeNom[Math.floor(memeNom.length / 2)];
  }
  const note = a => {
    const n = simple(a.nom);
    let points = 0;
    if (n === mot || n.startsWith(mot)) points += 3; else if (n.includes(mot)) points += 1;
    if (!a.nom.includes("(")) points += 2;      // pas de marque
    return points - n.length / 100;             // à égalité, le nom le plus court
  };
  return liste.slice().sort((x, y) => note(y) - note(x))[0];
}
async function trouverValeurs(nom) {
  const version = ++versionAuto;
  const etatTexte = t => { const z = document.getElementById("cEtat"); if (z && version === versionAuto) z.textContent = t; };
  if (champsModifies) return;                   // tu as déjà tapé des valeurs : on n'écrase rien
  etatTexte("Recherche des valeurs…");
  try {
    // 1) un aliment qui existe déjà dans ta liste ? 2) sinon Open Food Facts
    let trouve = etat.aliments.find(a => simple(a.nom).includes(simple(nom)) && a.glu !== undefined);
    let source = "ta liste";
    if (!trouve) {
      const liste = await rechercheOFF(nom, "");
      trouve = liste.length ? meilleurResultat(liste, nom) : null;
      source = "Open Food Facts";
    }
    if (version !== versionAuto || champsModifies || !document.getElementById("cKcal")) return;
    if (!trouve) return etatTexte("Rien trouvé : tape les valeurs à la main.");
    const mettre = (id, v) => document.getElementById(id).value = v;
    mettre("cKcal", trouve.kcal); mettre("cProt", trouve.prot);
    mettre("cGlu", trouve.glu || 0); mettre("cLip", trouve.lip || 0);
    document.getElementById("cUnite").value = trouve.unite;
    etatTexte(`Valeurs de « ${trouve.nom} » (${source}), ${trouve.unite === "pièce" ? "par pièce" : "pour 100 " + trouve.unite}. Vérifie et ajuste si besoin.`);
  } catch (e) {
    etatTexte("Pas de connexion : tape les valeurs à la main.");
  }
}
// Scan depuis l'écran de création : le résultat remplit le formulaire
function scannerPourCreer() {
  ecranScan();
  modeScan = "creer";
}
function creerAliment() {
  const nom = document.getElementById("cNom").value.trim();
  if (!nom) return alert("Il faut un nom.");
  const a = {
    id: "a" + Date.now(),
    nom,
    cat: document.getElementById("cCat").value,
    unite: document.getElementById("cUnite").value,
    kcal: parseFloat(document.getElementById("cKcal").value) || 0,
    prot: parseFloat(document.getElementById("cProt").value) || 0,
    glu: parseFloat(document.getElementById("cGlu").value) || 0,
    lip: parseFloat(document.getElementById("cLip").value) || 0,
  };
  etat.aliments.push(a);
  sauver();
  fermer();
}

// ----- Repas types (modèles) -----
function sauverModele(repas) {
  const lignes = getJour(dateVue)[repas];
  if (!lignes.length) return alert("Ce repas est vide.");
  const nom = prompt("Nom du modèle ? (ex : Soir poulet-patates)");
  if (!nom) return;
  etat.modeles.push({ nom, lignes: JSON.parse(JSON.stringify(lignes)) });
  sauver();
  alert("Modèle enregistré !");
}
function chargerModele(repas) {
  if (!etat.modeles.length) return alert("Aucun modèle enregistré.");
  let h = "<h2>Modèles</h2>";
  etat.modeles.forEach((m, i) => {
    h += `<div class="ligne">
      <span onclick="appliquerModele('${repas}', ${i})" style="flex:1">${m.nom}</span>
      <button class="rouge" onclick="supprimerModele(${i}, '${repas}')">✕</button></div>`;
  });
  ouvrir(h + `<button class="plein" onclick="fermer()">Fermer</button>`);
}
function appliquerModele(repas, i) {
  // On remplace le contenu du repas par le modèle
  getJour(dateVue)[repas] = JSON.parse(JSON.stringify(etat.modeles[i].lignes));
  sauver();
  fermer();
}
function supprimerModele(i, repas) {
  etat.modeles.splice(i, 1);
  sauver();
  if (etat.modeles.length) chargerModele(repas); else fermer();
}

// ---------- 7. Page POIDS ----------
function moyenne(liste) {
  return liste.reduce((s, x) => s + x, 0) / liste.length;
}
// Moyenne des poids entre (date - 6 jours) et date
function moyenne7(date) {
  const valeurs = [];
  for (let i = 0; i < 7; i++) {
    const p = etat.poids[decaler(date, -i)];
    if (p) valeurs.push(p);
  }
  return valeurs.length ? moyenne(valeurs) : null;
}

function pagePoids() {
  const dates = Object.keys(etat.poids).sort();
  const dernier = dates[dates.length - 1];

  let h = `<h2>Poids du matin (à jeun)</h2>
    <div class="carte">
      <input id="poidsSaisi" type="number" step="0.1" inputmode="decimal" placeholder="ex : 70.4"
        value="${etat.poids[aujourdhui()] || ""}">
      <button class="plein vert" onclick="enregistrerPoids()">Enregistrer</button>
    </div>
    <canvas id="graphique" width="600" height="300"></canvas>`;

  if (dernier) {
    const m = moyenne7(dernier);
    const avant = moyenne7(decaler(dernier, -7));
    h += `<div class="carte">Moyenne 7 jours : <b>${m.toFixed(2)} kg</b><br>`;
    let variation = null;
    if (avant) {
      variation = m - avant;
      h += `Variation : <b>${variation >= 0 ? "+" : ""}${variation.toFixed(2)} kg / semaine</b>`;
    } else {
      h += `<span class="petit">Variation : il faut plus de données.</span>`;
    }
    h += `</div>`;

    // Conseil seulement après 14 jours de suivi
    const jours = (new Date(dernier) - new Date(dates[0])) / 86400000;
    if (variation !== null && jours >= 14) {
      let conseil;
      if (variation < 0.1) conseil = "Poids stable : ajoute 150–200 kcal par jour.";
      else if (variation > 0.5) conseil = "Tu prends trop vite : enlève 150–200 kcal par jour.";
      else if (variation >= 0.2 && variation <= 0.3) conseil = "Parfait, ne change rien !";
      else conseil = "Tu es proche de l'objectif (+0,2 à +0,3 kg/sem), continue.";
      h += `<div class="conseil">💡 ${conseil}</div>`;
    } else {
      h += `<div class="carte petit">Le conseil automatique apparaît après 14 jours de suivi.</div>`;
    }
  }
  document.getElementById("contenu").innerHTML = h;
  dessinerGraphique();
}

function enregistrerPoids() {
  const p = parseFloat(document.getElementById("poidsSaisi").value);
  if (!p) return;
  etat.poids[aujourdhui()] = p;
  sauver();
  afficher();
}

// Graphique des 30 derniers jours : points = poids, ligne verte = moyenne 7 jours
function dessinerGraphique() {
  const canvas = document.getElementById("graphique");
  const g = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const points = [], moyennes = [];
  for (let i = 29; i >= 0; i--) {
    const d = decaler(aujourdhui(), -i);
    points.push(etat.poids[d] || null);
    moyennes.push(etat.poids[d] ? moyenne7(d) : null);
  }
  const vals = points.filter(x => x);
  g.fillStyle = "#aaa";
  g.font = "18px sans-serif";
  if (!vals.length) {
    g.fillText("Pas encore de poids enregistré", 150, H / 2);
    return;
  }
  const min = Math.min(...vals) - 0.5, max = Math.max(...vals) + 0.5;
  const x = i => 40 + (i / 29) * (W - 60);
  const y = v => H - 30 - ((v - min) / (max - min)) * (H - 60);

  g.fillText(max.toFixed(1), 2, 30);
  g.fillText(min.toFixed(1), 2, H - 30);

  // points
  g.fillStyle = "#f0d36b";
  points.forEach((v, i) => {
    if (v) { g.beginPath(); g.arc(x(i), y(v), 5, 0, 7); g.fill(); }
  });
  // ligne de moyenne
  g.strokeStyle = "#d4af37";
  g.lineWidth = 3;
  g.beginPath();
  let debut = true;
  moyennes.forEach((v, i) => {
    if (!v) return;
    if (debut) { g.moveTo(x(i), y(v)); debut = false; } else g.lineTo(x(i), y(v));
  });
  g.stroke();
}

// ---------- 7b. Recherche en ligne (Open Food Facts) et scan ----------
// Open Food Facts : base de données gratuite des produits de supermarché (valeurs pour 100 g).
const MAGASINS = ["Lidl", "Carrefour", "Intermarché", "Leclerc", "Auchan", "Netto", "Casino", "Monoprix", "Picard", "Aldi", "Super U"];
const CHAMPS_OFF = "code,product_name,brands,stores,nutriments";
let resultatsOFF = []; // les aliments trouvés, pour pouvoir les choisir ensuite

// Transforme un produit Open Food Facts en aliment de l'appli (null s'il n'a pas de calories)
function produitVersAliment(p) {
  const n = p.nutriments || {};
  const kcal = parseFloat(n["energy-kcal_100g"]);
  if (isNaN(kcal) || !p.product_name) return null;
  const marque = p.brands ? " (" + p.brands.split(",")[0].trim() + ")" : "";
  const v = cle => Math.round((parseFloat(n[cle]) || 0) * 10) / 10;
  return {
    id: "off" + p.code, nom: p.product_name + marque, cat: "Autres", unite: "g",
    kcal: Math.round(kcal), prot: v("proteins_100g"), glu: v("carbohydrates_100g"), lip: v("fat_100g"),
    magasin: p.stores || "",
  };
}
// Un fetch qui s'arrête au bout de 10 secondes.
// Le serveur Open Food Facts est parfois occupé (erreur 5xx) : on réessaie quelques fois.
async function telecharger(url, essais = 4) {
  let derniereErreur;
  for (let essai = 0; essai < essais; essai++) {
    if (essai > 0) await new Promise(r => setTimeout(r, 1500));
    const stop = new AbortController();
    const minuteur = setTimeout(() => stop.abort(), 10000);
    try {
      const reponse = await fetch(url, { signal: stop.signal });
      if (reponse.status >= 500) { derniereErreur = new Error("serveur occupé"); continue; }
      return await reponse.json();
    } catch (e) {
      derniereErreur = e;
    } finally {
      clearTimeout(minuteur);
    }
  }
  throw derniereErreur;
}
// Les magasins sont écrits sans accent ni espace dans Open Food Facts (ex : super-u)
function etiquetteMagasin(magasin) {
  return magasin.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
}
// Recherche principale : le moteur récent d'Open Food Facts (plus stable)
async function rechercheRecente(mot, magasin) {
  let q = mot;
  if (magasin) q += ` stores:"${etiquetteMagasin(magasin)}"`;
  const url = "https://search.openfoodfacts.org/search?page_size=25&langs=fr&fields=" + CHAMPS_OFF + "&q=" + encodeURIComponent(q);
  const donnees = await telecharger(url, 2);
  // On remet les produits au même format que l'ancien moteur
  const enTexte = x => Array.isArray(x) ? x.map(t => t.replace(/^[a-z]{2}:/, "")).join(", ") : x;
  return (donnees.hits || []).map(h => produitVersAliment({ ...h, brands: enTexte(h.brands), stores: enTexte(h.stores) })).filter(a => a);
}
// Recherche de secours : l'ancien moteur
async function rechercheAncienne(mot, magasin) {
  let url = "https://fr.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=25"
    + "&fields=" + CHAMPS_OFF + "&search_terms=" + encodeURIComponent(mot);
  if (magasin) url += "&tagtype_0=stores&tag_contains_0=contains&tag_0=" + etiquetteMagasin(magasin);
  const donnees = await telecharger(url, 3);
  return (donnees.products || []).map(produitVersAliment).filter(a => a);
}
// Cherche des produits par nom, éventuellement dans un seul magasin
async function rechercheOFF(mot, magasin) {
  try {
    return await rechercheRecente(mot, magasin);
  } catch (e) {
    return await rechercheAncienne(mot, magasin); // si le premier moteur ne répond pas
  }
}
async function chercherEnLigne() {
  const mot = document.getElementById("recherche").value.trim();
  const zone = document.getElementById("resultatsEnLigne");
  if (!mot) { zone.innerHTML = "<p class='petit'>Tape d'abord le nom d'un aliment.</p>"; return; }
  zone.innerHTML = "<p class='petit'>Recherche en ligne…</p>";
  try {
    let liste = await rechercheOFF(mot, etat.magasin);
    let note = "";
    // Rien dans ce magasin : on cherche partout
    if (!liste.length && etat.magasin) {
      liste = await rechercheOFF(mot, "");
      note = `Rien trouvé chez ${etat.magasin}, voici les résultats de tous les magasins.`;
    }
    resultatsOFF = liste;
    if (!liste.length) { zone.innerHTML = "<p class='petit'>Aucun résultat.</p>"; return; }
    zone.innerHTML = `<div class="categorie">🌐 En ligne</div>` + (note ? `<p class="petit">${note}</p>` : "")
      + liste.map((a, i) => `<div class="ligne" onclick="choisirEnLigne(${i})">
          <span>${a.nom}<br><span class="petit">${a.magasin || "magasin inconnu"}</span></span>
          <span class="petit">${a.kcal} kcal<br>${a.prot} P · ${a.glu} G · ${a.lip} L</span></div>`).join("");
  } catch (e) {
    zone.innerHTML = "<p class='petit'>Pas de connexion ou service indisponible. Réessaie plus tard.</p>";
  }
}
// On garde l'aliment dans la liste (il marchera ensuite hors ligne) puis on demande la quantité
function ajouterEtChoisir(a) {
  if (!aliment(a.id)) etat.aliments.push(a);
  sauver();
  actionChoix(a.id);
}
function choisirEnLigne(i) {
  ajouterEtChoisir(resultatsOFF[i]);
}

// ----- Scan du code-barres avec la caméra (bibliothèque ZXing) -----
let lecteur = null;
let modeScan = "choix"; // "choix" = ajouter à un repas, "creer" = remplir le formulaire de création
function arreterScan() {
  if (lecteur) { lecteur.reset(); lecteur = null; }
}
function ecranScan() {
  modeScan = "choix";
  ouvrir(`
    <h2>Scanner un code-barres</h2>
    <video id="video" playsinline muted style="width:100%;border-radius:14px;background:#000"></video>
    <p class="petit" id="etatScan">Vise le code-barres…</p>
    <input id="codeManuel" inputmode="numeric" placeholder="ou tape le code-barres">
    <button class="plein" onclick="chercherCode(document.getElementById('codeManuel').value)">Chercher ce code</button>
    <button class="plein" onclick="fermer()">Annuler</button>`);
  const message = t => document.getElementById("etatScan").textContent = t;
  if (typeof ZXing === "undefined" || !navigator.mediaDevices) {
    return message("Caméra indisponible ici (il faut une adresse https). Tape le code à la main.");
  }
  // On ne cherche que les codes-barres des produits (EAN / UPC)
  const formats = new Map();
  formats.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [
    ZXing.BarcodeFormat.EAN_13, ZXing.BarcodeFormat.EAN_8, ZXing.BarcodeFormat.UPC_A, ZXing.BarcodeFormat.UPC_E,
  ]);
  lecteur = new ZXing.BrowserMultiFormatReader(formats);
  lecteur.decodeFromConstraints({ video: { facingMode: "environment" } }, "video", resultat => {
    if (resultat) chercherCode(resultat.getText());
  }).catch(() => message("Impossible d'ouvrir la caméra (autorisation refusée ?). Tape le code à la main."));
}
async function chercherCode(code) {
  code = String(code).replace(/\D/g, "");
  if (!code) return;
  arreterScan();
  ouvrir(`<p>Recherche du produit ${code}…</p>`);
  try {
    const donnees = await telecharger(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${CHAMPS_OFF}`);
    const a = donnees.status === 1 ? produitVersAliment(donnees.product) : null;
    if (a) return modeScan === "creer" ? ecranCreer(a) : ajouterEtChoisir(a);
    ouvrir(`<p>Produit introuvable (ou sans valeurs nutritionnelles).</p>
      <button class="plein" onclick="ecranCreer()">+ Le créer moi-même</button>
      <button class="plein" onclick="fermer()">Fermer</button>`);
  } catch (e) {
    ouvrir(`<p>Pas de connexion. Réessaie plus tard.</p><button class="plein" onclick="fermer()">Fermer</button>`);
  }
}

// ---------- 8. Page ALIMENTS ----------
function pageAliments() {
  let h = `<h2>Aliments</h2>
    <p class="petit">Touche un aliment pour changer ses valeurs (après lecture de l'emballage par exemple).</p>
    <button class="plein vert" onclick="ecranCreer()">+ Créer un aliment</button>
    <button class="plein" onclick="ecranColler()">Coller depuis Claude</button>`;
  CATEGORIES.forEach(cat => {
    const dans = etat.aliments.filter(a => a.cat === cat);
    if (!dans.length) return;
    h += `<div class="categorie">${cat}</div>`;
    dans.forEach(a => {
      h += `<div class="ligne" onclick="ecranModifierAliment('${a.id}')">
        <span>${a.nom}</span>
        <span class="petit">${a.kcal} kcal · ${a.prot} P · ${a.glu || 0} G · ${a.lip || 0} L<br>${a.unite === "pièce" ? "par pièce" : "pour 100 " + a.unite}</span></div>`;
    });
  });
  h += `<div class="carte">
      <b>Sauvegarde</b>
      <button class="plein" onclick="exporter()">Exporter (JSON)</button>
      <button class="plein" onclick="document.getElementById('fichier').click()">Importer (JSON)</button>
      <input type="file" id="fichier" accept=".json" style="display:none" onchange="importer(this)">
    </div>`;
  document.getElementById("contenu").innerHTML = h;
}

function ecranModifierAliment(id) {
  const a = aliment(id);
  ouvrir(`
    <h2>${a.nom}</h2>
    <label class="petit">kcal (${a.unite === "pièce" ? "par pièce" : "pour 100 " + a.unite})</label>
    <input id="mKcal" type="number" inputmode="decimal" value="${a.kcal}">
    <label class="petit">Protéines (g)</label>
    <input id="mProt" type="number" inputmode="decimal" value="${a.prot}">
    <label class="petit">Glucides (g)</label>
    <input id="mGlu" type="number" inputmode="decimal" value="${a.glu || 0}">
    <label class="petit">Lipides (g)</label>
    <input id="mLip" type="number" inputmode="decimal" value="${a.lip || 0}">
    <button class="plein vert" onclick="enregistrerAliment('${id}')">Enregistrer</button>
    <button class="plein" onclick="fermer()">Annuler</button>`);
}
function enregistrerAliment(id) {
  const a = aliment(id);
  a.kcal = parseFloat(document.getElementById("mKcal").value) || 0;
  a.prot = parseFloat(document.getElementById("mProt").value) || 0;
  a.glu = parseFloat(document.getElementById("mGlu").value) || 0;
  a.lip = parseFloat(document.getElementById("mLip").value) || 0;
  sauver();
  fermer();
}

// ----- Coller un aliment depuis Claude -----
// Le texte demandé à Claude pour qu'il réponde dans le bon format
const DEMANDE_CLAUDE = `Donne-moi la fiche nutritionnelle de cet aliment pour mon appli : [NOM DE L'ALIMENT, marque/magasin]. Réponds uniquement avec une ligne JSON de ce format : {"nom":"...","cat":"Viandes/poissons|Féculents|Légumes|Produits laitiers|Boissons|Snacks|Autres","unite":"g|ml|pièce","kcal":0,"prot":0,"glu":0,"lip":0}. Les kcal, protéines, glucides (glu) et lipides (lip) sont pour 100 g (ou 100 ml), ou par pièce si unite = pièce.`;

function ecranColler() {
  ouvrir(`
    <h2>Coller depuis Claude</h2>
    <p class="petit">1. Copie la demande, 2. envoie-la à Claude en remplaçant le nom de l'aliment, 3. colle sa réponse ici.</p>
    <button class="plein" onclick="copierDemande()">Copier la demande pour Claude</button>
    <textarea id="collage" rows="5" placeholder='{"nom":"...","cat":"...","unite":"g","kcal":0,"prot":0,"glu":0,"lip":0}'
      style="width:100%;margin-top:8px;font-size:15px;border-radius:10px;padding:10px;background:transparent;color:#f2f2f2;border:1px solid #262626"></textarea>
    <button class="plein vert" onclick="collerAliment()">Ajouter l'aliment</button>
    <button class="plein" onclick="fermer()">Annuler</button>`);
}
function copierDemande() {
  navigator.clipboard.writeText(DEMANDE_CLAUDE).then(() => alert("Demande copiée !"));
}
function collerAliment() {
  const texte = document.getElementById("collage").value;
  // On garde seulement ce qui ressemble à du JSON (Claude peut ajouter des ``` autour)
  const morceau = texte.match(/[\[{][\s\S]*[\]}]/);
  if (!morceau) return alert("Je ne trouve pas de fiche dans ce texte.");
  let donnees;
  try {
    donnees = JSON.parse(morceau[0]);
  } catch (e) {
    return alert("Format invalide. Redemande à Claude de respecter le format.");
  }
  if (!Array.isArray(donnees)) donnees = [donnees];
  let ajoutes = 0;
  donnees.forEach(d => {
    if (!d.nom) return;
    etat.aliments.push({
      id: "a" + Date.now() + ajoutes,
      nom: String(d.nom),
      cat: CATEGORIES.includes(d.cat) ? d.cat : "Autres",
      unite: ["g", "ml", "pièce"].includes(d.unite) ? d.unite : "g",
      kcal: parseFloat(d.kcal) || 0,
      prot: parseFloat(d.prot) || 0,
      glu: parseFloat(d.glu) || 0,
      lip: parseFloat(d.lip) || 0,
    });
    ajoutes++;
  });
  if (!ajoutes) return alert("Aucun aliment trouvé.");
  sauver();
  fermer();
}

// ----- Export / import -----
function exporter() {
  const blob = new Blob([JSON.stringify(etat, null, 2)], { type: "application/json" });
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(blob);
  lien.download = "prise-de-masse.json";
  lien.click();
}
function importer(input) {
  const fichier = input.files[0];
  if (!fichier) return;
  const lecteur = new FileReader();
  lecteur.onload = () => {
    try {
      etat = JSON.parse(lecteur.result);
      completerEtat();
      completerMuscu();
      sauver();
      afficher();
      alert("Import réussi !");
    } catch (e) {
      alert("Fichier invalide.");
    }
  };
  lecteur.readAsText(fichier);
}

// ---------- 9. Démarrage ----------


/* =====================================================================
   ENTRAÎNEMENT (façon Hevy) : exercices, programmes, séances, import du CSV Hevy
   Données dans etat :
     exercices     [{ id, nom, muscle }]
     programmes    [{ id, nom, exos: [idExercice, ...] }]
     seances       [{ id, titre, debut, fin, exos: [{ ex, notes, series: [{ t, kg, reps }] }] }]
     seanceEnCours { titre, debut, exos: [{ ex, notes, series: [{ t, kg, reps, ok }] }] }
   t = type de série : "n" normale, "w" échauffement, "f" échec
   ===================================================================== */
const MUSCLES = ["Pectoraux", "Dos", "Épaules", "Biceps", "Triceps", "Avant-bras", "Jambes", "Abdos", "Autres"];
// Liste d'exercices prêts (tu peux en ajouter d'autres)
const EXOS_PRETS = [
  ["Développé Couché (Barre)", "Pectoraux"], ["Développé Couché (Haltère)", "Pectoraux"], ["Développé Couché (Machine Smith)", "Pectoraux"],
  ["Développé Couché Incliné (Haltère)", "Pectoraux"], ["Développé Couché Incliné (Machine Smith)", "Pectoraux"], ["Chest Press (Machine)", "Pectoraux"],
  ["Écartés Poulie", "Pectoraux"], ["Écartés Poulie Basse", "Pectoraux"], ["Pompes", "Pectoraux"], ["Pec Deck (Machine)", "Pectoraux"],
  ["Tirage Poitrine (Poulie)", "Dos"], ["Tirage Poitrine - Prise Serrée (Poulie)", "Dos"], ["Rowing Poulie Assis - Prise en V", "Dos"],
  ["Rowing Barre", "Dos"], ["Rowing Haltère", "Dos"], ["Tractions", "Dos"], ["Tractions (Lesté)", "Dos"], ["Soulevé de Terre (Barre)", "Dos"],
  ["Élévation Latérale (Haltère)", "Épaules"], ["Développé Militaire (Haltère)", "Épaules"], ["Développé Militaire (Barre)", "Épaules"],
  ["Oiseau (Haltère)", "Épaules"], ["Face Pull (Poulie)", "Épaules"], ["Shrug (Haltère)", "Épaules"],
  ["Curl Biceps (Barre)", "Biceps"], ["Curl Biceps (Haltère)", "Biceps"], ["Curl Biceps (Poulie)", "Biceps"], ["Curl Marteau (Haltère)", "Biceps"], ["Curl Pupitre (Machine)", "Biceps"],
  ["Extension Triceps Poulie Haute", "Triceps"], ["Extension Triceps Un Bras (Poulie)", "Triceps"], ["Extension Triceps au-dessus de la Tête (Poulie)", "Triceps"],
  ["Barre au Front", "Triceps"], ["Dips Assis (Machine)", "Triceps"], ["Dips (Poids du corps)", "Triceps"],
  ["Curl Inversé (Poulie)", "Avant-bras"],
  ["Squat (Barre)", "Jambes"], ["Squat (Machine Smith)", "Jambes"], ["Presse à Cuisses (Machine)", "Jambes"], ["Extension Jambes (Machine)", "Jambes"],
  ["Leg Curl Assis (Machine)", "Jambes"], ["Fentes (Haltère)", "Jambes"], ["Soulevé de Terre Roumain (Barre)", "Jambes"], ["Mollets Debout (Machine)", "Jambes"], ["Abduction Hanche (Machine)", "Jambes"],
  ["Crunch (Machine)", "Abdos"], ["Relevé de Jambes", "Abdos"], ["Gainage", "Abdos"],
];
// Le même exercice a parfois plusieurs noms dans Hevy (français / anglais) : on les regroupe
const ALIAS = [
  ["Rowing Poulie Assis - Prise en V", ["Rowing Poulie Assis", "Seated Cable Row - V Grip (Cable)", "Tirage assis à la poulie - prise en V (poulie)"]],
  ["Extension Triceps au-dessus de la Tête (Poulie)", ["Extension des triceps au-dessus de la tête (câble)", "Overhead Triceps Extension (Cable)"]],
  ["Tirage Horizontal Prise Large", ["tirage horizontal prise large"]],
];

// "Écartés Poulie" -> "ecartes poulie" : sert à comparer des noms sans se soucier des accents et des majuscules
function cle(texte) {
  return String(texte).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
function nomCanonique(nom) {
  const c = cle(nom);
  const a = ALIAS.find(([, variantes]) => variantes.some(v => cle(v) === c));
  return a ? a[0] : nom.trim();
}
// Devine le muscle d'un exercice d'après son nom
function muscleDe(nom) {
  const n = cle(nom);
  const regles = [
    [/leg|jambe|squat|fente|mollet|presse|hanche|adduct|abduct|souleve/, "Jambes"],
    [/dips|triceps|barre au front/, "Triceps"],
    [/curl inverse/, "Avant-bras"],
    [/curl|biceps/, "Biceps"],
    [/lateral|elevation|epaule|militaire|oiseau|face pull|shrug/, "Épaules"],
    [/developpe|chest|ecartes|pompes|pec/, "Pectoraux"],
    [/tirage|rowing|traction|row/, "Dos"],
    [/crunch|abdo|gainage|releve/, "Abdos"],
  ];
  const r = regles.find(([re]) => re.test(n));
  return r ? r[1] : "Autres";
}
function idExo(nom) { return "ex-" + cle(nom).replace(/ /g, "-"); }
function exercice(id) { return etat.exercices.find(e => e.id === id); }
function nomExo(id) { const e = exercice(id); return e ? e.nom : "(exercice supprimé)"; }
function ajouterExoSiBesoin(nom, muscle) {
  const id = idExo(nom);
  if (!exercice(id)) etat.exercices.push({ id, nom, muscle: muscle || muscleDe(nom) });
  return id;
}
// Prépare les nouveaux champs (appelée au démarrage et après un import JSON)
function completerMuscu() {
  if (!etat.exercices) etat.exercices = [];
  if (!etat.programmes) etat.programmes = [];
  if (!etat.seances) etat.seances = [];
  if (!etat.repos) etat.repos = 120;
  if (!etat.reposExo) etat.reposExo = {}; // durée de repos choisie pour chaque exercice
  EXOS_PRETS.forEach(([nom, muscle]) => ajouterExoSiBesoin(nom, muscle));
}
completerMuscu();

function dateCourte(ms) {
  return new Date(ms).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
function ecrireKg(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }
function texteSeries(series) {
  return series.filter(s => s.t !== "w").map(s => ecrireKg(s.kg) + "×" + s.reps).join(" · ");
}
// Les séries de la dernière séance où on a fait cet exercice
function dernierePerf(idEx, avant) {
  for (let i = etat.seances.length - 1; i >= 0; i--) {
    const s = etat.seances[i];
    if (avant && s.debut >= avant) continue;
    const e = s.exos.find(x => x.ex === idEx);
    if (e) return { date: s.debut, series: e.series };
  }
  return null;
}

/* ----- Import du fichier Hevy (CSV) ----- */
// Lit un CSV avec des champs entre guillemets
function lireCSV(texte) {
  const lignes = [];
  let ligne = [], champ = "", entre = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (entre) {
      if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++; }
      else if (c === '"') entre = false;
      else champ += c;
    } else if (c === '"') entre = true;
    else if (c === ",") { ligne.push(champ); champ = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texte[i + 1] === "\n") i++;
      ligne.push(champ); champ = ""; lignes.push(ligne); ligne = [];
    } else champ += c;
  }
  if (champ || ligne.length) { ligne.push(champ); lignes.push(ligne); }
  const noms = lignes.shift().map(n => n.replace(/^﻿/, ""));
  return lignes.filter(l => l.length > 1).map(l => Object.fromEntries(noms.map((n, i) => [n, l[i] || ""])));
}
const MOIS = { jan: 1, janv: 1, fev: 2, fevr: 2, feb: 2, mar: 3, mars: 3, avr: 4, apr: 4, mai: 5, may: 5, juin: 6, jun: 6, juil: 7, jul: 7, aou: 8, aout: 8, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
// "20 déc. 2026, 18:25" -> millisecondes (ou null si on ne comprend pas)
function lireDateHevy(s) {
  const m = s.replace(",", " ").trim().split(/\s+/);
  if (m.length < 4) return null;
  const mois = MOIS[cle(m[1])];
  const [h, min] = m[3].split(":").map(Number);
  if (!mois) return null;
  return new Date(+m[2], mois - 1, +m[0], h, min).getTime();
}
function importerHevy(input) {
  const fichier = input.files[0];
  if (!fichier) return;
  const lecteur = new FileReader();
  lecteur.onload = () => {
    try {
      const lignes = lireCSV(lecteur.result);
      const groupes = {}; // une séance = un titre + une heure de début
      lignes.forEach(l => {
        const debut = lireDateHevy(l.start_time);
        if (!debut || !l.exercise_title) return;
        const cleS = l.title + "|" + debut;
        if (!groupes[cleS]) groupes[cleS] = { titre: l.title, debut, fin: lireDateHevy(l.end_time) || debut, lignes: [] };
        groupes[cleS].lignes.push(l);
      });
      let nouvelles = 0;
      Object.values(groupes).forEach(g => {
        if (etat.seances.some(s => s.debut === g.debut && s.titre === titreNet(g.titre))) return; // déjà importée
        const exos = [];
        g.lignes.forEach(l => {
          const id = ajouterExoSiBesoin(nomCanonique(l.exercise_title));
          let e = exos.find(x => x.ex === id);
          if (!e) { e = { ex: id, notes: l.exercise_notes || "", series: [] }; exos.push(e); }
          const kg = parseFloat(l.weight_kg) || 0, reps = parseInt(l.reps) || 0;
          if (!kg && !reps) return;
          e.series.push({ t: l.set_type === "warmup" ? "w" : l.set_type === "failure" ? "f" : l.set_type === "dropset" ? "d" : "n", kg, reps });
        });
        const utiles = exos.filter(e => e.series.length);
        if (!utiles.length) return;
        etat.seances.push({ id: "s" + g.debut, titre: titreNet(g.titre), debut: g.debut, fin: g.fin, exos: utiles });
        nouvelles++;
      });
      etat.seances.sort((a, b) => a.debut - b.debut);
      if (!etat.programmes.length) programmesDepuisHistorique();
      sauver();
      afficher();
      alert(nouvelles + " séances importées. Tes programmes ont été créés d'après tes dernières séances.");
    } catch (e) {
      alert("Fichier illisible : prends bien l'export CSV de Hevy.");
    }
    input.value = "";
  };
  lecteur.readAsText(fichier);
}
// "pull" -> "Pull", "Push 1" -> "Push"
function titreNet(t) {
  t = (t || "Séance").trim().replace(/\s+\d+$/, "");
  return t.charAt(0).toUpperCase() + t.slice(1);
}
// Crée un programme par type de séance fait récemment, d'après les DERNIÈRES séances
function programmesDepuisHistorique() {
  const derniere = etat.seances.length ? etat.seances[etat.seances.length - 1].debut : Date.now();
  const parTitre = {};
  etat.seances.forEach(s => (parTitre[s.titre] = parTitre[s.titre] || []).push(s));
  const programmes = [];
  Object.entries(parTitre).forEach(([titre, liste]) => {
    const recent = liste[liste.length - 1];
    if (derniere - recent.debut > 45 * 86400000) return; // type de séance abandonné : on l'ignore
    const trois = liste.slice(-3).reverse(); // les 3 dernières, la plus récente d'abord
    const compte = {}, ordre = [];
    trois.forEach(s => s.exos.forEach(e => {
      if (!compte[e.ex]) { compte[e.ex] = 0; ordre.push(e.ex); }
      compte[e.ex]++;
    }));
    // on garde les exercices faits dans au moins 2 des 3 dernières séances
    const exos = ordre.filter(id => compte[id] >= Math.min(2, trois.length));
    programmes.push({ id: "p-" + cle(titre).replace(/ /g, "-"), nom: titre, exos, dernier: recent.debut });
  });
  programmes.sort((a, b) => b.dernier - a.dernier);
  etat.programmes = programmes.map(({ dernier, ...p }) => p);
}

/* ----- Page Entraînement ----- */
function pageMuscu() {
  const en = etat.seanceEnCours;
  let h = `<h2>Entraînement</h2>`;
  if (en) {
    h += `<div class="carte"><b>Séance en cours : ${en.titre}</b>
      <button class="plein vert" onclick="aller('seance')">Reprendre</button>
      <button class="plein" onclick="abandonnerSeance()">Abandonner</button></div>`;
  }
  h += `<div class="categorie">Programmes</div>`;
  if (!etat.programmes.length) h += `<p class="petit">Aucun programme. Importe ton export Hevy ou crées-en un.</p>`;
  etat.programmes.forEach(p => {
    const derniere = etat.seances.filter(s => s.titre === p.nom).pop();
    h += `<div class="ligne"><span onclick="lancerSeance('${p.id}')" style="flex:1"><b>${p.nom}</b><br>
        <span class="petit">${p.exos.length} exercices${derniere ? " · fait le " + dateCourte(derniere.debut) : ""}</span></span>
      <button class="petit-bouton" onclick="ecranProgramme('${p.id}')">Modifier</button></div>`;
  });
  h += `<button class="plein vert" onclick="creerProgramme()">+ Nouveau programme</button>
    <button class="plein" onclick="aller('exercices')">Mes exercices</button>
    <p class="petit">Les muscles du personnage s'allument selon tes séries des 7 derniers jours.</p>
    <div class="categorie">Dernières séances</div>`;
  const dernieres = etat.seances.slice(-6).reverse();
  if (!dernieres.length) h += `<p class="petit">Aucune séance pour l'instant.</p>`;
  dernieres.forEach(s => {
    h += `<div class="ligne" onclick="ecranSeanceFaite('${s.id}')"><span><b>${s.titre}</b><br><span class="petit">${s.exos.length} exercices</span></span>
      <span class="petit">${dateCourte(s.debut)}</span></div>`;
  });
  h += `<button class="plein" onclick="aller('seances')">Tout l'historique</button>
    <div class="carte"><b>Import Hevy</b>
      <p class="petit">Dans Hevy : Profil → Paramètres → Exporter les données (fichier CSV).</p>
      <button class="plein" onclick="document.getElementById('fichierHevy').click()">Importer mon CSV Hevy</button>
      <input type="file" id="fichierHevy" accept=".csv,text/csv" style="display:none" onchange="importerHevy(this)">
      <button class="plein" onclick="recalculerProgrammes()">Refaire mes programmes d'après mes dernières séances</button></div>`;
  document.getElementById("contenu").innerHTML = h;
}
function recalculerProgrammes() {
  if (!confirm("Remplacer tes programmes par ceux calculés d'après tes dernières séances ?")) return;
  programmesDepuisHistorique();
  sauver();
  afficher();
}
function ecranSeanceFaite(id) {
  const s = etat.seances.find(x => x.id === id);
  let h = `<h2>${s.titre}</h2><p class="petit">${new Date(s.debut).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} · ${Math.round((s.fin - s.debut) / 60000)} min</p>`;
  s.exos.forEach(e => {
    h += `<div class="carte"><b>${nomExo(e.ex)}</b><br><span class="petit">${e.series.map(x => (x.t === "w" ? "(échauf.) " : "") + ecrireKg(x.kg) + "×" + x.reps + (x.t === "f" ? " (échec)" : "")).join(" · ")}</span>
      ${e.notes ? `<br><span class="petit">📝 ${e.notes}</span>` : ""}</div>`;
  });
  ouvrir(h + `<button class="plein" onclick="fermer()">Fermer</button>`);
}

/* ----- Programmes ----- */
function creerProgramme() {
  ouvrir(`<h2>Nouveau programme</h2>
    <input id="nomProg" placeholder="Nom (ex : Push)">
    <button class="plein vert" onclick="validerProgramme()">Créer</button>`);
}
function validerProgramme() {
  const nom = document.getElementById("nomProg").value.trim();
  if (!nom) return;
  const p = { id: "p" + Date.now(), nom, exos: [] };
  etat.programmes.push(p);
  sauver();
  ecranProgramme(p.id);
}
function ecranProgramme(id) {
  const p = etat.programmes.find(x => x.id === id);
  let h = `<h2>${p.nom}</h2>`;
  p.exos.forEach((ex, i) => {
    h += `<div class="ligne"><span>${nomExo(ex)}</span>
      <span><button class="petit-bouton" onclick="monterExoProgramme('${id}',${i})">↑</button>
      <button class="petit-bouton" onclick="retirerExoProgramme('${id}',${i})">✕</button></span></div>`;
  });
  if (!p.exos.length) h += `<p class="petit">Aucun exercice.</p>`;
  h += `<button class="plein vert" onclick="ecranChoixExo(ex => { p_ajouter('${id}', ex); })">+ Ajouter un exercice</button>
    <button class="plein" onclick="supprimerProgramme('${id}')">Supprimer ce programme</button>
    <button class="plein" onclick="fermer()">Terminé</button>`;
  ouvrir(h);
}
function p_ajouter(id, ex) {
  const p = etat.programmes.find(x => x.id === id);
  if (!p.exos.includes(ex)) p.exos.push(ex);
  sauver();
  ecranProgramme(id);
}
function monterExoProgramme(id, i) {
  const p = etat.programmes.find(x => x.id === id);
  if (i > 0) [p.exos[i - 1], p.exos[i]] = [p.exos[i], p.exos[i - 1]];
  sauver(); ecranProgramme(id);
}
function retirerExoProgramme(id, i) {
  etat.programmes.find(x => x.id === id).exos.splice(i, 1);
  sauver(); ecranProgramme(id);
}
function supprimerProgramme(id) {
  if (!confirm("Supprimer ce programme ? (tes séances passées restent)")) return;
  etat.programmes = etat.programmes.filter(x => x.id !== id);
  sauver(); fermer();
}

/* ----- Choisir / créer un exercice ----- */
let actionExo = null; // fonction appelée avec l'id de l'exercice choisi
function ecranChoixExo(action) {
  actionExo = action;
  ouvrir(`<h2>Choisir un exercice</h2>
    <input id="rechExo" placeholder="Chercher…" oninput="majListeExo()">
    <div id="listeExo"></div>
    <button class="plein vert" onclick="ecranCreerExo()">+ Créer un exercice</button>`);
  majListeExo();
}
function majListeExo() {
  const q = cle(document.getElementById("rechExo").value);
  let h = "";
  MUSCLES.forEach(m => {
    const liste = etat.exercices.filter(e => e.muscle === m && cle(e.nom).includes(q));
    if (!liste.length) return;
    h += `<div class="categorie">${m}</div>` + liste.map(e => `<div class="ligne" onclick="choisirExo('${e.id}')"><span>${e.nom}</span></div>`).join("");
  });
  document.getElementById("listeExo").innerHTML = h || `<p class="petit">Aucun exercice.</p>`;
}
function choisirExo(id) {
  const a = actionExo;
  fermer();
  if (a) a(id);
}
function ecranCreerExo() {
  ouvrir(`<h2>Nouvel exercice</h2>
    <input id="nomExo" placeholder="Nom (ex : Développé épaules machine)">
    <select id="muscleExo">${MUSCLES.map(m => `<option>${m}</option>`).join("")}</select>
    <button class="plein vert" onclick="validerCreerExo()">Créer</button>`);
}
function validerCreerExo() {
  const nom = document.getElementById("nomExo").value.trim();
  if (!nom) return;
  const id = ajouterExoSiBesoin(nom, document.getElementById("muscleExo").value);
  sauver();
  choisirExo(id);
}

/* ----- Page "Mes exercices" ----- */
function pageExercices() {
  let h = `<h2>Mes exercices</h2><button class="plein vert" onclick="actionExo=null;ecranCreerExo()">+ Créer un exercice</button>`;
  MUSCLES.forEach(m => {
    const liste = etat.exercices.filter(e => e.muscle === m);
    if (!liste.length) return;
    h += `<div class="categorie">${m}</div>`;
    liste.forEach(e => {
      const d = dernierePerf(e.id);
      h += `<div class="ligne" onclick="ecranExo('${e.id}')"><span>${e.nom}</span>
        <span class="petit">${d ? dateCourte(d.date) : "—"}</span></div>`;
    });
  });
  document.getElementById("contenu").innerHTML = h;
}
/* ----- Séance en cours ----- */
// Lance une séance à partir d'un programme (ou vide). Les séries sont pré-remplies avec la DERNIÈRE fois.
function lancerSeance(idProg) {
  if (etat.seanceEnCours && !confirm("Une séance est déjà en cours. La remplacer ?")) return;
  const p = idProg ? etat.programmes.find(x => x.id === idProg) : null;
  etat.seanceEnCours = { titre: p ? p.nom : "Séance libre", debut: Date.now(), exos: p ? p.exos.map(nouvelExoSeance) : [] };
  sauver();
  aller("seance");
}
function nouvelExoSeance(idEx) {
  const d = dernierePerf(idEx);
  // mêmes séries que la dernière fois (hors échauffement), sinon 3 séries vides
  let series = d ? d.series.filter(s => s.t !== "w").map(s => ({ t: "n", kg: s.kg, reps: s.reps, ok: false })) : [];
  if (!series.length) series = [0, 1, 2].map(() => ({ t: "n", kg: "", reps: "", ok: false }));
  return { ex: idEx, notes: "", series };
}
function abandonnerSeance() {
  if (!confirm("Abandonner la séance en cours ?")) return;
  etat.seanceEnCours = null;
  sauver();
  afficher();
}
// Durée de repos écrite comme dans Hevy : "3min 0s", "45s", "Désactivé"
function texteRepos(sec) {
  if (!sec) return "Désactivé";
  return sec >= 60 ? Math.floor(sec / 60) + "min " + (sec % 60) + "s" : sec + "s";
}
function reposDe(idEx) {
  return etat.reposExo[idEx] !== undefined ? etat.reposExo[idEx] : etat.repos;
}
// Résumé en haut de la séance : durée, volume (kg soulevés), nombre de séries validées
function statsSeance() {
  let volume = 0, nb = 0;
  etat.seanceEnCours.exos.forEach(e => e.series.forEach(x => {
    if (!x.ok || x.t === "w") return;
    nb++;
    volume += (+x.kg || 0) * (+x.reps || 0);
  }));
  return { volume: Math.round(volume), nb };
}
function pageSeance() {
  const s = etat.seanceEnCours;
  if (!s) { document.getElementById("contenu").innerHTML = `<h2>Pas de séance en cours</h2>`; return; }
  const st = statsSeance();
  let h = `<h2>${s.titre}</h2>
    <div class="stats-seance">
      <div><span class="petit">Durée</span><br><b id="chrono" class="chrono"></b></div>
      <div><span class="petit">Volume</span><br><b>${st.volume} kg</b></div>
      <div><span class="petit">Séries</span><br><b>${st.nb}</b></div>
    </div>
    ${schemaMuscles(s.exos.map(e => (exercice(e.ex) || {}).muscle))}`;
  s.exos.forEach((e, i) => {
    const d = dernierePerf(e.ex);
    // pour chaque série on retrouve celle de la dernière séance (échauffements avec échauffements, séries avec séries)
    const avant = d ? { w: d.series.filter(x => x.t === "w"), n: d.series.filter(x => x.t !== "w") } : { w: [], n: [] };
    let nW = 0, nN = 0;
    h += `<div class="carte exo-seance"><div class="ligne-titre"><b>${nomExo(e.ex)}</b>
        <button class="petit-bouton" onclick="menuExo(${i})">⋮</button></div>
      <div class="rangee"><button onclick="ecranRepos(${i})">⏱ Repos : ${texteRepos(reposDe(e.ex))}</button>
        <button onclick="basculerNote(${i})">📝 Note</button></div>
      ${e.notes || e.noteOuverte ? `<input class="notes" placeholder="Note sur cet exercice" value="${(e.notes || "").replace(/"/g, "&quot;")}" oninput="etat.seanceEnCours.exos[${i}].notes=this.value;sauver()">` : ""}
      <div class="serie entete"><span>Série</span><span>Précédent</span><span>kg</span><span>reps</span><span></span></div>`;
    e.series.forEach((x, j) => {
      const prec = x.t === "w" ? avant.w[nW++] : avant.n[nN++];
      const num = x.t === "w" ? "É" : x.t === "d" ? "D" : x.t === "f" ? "Éch" : nN;
      h += `<div class="serie ${x.ok ? "fait" : ""}">
        <button class="type" onclick="menuSerie(${i},${j})">${num}</button>
        <span class="prec">${prec ? ecrireKg(prec.kg) + "kg × " + prec.reps : "—"}</span>
        <input type="number" inputmode="decimal" placeholder="kg" value="${x.kg}" oninput="majSerie(${i},${j},'kg',this.value)">
        <input type="number" inputmode="numeric" placeholder="reps" value="${x.reps}" oninput="majSerie(${i},${j},'reps',this.value)">
        <button class="ok" onclick="validerSerie(${i},${j})">✓</button></div>`;
    });
    h += `<button class="plein" onclick="ajouterSerie(${i})">+ Ajouter une série</button></div>`;
  });
  h += `<button class="plein" onclick="basculerVerrou()">🔒 Écran verrouillé : ${etat.ecranVerrou ? "activé" : "désactivé"}</button>
    <button class="plein" onclick="ecranChoixExo(ajouterExoSeance)">+ Ajouter un exercice</button>
    <button class="plein vert" onclick="finirSeance()">Terminer la séance</button>
    <button class="plein" onclick="abandonnerSeance()">Abandonner la séance</button>
    <div style="height:90px"></div>`;
  document.getElementById("contenu").innerHTML = h;
  majChrono();
}
function basculerNote(i) {
  const e = etat.seanceEnCours.exos[i];
  e.noteOuverte = !e.noteOuverte;
  afficher();
}
// Choisir la durée de repos d'un exercice (retenue pour les prochaines séances)
function ecranRepos(i) {
  const e = etat.seanceEnCours.exos[i];
  const choix = [0, 15, 30, 45, 60, 75, 90, 105, 120, 150, 180, 210, 240, 270, 300, 360, 420, 480, 540, 600];
  const actuel = reposDe(e.ex);
  ouvrir(`<h2>Temps de repos</h2><p class="petit">${nomExo(e.ex)}</p>
    <div class="grille-repos">${choix.map(c => `<button class="${c === actuel ? "choisi" : ""}" onclick="choisirRepos(${i},${c})">${c ? texteRepos(c) : "Désactivé"}</button>`).join("")}</div>
    <div class="rangee"><input id="reposMin" type="number" inputmode="decimal" placeholder="Autre durée (minutes)"><button onclick="choisirRepos(${i}, Math.round(parseFloat(document.getElementById('reposMin').value.replace(',', '.')) * 60) || 0)">OK</button></div>`);
}
function choisirRepos(i, sec) {
  etat.reposExo[etat.seanceEnCours.exos[i].ex] = sec;
  sauver();
  fermer();
}
// Menu "⋮" d'un exercice
function menuExo(i) {
  ouvrir(`<h2>${nomExo(etat.seanceEnCours.exos[i].ex)}</h2>
    <button class="plein" onclick="deplacerExo(${i},-1)">↑ Monter</button>
    <button class="plein" onclick="deplacerExo(${i},1)">↓ Descendre</button>
    <button class="plein" onclick="ecranChoixExo(id => remplacerExo(${i}, id))">⇄ Remplacer l'exercice</button>
    <button class="plein" onclick="retirerExoSeance(${i});fermer()">✕ Retirer l'exercice</button>`);
}
function deplacerExo(i, sens) {
  const l = etat.seanceEnCours.exos, j = i + sens;
  if (j >= 0 && j < l.length) [l[i], l[j]] = [l[j], l[i]];
  sauver();
  fermer();
}
function remplacerExo(i, idEx) {
  etat.seanceEnCours.exos[i] = nouvelExoSeance(idEx);
  sauver();
  afficher();
}
// Menu d'une série : changer son type ou la supprimer
function menuSerie(i, j) {
  const t = etat.seanceEnCours.exos[i].series[j].t;
  const types = [["n", "Série normale"], ["w", "Échauffement"], ["d", "Dégressive (drop set)"], ["f", "Échec"]];
  ouvrir(`<h2>Type de série</h2>` + types.map(([c, nom]) => `<button class="plein ${c === t ? "vert" : ""}" onclick="typeSerie(${i},${j},'${c}')">${nom}</button>`).join("") +
    `<button class="plein" onclick="supprimerSerie(${i},${j})">🗑 Supprimer cette série</button>`);
}
function supprimerSerie(i, j) {
  etat.seanceEnCours.exos[i].series.splice(j, 1);
  sauver();
  fermer();
}
function majSerie(i, j, champ, valeur) {
  etat.seanceEnCours.exos[i].series[j][champ] = valeur === "" ? "" : parseFloat(valeur.replace(",", "."));
  sauver();
}
function typeSerie(i, j, t) {
  etat.seanceEnCours.exos[i].series[j].t = t;
  sauver();
  fermer();
}
function validerSerie(i, j) {
  const x = etat.seanceEnCours.exos[i].series[j];
  x.ok = !x.ok;
  sauver();
  const repos = reposDe(etat.seanceEnCours.exos[i].ex);
  if (x.ok && repos) lancerRepos(x.t === "w" ? Math.min(45, repos) : repos, i, j);
  afficher();
}
function ajouterSerie(i) {
  const e = etat.seanceEnCours.exos[i];
  const der = e.series[e.series.length - 1];
  e.series.push({ t: "n", kg: der ? der.kg : "", reps: der ? der.reps : "", ok: false });
  sauver(); afficher();
}
function retirerExoSeance(i) {
  etat.seanceEnCours.exos.splice(i, 1);
  sauver(); afficher();
}
function ajouterExoSeance(idEx) {
  etat.seanceEnCours.exos.push(nouvelExoSeance(idEx));
  sauver(); afficher();
}
function finirSeance() {
  const s = etat.seanceEnCours;
  // on ne garde que les séries validées (✓)
  const exos = s.exos.map(e => ({ ex: e.ex, notes: e.notes, series: e.series.filter(x => x.ok).map(x => ({ t: x.t, kg: +x.kg || 0, reps: +x.reps || 0 })) })).filter(e => e.series.length);
  if (!exos.length) { alert("Valide au moins une série avec ✓ avant de terminer."); return; }
  const battus = recordsBattus(exos); // à calculer AVANT d'ajouter la séance à l'historique
  etat.seances.push({ id: "s" + s.debut, titre: s.titre, debut: s.debut, fin: Date.now(), exos });
  etat.seances.sort((a, b) => a.debut - b.debut);
  etat.seanceEnCours = null;
  sauver();
  reposFin = 0;
  if (!battus.length) return retour();
  ouvrir(`<h2>🏆 Nouveaux records !</h2>` + battus.map(b => `<div class="carte">${b}</div>`).join("") +
    `<button class="plein vert" onclick="fermer();retour()">Super !</button>`);
}

/* ----- Chrono de la séance et minuteur de repos ----- */
setInterval(majChrono, 1000);
function majChrono() {
  const c = document.getElementById("chrono");
  if (!c || !etat.seanceEnCours) return;
  const sec = Math.floor((Date.now() - etat.seanceEnCours.debut) / 1000);
  c.textContent = Math.floor(sec / 3600) + ":" + String(Math.floor(sec / 60) % 60).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
}
let reposFin = 0, reposTotal = 1, sonRepos = null;
function lancerRepos(secondes, i, j) {
  reposFin = Date.now() + secondes * 1000;
  reposTotal = secondes;
  if (verrouActif()) demarrerVerrou(i, j);
  // le son doit être préparé pendant un toucher de l'utilisateur (règle de l'iPhone)
  if (!sonRepos && window.AudioContext) sonRepos = new AudioContext();
  if (sonRepos && sonRepos.state === "suspended") sonRepos.resume();
  barreRepos();
}
// La barre de repos est créée une seule fois (hors de la page) : on ne change que son texte
function barreRepos() {
  let b = document.getElementById("repos");
  if (!b) {
    b = document.createElement("div");
    b.id = "repos";
    b.innerHTML = `<div id="reposProgres"></div><span id="reposTemps"></span><small id="reposVerrou"></small>
      <button onclick="ajusterRepos(-15)">−15</button><button onclick="ajusterRepos(15)">+15</button><button onclick="reposFin=0">Passer</button>`;
    document.body.appendChild(b);
  }
  return b;
}
function bip() {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  if (!sonRepos) return;
  const o = sonRepos.createOscillator(), g = sonRepos.createGain();
  o.connect(g); g.connect(sonRepos.destination);
  o.frequency.value = 880; g.gain.value = 0.2;
  o.start(); o.stop(sonRepos.currentTime + 0.4);
}
setInterval(() => {
  const b = barreRepos();
  if (!reposFin) { b.style.display = "none"; if (verrouOuvert) arreterVerrou(); return; }
  const reste = Math.ceil((reposFin - Date.now()) / 1000);
  if (reste <= 0) { reposFin = 0; b.style.display = "none"; bip(); if (verrouOuvert) sonnerVerrou(); return; }
  b.style.display = "flex";
  document.getElementById("reposTemps").textContent = Math.floor(reste / 60) + ":" + String(reste % 60).padStart(2, "0");
  document.getElementById("reposProgres").style.width = Math.min(100, (1 - reste / reposTotal) * 100) + "%";
}, 250);


/* =====================================================================
   PROGRESSION : records, graphique par exercice, historique, lueur des muscles
   ===================================================================== */
// Meilleures valeurs d'un exercice dans l'historique (échauffements exclus)
//   kg = charge max · rm = "1 répétition max" estimée (formule d'Epley) · volume = meilleure série (kg × reps)
function records(idEx, series) {
  const r = { kg: 0, rm: 0, volume: 0 };
  const lire = liste => liste.forEach(x => {
    if (x.t === "w" || !x.reps) return;
    r.kg = Math.max(r.kg, x.kg);
    r.rm = Math.max(r.rm, x.kg * (1 + x.reps / 30));
    r.volume = Math.max(r.volume, x.kg * x.reps);
  });
  if (series) lire(series);
  else etat.seances.forEach(se => se.exos.filter(e => e.ex === idEx).forEach(e => lire(e.series)));
  return r;
}
// Compare la séance qu'on termine avec l'historique : liste des phrases "record battu"
function recordsBattus(exos) {
  const phrases = [];
  exos.forEach(e => {
    const avant = records(e.ex);
    if (!avant.kg) return; // première fois : pas de record à battre
    const neuf = records(e.ex, e.series);
    if (neuf.kg > avant.kg) phrases.push(`<b>${nomExo(e.ex)}</b><br>Charge max : ${ecrireKg(neuf.kg)} kg <span class="petit">(avant : ${ecrireKg(avant.kg)} kg)</span>`);
    else if (neuf.rm > avant.rm + 0.5) phrases.push(`<b>${nomExo(e.ex)}</b><br>Force estimée : ${ecrireKg(neuf.rm)} kg <span class="petit">(avant : ${ecrireKg(avant.rm)} kg)</span>`);
    else if (neuf.volume > avant.volume) phrases.push(`<b>${nomExo(e.ex)}</b><br>Meilleure série : ${ecrireKg(neuf.volume)} kg soulevés <span class="petit">(avant : ${ecrireKg(avant.volume)})</span>`);
  });
  return phrases;
}

// Courbe simple : points = [{ x: date en ms, y: valeur }]
function dessinerCourbe(canvas, points, couleur) {
  const g = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  g.clearRect(0, 0, W, H);
  g.font = "18px sans-serif";
  if (points.length < 2) {
    g.fillStyle = "#aaa";
    g.fillText("Il faut au moins 2 séances", 150, H / 2);
    return;
  }
  const ys = points.map(p => p.y);
  const min = Math.min(...ys) - 1, max = Math.max(...ys) + 1;
  const x0 = points[0].x, x1 = points[points.length - 1].x;
  const x = p => 50 + (p - x0) / (x1 - x0 || 1) * (W - 70);
  const y = v => H - 30 - (v - min) / (max - min) * (H - 60);
  g.fillStyle = "#aaa";
  g.fillText(ecrireKg(max), 2, 30);
  g.fillText(ecrireKg(min), 2, H - 30);
  g.fillText(dateCourte(x0), 50, H - 6);
  g.fillText(dateCourte(x1), W - 90, H - 6);
  g.strokeStyle = couleur; g.lineWidth = 3;
  g.beginPath();
  points.forEach((p, i) => i ? g.lineTo(x(p.x), y(p.y)) : g.moveTo(x(p.x), y(p.y)));
  g.stroke();
  g.fillStyle = couleur;
  points.forEach(p => { g.beginPath(); g.arc(x(p.x), y(p.y), 5, 0, 7); g.fill(); });
}

// Fiche d'un exercice : records + graphique de la charge max séance après séance
function ecranExo(id) {
  const fois = etat.seances.filter(s => s.exos.some(e => e.ex === id));
  const r = records(id);
  let h = `<h2>${nomExo(id)}</h2><div class="schema-exo">${schemaMuscles([exercice(id).muscle])}<span class="petit">Muscle travaillé : ${exercice(id).muscle}</span></div>`;
  if (!fois.length) h += `<p class="petit">Pas encore fait.</p>`;
  else {
    h += `<div class="carte"><b>🏆 Records</b><br>
      <span class="petit">Charge max : ${ecrireKg(r.kg)} kg · Force estimée : ${ecrireKg(r.rm)} kg · Meilleure série : ${ecrireKg(r.volume)} kg soulevés · ${fois.length} séances</span></div>
      <div class="categorie">Charge max par séance (kg)</div>
      <canvas id="courbeExo" width="600" height="300"></canvas>`;
    fois.slice(-6).reverse().forEach(s => {
      h += `<div class="ligne"><span class="petit">${dateCourte(s.debut)}</span><span class="petit">${texteSeries(s.exos.find(e => e.ex === id).series)}</span></div>`;
    });
  }
  ouvrir(h + `<button class="plein" onclick="fermer()">Fermer</button>`);
  const c = document.getElementById("courbeExo");
  if (c) dessinerCourbe(c, fois.map(s => ({ x: s.debut, y: records(id, s.exos.find(e => e.ex === id).series).kg })), "#22d3ee");
}

// Historique complet, mois par mois
function pageSeances() {
  let h = `<h2>Historique</h2>`;
  if (!etat.seances.length) h += `<p class="petit">Aucune séance.</p>`;
  let mois = "";
  etat.seances.slice().reverse().forEach(s => {
    const m = new Date(s.debut).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
    if (m !== mois) { mois = m; h += `<div class="categorie">${m}</div>`; }
    h += `<div class="ligne" onclick="ecranSeanceFaite('${s.id}')"><span><b>${s.titre}</b><br><span class="petit">${s.exos.length} exercices</span></span>
      <span class="petit">${dateCourte(s.debut)}</span></div>`;
  });
  document.getElementById("contenu").innerHTML = h;
}

// Quel muscle de l'appli correspond à quelle zone du personnage
const ZONE_MUSCLES = {
  epaules: ["Épaules"], trapezes: ["Dos"], pectoraux: ["Pectoraux"], bras: ["Biceps", "Triceps"],
  "avant-bras": ["Avant-bras"], abdos: ["Abdos"], obliques: ["Abdos"], cuisses: ["Jambes"], mollets: ["Jambes"],
};
// Lueur selon les séries faites sur les 7 derniers jours : 0 sans série, 1 à partir de 12 séries
function lueurEntrainement(zone) {
  const muscles = ZONE_MUSCLES[zone] || [];
  const depuis = Date.now() - 7 * 86400000;
  let n = 0;
  etat.seances.filter(s => s.debut >= depuis).forEach(s => s.exos.forEach(e => {
    const ex = exercice(e.ex);
    if (ex && muscles.includes(ex.muscle)) n += e.series.filter(x => x.t !== "w").length;
  }));
  return n ? 0.25 + 0.75 * Math.min(1, n / 12) : 0;
}



/* ----- Schéma des muscles travaillés (comme dans Hevy) : vue de face + vue de dos ----- */
// [muscle, centre x, centre y, largeur, hauteur] (mêmes unités que CADRE). ZONES_FACE : image 00, ZONES_DOS : image 17 (vue de dos)
const ZONES_FACE = [
  ["Épaules", 85, 290, 100, 80], ["Épaules", 395, 290, 100, 80],
  ["Pectoraux", 185, 330, 110, 80], ["Pectoraux", 300, 330, 110, 80],
  ["Biceps", 75, 440, 60, 150], ["Biceps", 410, 440, 60, 150],
  ["Avant-bras", 50, 600, 55, 150], ["Avant-bras", 435, 600, 55, 150],
  ["Abdos", 240, 440, 110, 150], ["Abdos", 150, 470, 45, 100], ["Abdos", 330, 470, 45, 100],
  ["Jambes", 170, 830, 110, 230], ["Jambes", 315, 830, 110, 230], ["Jambes", 140, 1030, 70, 170], ["Jambes", 350, 1030, 70, 170],
];
const ZONES_DOS = [
  ["Épaules", 110, 290, 100, 80], ["Épaules", 400, 295, 100, 80],
  ["Dos", 260, 260, 150, 90], ["Dos", 150, 400, 120, 160], ["Dos", 350, 400, 120, 160],
  ["Triceps", 60, 440, 60, 160], ["Triceps", 410, 440, 60, 160],
  ["Avant-bras", 40, 600, 55, 150], ["Avant-bras", 410, 600, 55, 150],
  ["Jambes", 240, 640, 250, 130], ["Jambes", 160, 800, 110, 200], ["Jambes", 320, 800, 110, 200], ["Jambes", 165, 955, 70, 150], ["Jambes", 350, 945, 70, 150],
];
// Une silhouette (face ou dos) avec les muscles de la liste "muscles" allumés
function silhouette(image, zones, muscles) {
  const allumes = zones.filter(([m]) => muscles.includes(m)).map(([, cx, cy, l, h]) => [cx, cy, l, h, 1]);
  return `<div class="mini-homme"><img src="homme/${image}.webp" alt=""><canvas class="muscles" data-src="homme/${image}.webp" data-zones='${JSON.stringify(allumes)}'></canvas></div>`;
}
function schemaMuscles(muscles) {
  return `<div class="schema">${silhouette("00", ZONES_FACE, muscles)}${silhouette("17", ZONES_DOS, muscles)}</div>`;
}


/* ----- Muscles "allumés" : on éclaire la peau elle-même, pas un nuage rouge par-dessus -----
   Pour chaque point de l'image, on regarde s'il est de la peau (pas le short, pas les cheveux, pas le fond)
   et s'il est dans une zone allumée. Si oui, on le rend rouge-orangé lumineux en gardant le relief du muscle. */
const imagesCache = {};
function chargerImage(src) {
  if (!imagesCache[src]) imagesCache[src] = new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
  return imagesCache[src];
}
// zones = [[centre x, centre y, largeur, hauteur, intensité de 0 à 1]] en unités de CADRE (480 x 1238)
async function peindreMuscles(canvas, src, zones) {
  const img = await chargerImage(src);
  canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  const g = canvas.getContext("2d");
  g.drawImage(img, 0, 0);
  if (!zones.length) return;
  const W = canvas.width, H = canvas.height, k = W / CADRE.l;
  const data = g.getImageData(0, 0, W, H), p = data.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const r = p[i], gr = p[i + 1], b = p[i + 2];
    if (p[i + 3] < 40 || r < 110 || gr < 0.45 * r) continue; // pas de la peau (fond, cheveux, short rouge)
    // force de la lueur : 1 au centre de la zone, qui s'éteint doucement sur les bords
    let w = 0;
    for (const [cx, cy, l, h, force] of zones) {
      const dx = (x / k - cx) / (l * 0.65), dy = (y / k - cy) / (h * 0.65);
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 1) w = Math.max(w, force * Math.min(1, (1 - d) * 2.2));
    }
    if (!w) continue;
    p[i] = Math.min(255, r + (255 - r) * w * 0.85);
    p[i + 1] = gr * (1 - 0.6 * w) + 30 * w;
    p[i + 2] = b * (1 - 0.75 * w) + 20 * w;
  }
  g.putImageData(data, 0, 0);
}
// Peint tous les canvas "muscles" de la page (on les remplit après chaque affichage)
function peindreTous() {
  document.querySelectorAll("canvas.muscles").forEach(c => {
    peindreMuscles(c, c.dataset.src, JSON.parse(c.dataset.zones || "[]"));
  });
}

/* ----- Écran verrouillé : le chrono et la prochaine série s'affichent comme un lecteur de musique -----
   Une appli web ne peut pas faire la "Live Activity" de Hevy. Astuce : on joue un son silencieux, et l'iPhone
   affiche alors sur l'écran verrouillé le titre (l'exercice), le texte (la prochaine série) et une barre de
   progression (le repos), avec des boutons -15 s / +15 s / suivant (= passer le repos).
   Inconvénient : pendant le repos, ça remplace le lecteur de musique. C'est donc désactivé par défaut. */
let verrouOuvert = false, lecteurVerrou = null, sonSilence = "", sonBip = "";
function verrouActif() { return !!etat.ecranVerrou && "mediaSession" in navigator; }
function basculerVerrou() {
  if (!etat.ecranVerrou && !confirm("Pendant le repos, l'écran verrouillé affichera ton chrono et la prochaine série À LA PLACE de ta musique (elle sera mise en pause). Activer ?")) return;
  etat.ecranVerrou = !etat.ecranVerrou;
  if (etat.ecranVerrou) {
    preparerLecteur();
    lecteurVerrou.src = fichierSon(1, 0);
    lecteurVerrou.play().then(() => lecteurVerrou.pause()).catch(() => {});
  }
  sauver();
  afficher();
}
// Fabrique un petit fichier son (WAV) : silence si freq = 0, sinon un bip
function fichierSon(secondes, freq) {
  const taux = 8000, n = Math.floor(taux * secondes);
  const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const texte = (pos, t) => [...t].forEach((c, k) => v.setUint8(pos + k, c.charCodeAt(0)));
  texte(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); texte(8, "WAVEfmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, taux, true); v.setUint32(28, taux * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); texte(36, "data"); v.setUint32(40, n * 2, true);
  for (let k = 0; k < n; k++) v.setInt16(44 + k * 2, freq ? Math.sin(2 * Math.PI * freq * k / taux) * 9000 : (Math.random() - 0.5) * 60, true);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}
// La prochaine série pas encore validée, après celle qu'on vient de faire (i, j)
function prochaineSerie(i, j) {
  const s = etat.seanceEnCours;
  for (let a = i || 0; a < s.exos.length; a++) {
    const e = s.exos[a];
    for (let b = (a === (i || 0) ? (j === undefined ? 0 : j + 1) : 0); b < e.series.length; b++) {
      const x = e.series[b];
      if (x.ok) continue;
      const detail = x.kg || x.reps ? " (" + ecrireKg(+x.kg || 0) + " kg × " + (x.reps || 0) + " répét.)" : "";
      return { titre: nomExo(e.ex), texte: "Suivante : " + (b + 1) + " sur " + e.series.length + detail };
    }
  }
  return { titre: "Dernière série faite", texte: "Tu peux terminer ta séance" };
}
// Le lecteur est créé une seule fois et accroché à la page (l'iPhone est plus coopératif comme ça)
function preparerLecteur() {
  if (lecteurVerrou) return;
  lecteurVerrou = document.createElement("audio");
  lecteurVerrou.setAttribute("playsinline", "");
  lecteurVerrou.preload = "auto";
  document.body.appendChild(lecteurVerrou);
}
function statutVerrou(texte) {
  const e = document.getElementById("reposVerrou");
  if (e) e.textContent = texte;
}
function demarrerVerrou(i, j) {
  preparerLecteur();
  sonSilence = sonSilence || fichierSon(10, 0);
  lecteurVerrou.loop = true;
  lecteurVerrou.onended = null;
  lecteurVerrou.src = sonSilence;
  verrouOuvert = true;
  statutVerrou("🔒 …");
  const p = prochaineSerie(i, j);
  // Le texte de l'écran verrouillé est posé une fois que le son joue vraiment
  lecteurVerrou.play().then(() => {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: p.titre, artist: p.texte, album: "Repos",
      artwork: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
    });
    const action = (nom, f) => { try { navigator.mediaSession.setActionHandler(nom, f); } catch (e) {} };
    action("seekbackward", () => ajusterRepos(-15));
    action("seekforward", () => ajusterRepos(15));
    action("nexttrack", () => { reposFin = 0; });
    action("pause", () => { reposFin = 0; });
    action("play", () => {});
    majPositionVerrou();
    statutVerrou("🔒 actif");
  }).catch(e => statutVerrou("🔒 refusé : " + (e.name || "erreur")));
}
// Met à jour la barre de progression de l'écran verrouillé
function majPositionVerrou() {
  if (!verrouOuvert || !navigator.mediaSession.setPositionState) return;
  const reste = Math.max(0, (reposFin - Date.now()) / 1000);
  try { navigator.mediaSession.setPositionState({ duration: reposTotal, position: Math.min(reposTotal, Math.max(0, reposTotal - reste)), playbackRate: 1 }); } catch (e) {}
}
function ajusterRepos(sec) {
  if (!reposFin) return;
  reposFin += sec * 1000;
  if (sec > 0) reposTotal += sec;
  majPositionVerrou();
}
// Fin du repos : un bip, puis on rend la main au lecteur de musique
function sonnerVerrou() {
  verrouOuvert = false;
  sonBip = sonBip || fichierSon(0.5, 880);
  lecteurVerrou.loop = false;
  lecteurVerrou.src = sonBip;
  lecteurVerrou.onended = () => { lecteurVerrou.pause(); navigator.mediaSession.metadata = null; };
  lecteurVerrou.play().catch(() => {});
}
function arreterVerrou() {
  verrouOuvert = false;
  if (lecteurVerrou) lecteurVerrou.pause();
  navigator.mediaSession.metadata = null;
}

// ---------- Démarrage (tout à la fin : tout le code ci-dessus doit être chargé avant le premier affichage) ----------
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
afficher();

