"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = void 0;
// main.ts
var Stagiaires_1 = require("./Stagiaires");
var Formation_1 = require("./Formation");
var main = /** @class */ (function () {
    function main() {
    }
    main.main = function () {
        console.log("start programme");
        var s1 = new Stagiaires_1.Stagiaires("Alice", [12, 15, 18]);
        var s2 = new Stagiaires_1.Stagiaires("Bob", [10, 14, 11]);
        var s3 = new Stagiaires_1.Stagiaires("Charlie", [16, 17, 19]);
        var stagiaire = [s1, s2, s3];
        var formation = new Formation_1.Formation("TypeScript", 90, stagiaire);
        // Afficher les moyennes, min et max de chaque stagiaire
        console.log("=== Vérification des stagiaires ===");
        console.log("".concat(s1.nom, " - Moyenne: ").concat(s1.calculerMoyenne(), " | Max: ").concat(s1.trouverMax(), " | Min: ").concat(s1.trouverMin()));
        console.log("".concat(s2.nom, " - Moyenne: ").concat(s2.calculerMoyenne(), " | Max: ").concat(s2.trouverMax(), " | Min: ").concat(s2.trouverMin()));
        console.log("".concat(s3.nom, " - Moyenne: ").concat(s3.calculerMoyenne(), " | Max: ").concat(s3.trouverMax(), " | Min: ").concat(s3.trouverMin()));
        console.log("\n=== Vérification de la formation ===");
        console.log("Intitul\u00E9 : ".concat(formation.intitule));
        console.log("Nombre de jours : ".concat(formation.nbrJours));
        console.log("Moyenne de la formation : ".concat(formation.calculerMoyenneFormation().toFixed(2)));
        // Test des autres méthodes
        console.log("\n=== Tests des méthodes de Formation ===");
        formation.afficherNomMax(); // affiche le nom du meilleur stagiaire
        formation.afficherMinMax(); // affiche la note min du meilleur stagiaire
        formation.trouverMoyenneParNom("Alice"); // affiche la moyenne d’un stagiaire
        formation.trouverMoyenneParNom("Bob");
        formation.trouverMoyenneParNom("Inconnu"); // test avec un nom inexistant
    };
    return main;
}());
exports.main = main;
