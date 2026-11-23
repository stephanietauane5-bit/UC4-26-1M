"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arqueiro = void 0;
const Personagem_1 = require("./Personagem");
class Arqueiro extends Personagem_1.Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa, precisao) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.precisao = precisao;
    }
    atacar2() {
        return `${this.nome} está disparando suas flechas!`;
    }
    equiparUmItem() {
        console.log(`${this.nome} equipou seu arco!`);
    }
}
exports.Arqueiro = Arqueiro;
