import { Stagiaires } from "./Stagiaires";

// Classe Formation
export class Formation {
    private _intitule: string;
    private _nbrJours: number;
    private _stagiaires: Stagiaires[];

    // Constructeur
    constructor(intitule: string, nbrJours: number, stagiaires: Stagiaires[]) {
        this._intitule = intitule;
        this._nbrJours = nbrJours;
        this._stagiaires = stagiaires;
    }

    // Getters / Setters
    public get intitule(): string {
        return this._intitule;
    }
    public get nbrJours(): number {
        return this._nbrJours;
    }
    public get stagiaires(): Stagiaires[] {
        return this._stagiaires;
    }

    public set intitule(intitule: string) {
        this._intitule = intitule;
    }
    public set nbrJours(nbrJours: number) {
        this._nbrJours = nbrJours;
    }
    public set stagiaires(stagiaires: Stagiaires[]) {
        this._stagiaires = stagiaires;
    }

    // Moyenne de la formation
    public calculerMoyenneFormation(): number {
        if (this._stagiaires.length === 0) return 0;
        const somme = this._stagiaires.reduce(
            (acc, stagiaire) => acc + stagiaire.calculerMoyenne(),
            0
        );
        return somme / this._stagiaires.length;
    }

    // Indice du meilleur stagiaire
    public getIndexMax(): number {
        if (this._stagiaires.length === 0) return -1;
        let maxIndex = 0;
        let maxMoyenne = this._stagiaires[0].calculerMoyenne();

        for (let i = 1; i < this._stagiaires.length; i++) {
            const moyenne = this._stagiaires[i].calculerMoyenne();
            if (moyenne > maxMoyenne) {
                maxMoyenne = moyenne;
                maxIndex = i;
            }
        }
        return maxIndex;
    }

    // Afficher le meilleur stagiaire
    public afficherNomMax(): void {
        const indexMax = this.getIndexMax();
        if (indexMax === -1) {
            console.log("Aucun stagiaire dans la formation.");
            return;
        }
        console.log(`Le meilleur stagiaire est : ${this._stagiaires[indexMax].nom}`);
    }

    // Afficher la note min du meilleur stagiaire
    public afficherMinMax(): void {
        const indexMax = this.getIndexMax();
        if (indexMax === -1) {
            console.log("Aucun stagiaire dans la formation.");
            return;
        }
        console.log(
            `La note minimale du meilleur stagiaire est : ${this._stagiaires[indexMax].trouverMin()}`
        );
    }

    // Afficher la moyenne d’un stagiaire par nom
    public trouverMoyenneParNom(nom: string): void {
        const stagiaire = this._stagiaires.find((s) => s.nom === nom);
        if (stagiaire) {
            console.log(
                `La moyenne de ${nom} est : ${stagiaire.calculerMoyenne().toFixed(2)}`
            );
        } else {
            console.log(`Aucun stagiaire trouvé avec le nom ${nom}.`);
        }
    }
}
