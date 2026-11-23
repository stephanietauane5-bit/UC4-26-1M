import { Personagem } from "./Personagem";
import { IHabilidadeEspecial } from "./interface/IHabilidadeEspecial";

export class Guerreiro extends Personagem implements IHabilidadeEspecial{
    forcaExtra: number
    constructor(nome:string, vida:number, vidaMaxima:number, ataque:number, defesa:number, forcaExtra:number) {
        super(nome, vida, vidaMaxima, ataque, defesa)
        this.forcaExtra = forcaExtra
    }

    atacar1(): string {
        return `${this.nome} está atacando com sua espada!`
    }

    habilidadeEspecial(): void {
        console.log(`${this.nome} utilizou a sua habilidade especial.`)
    }
}