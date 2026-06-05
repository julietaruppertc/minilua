grammar MiniLua;

// ============ 1. REGLAS DEL PARSER (van en minúsculas) ============
programa
    : instruccion+ EOF
    ;

instruccion
    : asignacion
    | imprimir
    | mientras
    ;

asignacion
    : ID IGUAL expresion PUNTO_COMA
    ;

imprimir
    : PRINT PAR_IZQ expresion PAR_DER PUNTO_COMA
    ;

mientras
    : WHILE expresion DO instruccion+ END
    ;

// Alternativas etiquetadas para el Visitor
expresion
    : expresion op=(MULT | DIV) expresion                 # MulDiv
    | expresion op=(SUMA | RESTA) expresion               # AddSub
    | expresion op=(MENOR | MAYOR | MENOR_IGUAL | MAYOR_IGUAL | IGUAL_IGUAL | DISTINTO) expresion # Comparacion
    | NUMERO                                              # Numero
    | ID                                                  # Variable
    | PAR_IZQ expresion PAR_DER                           # Parentesis
    ;

// ============ 2. REGLAS DEL LEXER (van en MAYÚSCULAS) ============
PRINT       : 'print';
WHILE       : 'while';
DO          : 'do';
END         : 'end';

PAR_IZQ     : '(';
PAR_DER     : ')';
IGUAL       : '=';
PUNTO_COMA  : ';';

MULT        : '*';
DIV         : '/';
SUMA        : '+';
RESTA       : '-';

MENOR       : '<';
MAYOR       : '>';
MENOR_IGUAL : '<=';
MAYOR_IGUAL : '>=';
IGUAL_IGUAL : '==';
DISTINTO    : '!=';

NUMERO      : [0-9]+ ('.' [0-9]+)?;
ID          : [a-zA-Z_] [a-zA-Z_0-9]*;

WS          : [ \t\r\n]+ -> skip;
