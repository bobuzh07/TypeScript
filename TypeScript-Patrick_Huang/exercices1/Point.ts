export class Point {
  constructor(private abs: number, private ord: number) {}
  // Méthode pour accéder à l'abscisse et au ordonée du point
  getAbs(): number{
        return this.abs
    }

    getOrd(): number{
        return this.ord
    }
    
    //pour permettre une mise à jour sécurisée des coordonnée
    setAbs(value: number): void {
        this.abs = value;  
    }    
    
    setOrd(value: number): void {
        this.ord = value;
    }
    
    // formile pour calculer la distance  euclidienne entre deux points
    // Méthode statique pour calculer la distance entre deux coordonnées
    calculerDistance(p: Point): number {
        return Math.sqrt(Math.pow(this.abs - p.getAbs(), 2) + Math.pow(this.ord - p.getOrd(), 2));
    }
    static distance(x1: number, y1: number, x2: number, y2: number): number {
        return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
    }

    // Méthode pour calculer le milieu entre ce point et un autre
    calculerMilieu(p: Point): Point {
        const xM = (this.abs + p.getAbs()) / 2;
        const yM = (this.ord + p.getOrd()) / 2;
        return new Point(xM, yM);
    }
}