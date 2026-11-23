"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OperadorDeOfertas = void 0;
const Inimigo_1 = require("./Inimigo");
class OperadorDeOfertas extends Inimigo_1.Inimigo {
    constructor() {
        super("Operador de Ofertas", 120, 120, 25, 10);
    }
}
exports.OperadorDeOfertas = OperadorDeOfertas;
