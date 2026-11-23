"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guardiao = void 0;
const Personagem_1 = require("./Personagem");
class Guardiao extends Personagem_1.Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa, protecao) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.protecao = protecao;
    }
    atacar3() {
        return `${this.nome} desferiu um golpe!`;
    }
    cura() {
        console.log(`${this.nome} foi curado.
            \n Vida de ${this.nome}: ${this.vida}`);
    }
}
exports.Guardiao = Guardiao;
