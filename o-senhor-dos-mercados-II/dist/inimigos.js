"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inimigo = void 0;
const Personagem_1 = require("./Personagem");
class Inimigo extends Personagem_1.Personagem {
    constructor(nome, vida, VidaMaxima, ataque, defesa) {
        super(nome, vida, vidaMaxima, ataque, defesa);
    }
}
exports.Inimigo = Inimigo;
