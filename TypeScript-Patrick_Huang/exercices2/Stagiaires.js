"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stagiaires = void 0;
// Classe Stagiaires
var Stagiaires = /** @class */ (function () {
    // Constructeur
    function Stagiaires(nom, notes) {
        this._nom = nom;
        this._notes = notes;
    }
    Object.defineProperty(Stagiaires.prototype, "nom", {
        // Getters / Setters
        get: function () {
            return this._nom;
        },
        set: function (nom) {
            this._nom = nom;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Stagiaires.prototype, "notes", {
        get: function () {
            return this._notes;
        },
        set: function (notes) {
            this._notes = notes;
        },
        enumerable: false,
        configurable: true
    });
    // Moyenne des notes
    Stagiaires.prototype.calculerMoyenne = function () {
        if (this._notes.length === 0)
            return 0;
        var somme = this._notes.reduce(function (acc, note) { return acc + note; }, 0);
        return somme / this._notes.length;
    };
    // Note max
    Stagiaires.prototype.trouverMax = function () {
        if (this._notes.length === 0)
            return 0;
        return Math.max.apply(Math, this._notes);
    };
    // Note min
    Stagiaires.prototype.trouverMin = function () {
        if (this._notes.length === 0)
            return 0;
        return Math.min.apply(Math, this._notes);
    };
    return Stagiaires;
}());
exports.Stagiaires = Stagiaires;
