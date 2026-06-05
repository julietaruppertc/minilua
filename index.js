import fs from 'fs';
import antlr4 from 'antlr4';
import MiniLuaLexer from './MiniLuaLexer.js';
import MiniLuaParser from './MiniLuaParser.js';
import MiniLuaVisitorImpl from './MiniLuaVisitorImpl.js';

// Permite ejecutar: npm start input1.txt
// Si no se pasa archivo, usa input.txt
const archivoEntrada = process.argv[2] || 'input.txt';
const codigoFuente = fs.readFileSync(archivoEntrada, 'utf8');

const chars = new antlr4.InputStream(codigoFuente);
const lexer = new MiniLuaLexer(chars);
const tokens = new antlr4.CommonTokenStream(lexer);
const parser = new MiniLuaParser(tokens);
parser.buildParseTrees = true;

const reportarError = (linea, msg) => {
  throw new Error(`Línea ${linea}: ${msg}`);
};

lexer.removeErrorListeners();
lexer.addErrorListener({
  syntaxError: (rec, sym, line, col, msg) => reportarError(line, `Léxico: ${msg}`)
});

parser.removeErrorListeners();
parser.addErrorListener({
  syntaxError: (rec, sym, line, col, msg) => reportarError(line, `Sintáctico: ${msg}`)
});

try {
  console.log('✅ Código válido. Ejecutando...\n');

  const arbol = parser.programa();
  const interprete = new MiniLuaVisitorImpl();
  interprete.visit(arbol);

  console.log('\n--- Estado final de la memoria ---');
  console.log(interprete.memoria);
} catch (error) {
  console.error(`\n❌ ERROR: ${error.message}`);
  process.exit(1);
}
