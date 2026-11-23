import { Personagem } from "./Personagem";

export class Inimigo extends Personagem {

    constructor(nome: string, vida: number, vidaMaxima: number, ataque: number, defesa: number) {
        super(nome, vida, vidaMaxima, ataque, defesa);
    }

}