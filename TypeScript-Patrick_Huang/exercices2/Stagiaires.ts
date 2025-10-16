// Classe Stagiaires
export class Stagiaires {
    private _nom: string;
    private _notes: number[];

    // Constructeur
    constructor(nom: string, notes: number[]) {
        this._nom = nom;
        this._notes = notes;
    }

    // Getters / Setters
    public get nom(): string {
        return this._nom;
    }
    public get notes(): number[] {
        return this._notes;
    }
    public set nom(nom: string) {
        this._nom = nom;
    }
    public set notes(notes: number[]) {
        this._notes = notes;
    }

    // Moyenne des notes
    public calculerMoyenne(): number {
        if (this._notes.length === 0) return 0;
        const somme = this._notes.reduce((acc, note) => acc + note, 0);
        return somme / this._notes.length;
    }

    // Note max
    public trouverMax(): number {
        if (this._notes.length === 0) return 0;
        return Math.max(...this._notes);
    }

    // Note min
    public trouverMin(): number {
        if (this._notes.length === 0) return 0;
        return Math.min(...this._notes);
    }
}
