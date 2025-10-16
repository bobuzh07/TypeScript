import { Personne } from "./Personne.js";
import { Adresse } from "./Adresse.js";

export class ListePersonnes {
  private personnes: Personne[];

  constructor(personnes: Personne[]) {
    this.personnes = personnes;
  }

  // Getter / Setter
  getPersonnes(): Personne[] {
    return this.personnes;
  }

  setPersonnes(personnes: Personne[]): void {
    this.personnes = personnes;
  }

  // 3️⃣ findByNom
  findByNom(s: string): Personne | null {
    for (const p of this.personnes) {
      if (p.getNom() === s) {
        return p;
      }
    }
    return null;
  }

  // 4️⃣ findByCodePostal
  findByCodePostal(cp: string): boolean {
    for (const p of this.personnes) {
      for (const a of p.getAdresses()) {
        if (a.getCodePostal() === cp) {
          return true;
        }
      }
    }
    return false;
  }

  // 5️⃣ countPersonneVille
  countPersonneVille(ville: string): number {
    let count = 0;
    for (const p of this.personnes) {
      if (p.getAdresses().some(a => a.getVille() === ville)) {
        count++;
      }
    }
    return count;
  }

  // 6️⃣ editPersonneNom
  editPersonneNom(oldNom: string, newNom: string): void {
    for (const p of this.personnes) {
      if (p.getNom() === oldNom) {
        p.setNom(newNom);
      }
    }
  }

  // 7️⃣ editPersonneVille
  editPersonneVille(nom: string, newVille: string): void {
    for (const p of this.personnes) {
      if (p.getNom() === nom) {
        for (const a of p.getAdresses()) {
          a.setVille(newVille);
        }
      }
    }
  }
}
