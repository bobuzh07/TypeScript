import { Adresse } from "./Adresse.js";

export class Personne {
  private nom: string;
  private sexe: string; // 'M' ou 'F'
  private adresses: Adresse[];

  constructor(nom: string, sexe: string, adresses: Adresse[]) {
    this.nom = nom;
    this.sexe = sexe;
    this.adresses = adresses;
  }

  // Getters
  getNom(): string {
    return this.nom;
  }

  getSexe(): string {
    return this.sexe;
  }

  getAdresses(): Adresse[] {
    return this.adresses;
  }

  // Setters
  setNom(nom: string): void {
    this.nom = nom;
  }

  setSexe(sexe: string): void {
    this.sexe = sexe;
  }

  setAdresses(adresses: Adresse[]): void {
    this.adresses = adresses;
  }
}
