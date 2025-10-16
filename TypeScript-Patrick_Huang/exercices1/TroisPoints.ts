import { Point } from './Point';

// Classe représentant un ensemble de trois points dans le plan
export class TroisPoints {
  constructor(private premier: Point,private deuxieme: Point,private troisieme: Point) {}
  
  // Méthode d'accès aux point — utile pour lire les valeur sans exposer directement la propriété
  getPremier(): Point {
    return this.premier;
  }

  getDeuxieme(): Point {
    return this.deuxieme;
  }

  getTroisieme(): Point {
    return this.troisieme;
  }
  
  // Méthode pour modifier les point — j'ai fait ça pour permettre une mise à jour contrôlée
  setPremier(p: Point): void {
    this.premier = p;
  }

  setDeuxieme(p: Point): void {
    this.deuxieme = p;
  }

  setTroisieme(p: Point): void {
    this.troisieme = p;
  }

  // Méthode pour tester si les trois points sont alignés
  // J'ai ajouté une tolérance (1e-10) pour compenser les erreurs de calcul flottant
  TesterAlignement(): boolean {
    const AB = this.premier.calculerDistance(this.deuxieme);
    const AC = this.premier.calculerDistance(this.troisieme);
    const BC = this.deuxieme.calculerDistance(this.troisieme);
    return (
      Math.abs(AB - (AC + BC)) < 1e-10 ||
      Math.abs(AC - (AB + BC)) < 1e-10 ||
      Math.abs(BC - (AB + AC)) < 1e-10
    );
  }
    // J'ai comparé les longueurs des côtés pour voir si au moins deux sont égaux
    // Retourne vrai si deux côtés ont la même longueur
    estIsocele(): boolean {
        const AB = this.premier.calculerDistance(this.deuxieme);
        const AC = this.premier.calculerDistance(this.troisieme);
        const BC = this.deuxieme.calculerDistance(this.troisieme);return AB === AC || AB === BC || AC === BC;
  }
}