"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personagem = void 0;
class Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        this.nome = nome;
        this.vida = vida;
        this.vidaMaxima = vidaMaxima;
        this.ataque = ataque;
        this.defesa = defesa;
    }
    exibirStatus() {
        return `Nome: ${this.nome}.
        Vida: ${this.vida}.
        Vida Máxima: ${this.vidaMaxima}.
        Ataque: ${this.ataque}.
        Defesa: ${this.defesa}.`;
    }
    getVida() {
        return this.vida;
    }
    getVidaMaxima() {
        return this.vidaMaxima;
    }
    receberDano(valor) {
        this.vida -= Math.abs(valor);
        if (this.vida < 0) {
            this.vida = 0;
        }
    }
    curar(valor) {
        if (valor > 0) {
            this.vida += valor;
            if (this.vida > this.vidaMaxima) {
                this.vida = this.vidaMaxima;
            }
        }
    }
    limitarVida() {
        if (this.vida < 0) {
            this.vida = 0;
        }
        if (this.vida > this.vidaMaxima) {
            this.vida = this.vidaMaxima;
        }
    }
    estarVivo() {
        return this.vida > 0;
    }
    atacar() {
        return `${this.nome} está atacando!`;
    }
    getAtaque() {
        return this.ataque;
    }
    getDefesa() {
        return this.defesa;
    }
    realizarAtaque(alvo) {
        if (!this.estarVivo()) {
            console.log(`${this.nome} está derrotado!`);
            return;
        }
        const dano = Math.max(0, this.getAtaque() - alvo.getDefesa());
        alvo.receberDano(dano);
        console.log(`${this.nome} atacou ${alvo.nome}!`);
        console.log(`Dano causado: ${dano}`);
        console.log(`Vida restante: ${alvo.getVida()}`);
    }
    atacarInimigo(personagem2) {
        personagem2.vida -= 0;
        if (personagem2.vida < 0) {
            personagem2.vida = 0;
        }
        console.log(`O personagem ${personagem2.nome} foi atacado por ${this.nome}.
            \n Vida de ${personagem2.nome}: ${personagem2.vida}.`);
    }
    atacar1(personagem) {
        if (!this.estarVivo()) {
            console.log(`${this.nome} foi derrotado e não pode atacar!`);
            return;
        }
    }
    atacar2(personagem2) {
        if (!this.estarVivo()) {
            console.log(`${this.nome} foi derrotado e não pode atacar!`);
            return;
        }
    }
}
exports.Personagem = Personagem;
