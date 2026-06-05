import MiniLuaVisitor from './MiniLuaVisitor.js';

export default class MiniLuaVisitorImpl extends MiniLuaVisitor {
  constructor() {
    super();
    this.memoria = {}; // Diccionario global de variables. Ej: { i: 1, total: 10 }
    this.limiteIteraciones = 10000; // Protección simple contra bucles infinitos
  }

  // programa: instruccion+ EOF
  visitPrograma(ctx) {
    ctx.instruccion().forEach(inst => this.visit(inst));
  }

  // instruccion: asignacion | imprimir | mientras
  visitInstruccion(ctx) {
    return this.visit(ctx.getChild(0));
  }

  // asignacion: ID IGUAL expresion PUNTO_COMA
  visitAsignacion(ctx) {
    const nombreVariable = ctx.ID().getText();
    const valor = this.visit(ctx.expresion());
    this.memoria[nombreVariable] = valor;
  }

  // imprimir: PRINT PAR_IZQ expresion PAR_DER PUNTO_COMA
  visitImprimir(ctx) {
    const valor = this.visit(ctx.expresion());
    console.log(`> ${valor}`);
  }

  // mientras: WHILE expresion DO instruccion+ END
  visitMientras(ctx) {
    let vueltas = 0;

    while (this.visit(ctx.expresion()) !== 0) {
      vueltas++;

      if (vueltas > this.limiteIteraciones) {
        throw new Error('Posible bucle infinito: se superó el límite de iteraciones.');
      }

      ctx.instruccion().forEach(inst => this.visit(inst));
    }
  }

  // expresion: expresion op=(MULT | DIV) expresion # MulDiv
  visitMulDiv(ctx) {
    const izquierda = this.visit(ctx.expresion(0));
    const derecha = this.visit(ctx.expresion(1));
    const operador = ctx.op.text;

    if (operador === '*') {
      return izquierda * derecha;
    }

    if (derecha === 0) {
      throw new Error('No se puede dividir por cero.');
    }

    return izquierda / derecha;
  }

  // expresion: expresion op=(SUMA | RESTA) expresion # AddSub
  visitAddSub(ctx) {
    const izquierda = this.visit(ctx.expresion(0));
    const derecha = this.visit(ctx.expresion(1));
    const operador = ctx.op.text;

    if (operador === '+') {
      return izquierda + derecha;
    }

    return izquierda - derecha;
  }

  // Comparaciones: devuelven 1 si es verdadero y 0 si es falso
  visitComparacion(ctx) {
    const izquierda = this.visit(ctx.expresion(0));
    const derecha = this.visit(ctx.expresion(1));
    const operador = ctx.op.text;

    switch (operador) {
      case '<':
        return izquierda < derecha ? 1 : 0;
      case '>':
        return izquierda > derecha ? 1 : 0;
      case '<=':
        return izquierda <= derecha ? 1 : 0;
      case '>=':
        return izquierda >= derecha ? 1 : 0;
      case '==':
        return izquierda === derecha ? 1 : 0;
      case '!=':
        return izquierda !== derecha ? 1 : 0;
      default:
        throw new Error(`Operador de comparación desconocido: ${operador}`);
    }
  }

  // NUMERO
  visitNumero(ctx) {
    return Number(ctx.NUMERO().getText());
  }

  // ID
  visitVariable(ctx) {
    const nombreVariable = ctx.ID().getText();

    if (!(nombreVariable in this.memoria)) {
      throw new Error(`La variable '${nombreVariable}' no existe.`);
    }

    return this.memoria[nombreVariable];
  }

  // '(' expresion ')'
  visitParentesis(ctx) {
    return this.visit(ctx.expresion());
  }
}
