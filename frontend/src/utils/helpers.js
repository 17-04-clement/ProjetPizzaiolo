// CONSTANTES :

const GENDERS = {
    Male: "Homme",
    Female: "Femme",
    Other: "Autre",
};

// Fonctions utilitaires :

// Fonction retournant les initiales de l'utilisateur
export function getInitiales(prenom, nom) {
    const p = String(prenom ?? "").trim();
    const n = String(nom ?? "").trim();

    if (!p || !n) return "";

    return (p[0] + "." + n[0] + ".").toUpperCase();
}

// Fonction pour mettre la première lettre en majuscule
export function capitalizeFirstLetter(stringValue) {
    if (typeof stringValue !== "string" || !stringValue) return "";

    return stringValue[0].toUpperCase() + stringValue.slice(1);
}

// Fonction utilitaire de mise en forme de la date de naissance de l'utilisateur
export function formatBirthDate(birthdayValue) {
    if (!birthdayValue || typeof birthdayValue !== "string") return "";

    const datePart = (birthdayValue ?? "").split("T")[0];

    const [year, month, day] = datePart.split("-");

    if (!year || !month || !day) return "";

    return `${day}/${month}/${year}`;
}

// Fonction utilitaire pour la traduction français du genre de l'utilisateur
export function formatGenderFR(genderValue) {
    return GENDERS[genderValue] ?? "Inconnu";
}
