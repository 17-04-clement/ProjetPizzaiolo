// Fonctions utilitaires

// fonction retourant les initials de l'utilisateur (de son nom et prénom)
export function getInitiales(prenom, nom) {
    const p = prenom?.trim();
    const n = nom?.trim();

    if (!p || !n) return "";

    return (p[0] + "." + n[0] + ".").toUpperCase();
}

// Fonction pour mettre la première lettre en majuscule
export function strUpperCaseFirst(stringValue) {
    // On convertit la valeur en string
    const string = String(stringValue); 
    
    // On vérifie si la chaîne n'est pas vide
    if (!string) return ""; 
    
    return (string[0].toUpperCase() + string.slice(1));
}

// Fonctions pour tester la sauvegarde et tester avec la connexion (avant de faire avec le backend) :
export function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

export function getUserCurent() {
    return JSON.parse(localStorage.getItem("userCurent")) || [];
}

// Fonction utilitaire de mise en forme d'une date de naissance
export function birthdayFormatting(birthdayValue) {
    // birthdayValue est de la forme : yyyy-mm-dd (et obligatoirement des chiffres)
    if (typeof birthdayValue !== "string") return "";

    // Vérifie le format exact YYYY-MM-DD
    const match = birthdayValue.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return "";

    const [, year, month, day] = match;

    return `${day}/${month}/${year}`;
}