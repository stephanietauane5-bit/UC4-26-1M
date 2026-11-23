import { Personagem } from "./Personagem";
import { IEquipavel } from "./interface/IEquipavel";

export class Arqueiro extends Personagem implements IEquipavel{
    precisao: number

    constructor(nome:string, vida:number, vidaMaxima:number, ataque:number, defesa:number, precisao:number) {
        super(nome, vida, vidaMaxima, ataque, defesa)
        this.precisao = precisao
    }

    atacar2(): string {
        return `${this.nome} está disparando suas flechas!`
    }

    equiparUmItem(): void {
        console.log(`${this.nome} equipou seu arco!`)
    }
}