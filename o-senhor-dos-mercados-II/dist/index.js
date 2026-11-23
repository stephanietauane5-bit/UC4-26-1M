"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// importe tudo da biblioteca 'readline-sync'
// dentro de um objeto chamado 'readline'
// este objeto terá todos os atributos e métodos da biblioteca
const rl = __importStar(require("readline-sync"));
const Arqueiro_1 = require("./Arqueiro");
const Guardiao_1 = require("./Guardiao");
const Guerreiro_1 = require("./Guerreiro");
const Personagem_1 = require("./Personagem");
const Inimigo_1 = require("./Inimigo");
// const nome: string = rl.question("Digite seu nome: ")
// let executando: boolean = true;
// while(executando) {
//     console.log("==Menu==\n1 - Opção 1 \n2 - Opção 2\n3 - Opção 3\n4 - Sair")
//     const escolha:number = rl.questionInt("Escolha uma opção: ")
//     switch(escolha) {
//     case 1:
//         console.log("Voce escolheu a opção 1")
//     break
//     case 2:
//         console.log("Voce escolheu a opção 2")
//     break
//     case 3:
//         console.log("Voce escolheu a opção 3")
//     break
//     case 4:
//         console.log("Saindo...")
//     executando = false;
//     break;
//     default:
//         console.log("Voce escolheu uma opção inválida")
//     break
//   }
// }
const guerreiro = new Guerreiro_1.Guerreiro("Seu Zé", 100, 100, 70, 50, 50);
const arqueiro = new Arqueiro_1.Arqueiro("Diegolas", 100, 100, 70, 50, 75);
const guardiao = new Guardiao_1.Guardiao("Samuel", 100, 100, 70, 50, 60);
const personagem = new Personagem_1.Personagem("Fredo", 100, 100, 70, 50);
const inimigo = new Inimigo_1.Inimigo("Fiscal de Preço", 100, 100, 80, 45);
const inimigo2 = new Inimigo_1.Inimigo("Operador de Oferta", 120, 120, 25, 10);
const inimigo3 = new Inimigo_1.Inimigo("Balrog do Boleto", 200, 200, 35, 15);
const nome = rl.question("Digite o seu nome: ");
let executando = true;
let heroiEscolhido = null;
while (executando) {
    console.log("==Menu==");
    console.log("1 - Ver membros da Sociedade e seus atributos");
    console.log("2 - Escolher herói");
    console.log("3 - Enfrentar inimigo (Combate)");
    console.log("4 - Ver jornada");
    console.log("0 - Sair");
    const escolha = rl.questionInt("Escolha uma opção: ");
    switch (escolha) {
        case 1:
            console.log(guerreiro.exibirStatus());
            console.log(personagem.exibirStatus());
            console.log(arqueiro.exibirStatus());
            console.log(guardiao.exibirStatus());
            console.log("Visualizando os membros da sociedade...");
            break;
        case 2:
            console.log("\n--- ESCOLHER HERÓI ---");
            console.log("1 - Seu Zé (Guerreiro)");
            console.log("2 - Diegolas (Arqueiro)");
            console.log("3 - Samuel (Guardião)");
            const escolhaHeroi = rl.questionInt("Escolha o número do herói: ");
            if (escolhaHeroi === 1) {
                heroiEscolhido = guerreiro;
                console.log("Você escolheu o Guerreiro Seu Zé!");
            }
            else if (escolhaHeroi === 2) {
                heroiEscolhido = arqueiro;
                console.log("Você escolheu o Arqueiro Diegolas!");
            }
            else if (escolhaHeroi === 3) {
                heroiEscolhido = guardiao;
                console.log("Você escolheu o Guardião Samuel!");
            }
            else {
                console.log("Herói inexistente!");
                break;
            }
        case 3:
            console.log("\n--- ENFRENTAR INIMIGO (COMBATE) ---");
            console.log("1 - Atacar");
            console.log("2 - Habilidade especial");
            console.log("3 - Ver status dos inimigos");
            console.log("0 - Voltar");
            const escolhaCombate = rl.questionInt("Escolha uma acao: ");
            if (escolhaCombate === 1) {
                if (!heroiEscolhido) {
                    console.log("Você precisa escolher um herói primeiro!");
                    break;
                }
                console.log("\n--- Escolha o alvo para atacar ---");
                console.log("1 - Fiscal de Preço");
                console.log("2 - Operador de Oferta");
                console.log("3 - Balrog do Boleto");
                const alvoAlvo = rl.questionInt("Digite o numero do inimigo que deseja atacar: ");
                if (alvoAlvo === 1) {
                    console.log("Você atacou o Fiscal de Preço!");
                    if (inimigo.getVida() > 0) {
                        console.log("Contra-ataque do Fiscal de Preço realizado!");
                    }
                    else {
                        console.log("Vitória! Você derrotou o Fiscal de Preço!");
                    }
                }
                else if (alvoAlvo === 2) {
                    console.log("Você atacou o Operador de Oferta!");
                    if (inimigo2.getVida() > 0) {
                        console.log("Contra-ataque do Operador de Oferta realizado!");
                    }
                    else {
                        console.log("Vitória! Você derrotou o Operador de Oferta!");
                    }
                }
                else if (alvoAlvo === 3) {
                    console.log("Você atacou o Balrog do Boleto!");
                    if (inimigo3.getVida() > 0) {
                        console.log("Contra-ataque do Balrog do Boleto realizado!");
                    }
                    else {
                        console.log("Vitória! Você derrotou o chefe Balrog do Boleto!");
                        console.log("\n--- O DESTINO DO CUPOM ÚNICO ---");
                        console.log("Após a última batalha, Fredo chega ao Servidor da Perdição e salva o sistema.");
                        const opcaoReiniciar = rl.question("Deseja iniciar uma nova partida? (s/n): ");
                        if (opcaoReiniciar.toLowerCase() === "s") {
                            console.log("Reiniciando a jornada...");
                        }
                        else {
                            console.log("Obrigado por jogar!");
                            executando = false;
                        }
                    }
                }
                else {
                    console.log("Inimigo inexistente!");
                }
            }
            else if (escolhaCombate === 2) {
                if (!heroiEscolhido) {
                    console.log("Você precisa escolher um herói primeiro!");
                    break;
                }
                console.log("Você utilizou a habilidade especial!");
            }
            else if (escolhaCombate === 3) {
                inimigo.exibirStatus();
                inimigo2.exibirStatus();
                inimigo3.exibirStatus();
            }
            else if (escolhaCombate === 0) {
                console.log("Voltando ao menu principal...");
            }
            else {
                console.log("Opção inválida!");
            }
            break;
        case 4:
            console.log("\n--- VER JORNADA ---");
            console.log("Fredo olha para a esquerda: os depósitos da Rede Alfa.");
            console.log("Samuel olha para a direita: os caminhões da Rede Omega.");
            console.log("Seu Zé só quer saber onde tem café. A decisão agora é sua.");
            break;
        case 0:
            console.log("Saindo do jogo... Até logo!");
            executando = false;
            break;
        default:
            console.log("Opção inválida! Tente novamente.");
            break;
    }
}
console.log(guerreiro);
console.log(arqueiro);
console.log(guardiao);
console.log(personagem);
guerreiro.receberDano(80);
console.log(guerreiro.getVida());
arqueiro.receberDano(80);
console.log(arqueiro.getVida());
guardiao.receberDano(80);
console.log(guardiao.getVida());
personagem.receberDano(80);
console.log(personagem.getVida());
guerreiro.curar(50);
console.log(guerreiro.getVida());
arqueiro.curar(50);
console.log(arqueiro.getVida());
guardiao.curar(50);
console.log(guardiao.getVida());
personagem.curar(50);
console.log(personagem.getVida());
inimigo.receberDano(30);
console.log(inimigo.getVida());
const herois = [
    new Guerreiro_1.Guerreiro("Seu Zé", 100, 100, 70, 50, 50),
    new Arqueiro_1.Arqueiro("Diegolas", 100, 100, 70, 50, 75),
    new Guardiao_1.Guardiao("Samuel", 100, 100, 70, 50, 60)
];
const arqueiro1 = new Arqueiro_1.Arqueiro("Laura", 100, 100, 70, 50, 75);
const guardiao1 = new Guardiao_1.Guardiao("Evie", 100, 100, 70, 50, 75);
const guerreiro1 = new Guerreiro_1.Guerreiro("Reinaldo", 100, 100, 70, 50, 50);
arqueiro1.equiparUmItem();
guardiao1.cura();
guerreiro1.habilidadeEspecial();
