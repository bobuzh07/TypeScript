"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Formation = void 0;
// Classe Formation
var Formation = /** @class */ (function () {
    // Constructeur
    function Formation(intitule, nbrJours, stagiaires) {
        this._intitule = intitule;
        this._nbrJours = nbrJours;
        this._stagiaires = stagiaires;
    }
    Object.defineProperty(Formation.prototype, "intitule", {
        // Getters / Setters
        get: function () {
            return this._intitule;
        },
        set: function (intitule) {
            this._intitule = intitule;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "nbrJours", {
        get: function () {
            return this._nbrJours;
        },
        set: function (nbrJours) {
            this._nbrJours = nbrJours;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "stagiaires", {
        get: function () {
            return this._stagiaires;
        },
        set: function (stagiaires) {
            this._stagiaires = stagiaires;
        },
        enumerable: false,
        configurable: true
    });
    // Moyenne de la formation
    Formation.prototype.calculerMoyenneFormation = function () {
        if (this._stagiaires.length === 0)
            return 0;
        var somme = this._stagiaires.reduce(function (acc, stagiaire) { return acc + stagiaire.calculerMoyenne(); }, 0);
        return somme / this._stagiaires.length;
    };
    // Indice du meilleur stagiaire
    Formation.prototype.getIndexMax = function () {
        if (this._stagiaires.length === 0)
            return -1;
        var maxIndex = 0;
        var maxMoyenne = this._stagiaires[0].calculerMoyenne();
        for (var i = 1; i < this._stagiaires.length; i++) {
            var moyenne = this._stagiaires[i].calculerMoyenne();
            if (moyenne > maxMoyenne) {
                maxMoyenne = moyenne;
                maxIndex = i;
            }
        }
        return maxIndex;
    };
    // Afficher le meilleur stagiaire
    Formation.prototype.afficherNomMax = function () {
        var indexMax = this.getIndexMax();
        if (indexMax === -1) {
            console.log("Aucun stagiaire dans la formation.");
            return;
        }
        console.log("Le meilleur stagiaire est : ".concat(this._stagiaires[indexMax].nom));
    };
    // Afficher la note min du meilleur stagiaire
    Formation.prototype.afficherMinMax = function () {
        var indexMax = this.getIndexMax();
        if (indexMax === -1) {
            console.log("Aucun stagiaire dans la formation.");
            return;
        }
        console.log("La note minimale du meilleur stagiaire est : ".concat(this._stagiaires[indexMax].trouverMin()));
    };
    // Afficher la moyenne d’un stagiaire par nom
    Formation.prototype.trouverMoyenneParNom = function (nom) {
        var stagiaire = this._stagiaires.find(function (s) { return s.nom === nom; });
        if (stagiaire) {
            console.log("La moyenne de ".concat(nom, " est : ").concat(stagiaire.calculerMoyenne().toFixed(2)));
        }
        else {
            console.log("Aucun stagiaire trouv\u00E9 avec le nom ".concat(nom, "."));
        }
    };
    return Formation;
}());
exports.Formation = Formation;
