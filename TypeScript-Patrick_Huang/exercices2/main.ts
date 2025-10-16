// main.ts
import { Stagiaires } from "./Stagiaires";
import { Formation } from "./Formation";
export class main{
    public static main():void{
    console.log("start programme");
    const s1 = new Stagiaires("Alice", [12, 15, 18]);
    const s2 = new Stagiaires("Bob", [10, 14, 11]);
    const s3 = new Stagiaires("Charlie", [16, 17, 19]);
    const stagiaire=[s1,s2,s3];
    const formation = new Formation("TypeScript",90,stagiaire);
    // Afficher les moyennes, min et max de chaque stagiaire
    console.log("=== Vérification des stagiaires ===");
    console.log(`${s1.nom} - Moyenne: ${s1.calculerMoyenne()} | Max: ${s1.trouverMax()} | Min: ${s1.trouverMin()}`);
    console.log(`${s2.nom} - Moyenne: ${s2.calculerMoyenne()} | Max: ${s2.trouverMax()} | Min: ${s2.trouverMin()}`);
    console.log(`${s3.nom} - Moyenne: ${s3.calculerMoyenne()} | Max: ${s3.trouverMax()} | Min: ${s3.trouverMin()}`);
    console.log("\n=== Vérification de la formation ===");
    console.log(`Intitulé : ${formation.intitule}`);
    console.log(`Nombre de jours : ${formation.nbrJours}`);
    console.log(`Moyenne de la formation : ${formation.calculerMoyenneFormation().toFixed(2)}`);
    // Test des autres méthodes
    console.log("\n=== Tests des méthodes de Formation ===");
    formation.afficherNomMax();      // affiche le nom du meilleur stagiaire
    formation.afficherMinMax();      // affiche la note min du meilleur stagiaire
    formation.trouverMoyenneParNom("Alice");  // affiche la moyenne d’un stagiaire
    formation.trouverMoyenneParNom("Bob");
    formation.trouverMoyenneParNom("Inconnu"); // test avec un nom inexistant

}
}
