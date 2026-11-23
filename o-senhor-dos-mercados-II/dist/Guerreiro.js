"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guerreiro = void 0;
const Personagem_1 = require("./Personagem");
class Guerreiro extends Personagem_1.Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa, forcaExtra) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.forcaExtra = forcaExtra;
    }
    atacar1() {
        return `${this.nome} está atacando com sua espada!`;
    }
    habilidadeEspecial() {
        console.log(`${this.nome} utilizou a sua habilidade especial.`);
    }
}
exports.Guerreiro = Guerreiro;
