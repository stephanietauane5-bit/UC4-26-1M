import { Personagem } from "./Personagem";
import { ICuravel } from "./interface/ICuravel";

export class Guardiao extends Personagem implements ICuravel{
    protecao: number
    
    constructor(nome:string, vida:number, vidaMaxima:number, ataque:number, defesa:number, protecao:number) {
        super(nome, vida, vidaMaxima, ataque, defesa)
        this.protecao = protecao
    }

    atacar3(): string {
        return `${this.nome} desferiu um golpe!`
    }

    cura(): void {
        console.log(`${this.nome} foi curado.
            \n Vida de ${this.nome}: ${this.vida}`)
    }

}