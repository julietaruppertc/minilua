# MiniLua - Intérprete con ANTLR4

Proyecto de práctica para implementar un subconjunto de Lua usando ANTLR4 y JavaScript.

## Características

- Asignación de variables.
- `print(expresion);`
- Bucle `while expresion do ... end`.
- Expresiones aritméticas con `+`, `-`, `*`, `/`.
- Paréntesis.
- Comparaciones opcionales: `<`, `>`, `<=`, `>=`, `==`, `!=`.
- Manejo de errores: variables no definidas, división por cero y posible bucle infinito.

## Instalación

```bash
npm install
```

## Generar Lexer, Parser y Visitor

El archivo `antlr-4.13.1-complete.jar` debe estar en la carpeta del proyecto.

```bash
npm run build
```

## Ejecutar

```bash
npm start
```

También se pueden ejecutar los programas de prueba:

```bash
npm run start:1
npm run start:2
npm run start:3
npm run start:error
```
