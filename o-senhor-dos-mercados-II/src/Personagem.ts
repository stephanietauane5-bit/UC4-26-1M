export class Personagem {
    protected nome:string
    protected vida:number
    protected vidaMaxima:number
    protected ataque:number
    protected defesa:number

    constructor(nome:string, vida:number, vidaMaxima:number, ataque:number, defesa:number){
        this.nome = nome
        this.vida = vida
        this.vidaMaxima = vidaMaxima
        this.ataque = ataque
        this.defesa = defesa
    }

    exibirStatus():string {
        return `Nome: ${this.nome}.
        Vida: ${this.vida}.
        Vida Máxima: ${this.vidaMaxima}.
        Ataque: ${this.ataque}.
        Defesa: ${this.defesa}.`
    }

   getNome():string{
    return this.nome
   }

   getVida():number{
    return this.vida
   }

   getVidaMaxima():number{
    return this.vidaMaxima
   }

   receberDano(valor: number): void {
      
        this.vida -= Math.abs(valor)
        if (this.vida < 0) {
            this.vida = 0
        }
      
    } 

    recuperarVida(valor: number): void {
        this.vida = Math.min(this.vidaMaxima, this.vida + Math.floor(Math.abs(valor)))
    }

    curar(valor: number): void {
        this.recuperarVida(10);
    }

    limitarVida(): void{
        if (this.vida < 0) {
            this.vida = 0
        }

        if (this.vida > this.vidaMaxima) {
            this.vida = this.vidaMaxima
        }
    }

    estarVivo(): boolean {
        return this.vida > 0
    }

    atacar(): string {
        return `${this.nome} está atacando!`
    }

    getAtaque(): number {
         return this.ataque
    }

    getDefesa(): number {
         return this.defesa
    }

    realizarAtaque(alvo: Personagem): void {
    if (!this.estarVivo()) {
        console.log(`${this.nome} está derrotado!`)
        return
    }

    const dano = Math.max(0, this.getAtaque() - alvo.getDefesa())

    alvo.receberDano(dano)

    console.log(`${this.nome} atacou ${alvo.nome}!`)
    console.log(`Dano causado: ${dano}`)
    console.log(`Vida restante: ${alvo.getVida()}`)
}

    atacarInimigo(personagem2:Personagem): void{
        personagem2.vida -= 0
        if(personagem2.vida < 0){
            personagem2.vida = 0
        }

        console.log(`O personagem ${personagem2.nome} foi atacado por ${this.nome}.
            \n Vida de ${personagem2.nome}: ${personagem2.vida}.`)
    }

    atacar1(personagem: Personagem): void {
        if(!this.estarVivo()) {
            console.log(`${this.nome} foi derrotado e não pode atacar!`)
            return;
        }
    }

    atacar2(personagem2: Personagem): void {
        if(!this.estarVivo()) {
            console.log(`${this.nome} foi derrotado e não pode atacar!`)
            return;
        }
    }
}