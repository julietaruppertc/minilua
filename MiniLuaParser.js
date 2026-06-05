// Generated from MiniLua.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import MiniLuaVisitor from './MiniLuaVisitor.js';

const serializedATN = [4,1,21,69,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,1,0,4,0,14,8,0,11,0,12,0,15,1,0,1,0,1,1,1,1,1,1,3,1,23,8,1,1,2,1,
2,1,2,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,4,4,4,40,8,4,11,4,12,
4,41,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,5,1,5,3,5,53,8,5,1,5,1,5,1,5,1,5,1,5,
1,5,1,5,1,5,1,5,5,5,64,8,5,10,5,12,5,67,9,5,1,5,0,1,10,6,0,2,4,6,8,10,0,
3,1,0,9,10,1,0,11,12,1,0,13,18,71,0,13,1,0,0,0,2,22,1,0,0,0,4,24,1,0,0,0,
6,29,1,0,0,0,8,35,1,0,0,0,10,52,1,0,0,0,12,14,3,2,1,0,13,12,1,0,0,0,14,15,
1,0,0,0,15,13,1,0,0,0,15,16,1,0,0,0,16,17,1,0,0,0,17,18,5,0,0,1,18,1,1,0,
0,0,19,23,3,4,2,0,20,23,3,6,3,0,21,23,3,8,4,0,22,19,1,0,0,0,22,20,1,0,0,
0,22,21,1,0,0,0,23,3,1,0,0,0,24,25,5,20,0,0,25,26,5,7,0,0,26,27,3,10,5,0,
27,28,5,8,0,0,28,5,1,0,0,0,29,30,5,1,0,0,30,31,5,5,0,0,31,32,3,10,5,0,32,
33,5,6,0,0,33,34,5,8,0,0,34,7,1,0,0,0,35,36,5,2,0,0,36,37,3,10,5,0,37,39,
5,3,0,0,38,40,3,2,1,0,39,38,1,0,0,0,40,41,1,0,0,0,41,39,1,0,0,0,41,42,1,
0,0,0,42,43,1,0,0,0,43,44,5,4,0,0,44,9,1,0,0,0,45,46,6,5,-1,0,46,53,5,19,
0,0,47,53,5,20,0,0,48,49,5,5,0,0,49,50,3,10,5,0,50,51,5,6,0,0,51,53,1,0,
0,0,52,45,1,0,0,0,52,47,1,0,0,0,52,48,1,0,0,0,53,65,1,0,0,0,54,55,10,6,0,
0,55,56,7,0,0,0,56,64,3,10,5,7,57,58,10,5,0,0,58,59,7,1,0,0,59,64,3,10,5,
6,60,61,10,4,0,0,61,62,7,2,0,0,62,64,3,10,5,5,63,54,1,0,0,0,63,57,1,0,0,
0,63,60,1,0,0,0,64,67,1,0,0,0,65,63,1,0,0,0,65,66,1,0,0,0,66,11,1,0,0,0,
67,65,1,0,0,0,6,15,22,41,52,63,65];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class MiniLuaParser extends antlr4.Parser {

    static grammarFileName = "MiniLua.g4";
    static literalNames = [ null, "'print'", "'while'", "'do'", "'end'", 
                            "'('", "')'", "'='", "';'", "'*'", "'/'", "'+'", 
                            "'-'", "'<'", "'>'", "'<='", "'>='", "'=='", 
                            "'!='" ];
    static symbolicNames = [ null, "PRINT", "WHILE", "DO", "END", "PAR_IZQ", 
                             "PAR_DER", "IGUAL", "PUNTO_COMA", "MULT", "DIV", 
                             "SUMA", "RESTA", "MENOR", "MAYOR", "MENOR_IGUAL", 
                             "MAYOR_IGUAL", "IGUAL_IGUAL", "DISTINTO", "NUMERO", 
                             "ID", "WS" ];
    static ruleNames = [ "programa", "instruccion", "asignacion", "imprimir", 
                         "mientras", "expresion" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = MiniLuaParser.ruleNames;
        this.literalNames = MiniLuaParser.literalNames;
        this.symbolicNames = MiniLuaParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 5:
    	    		return this.expresion_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    expresion_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 6);
    		case 1:
    			return this.precpred(this._ctx, 5);
    		case 2:
    			return this.precpred(this._ctx, 4);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, MiniLuaParser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 13; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 12;
	            this.instruccion();
	            this.state = 15; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 1048582) !== 0));
	        this.state = 17;
	        this.match(MiniLuaParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instruccion() {
	    let localctx = new InstruccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, MiniLuaParser.RULE_instruccion);
	    try {
	        this.state = 22;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 20:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 19;
	            this.asignacion();
	            break;
	        case 1:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 20;
	            this.imprimir();
	            break;
	        case 2:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 21;
	            this.mientras();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	asignacion() {
	    let localctx = new AsignacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, MiniLuaParser.RULE_asignacion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 24;
	        this.match(MiniLuaParser.ID);
	        this.state = 25;
	        this.match(MiniLuaParser.IGUAL);
	        this.state = 26;
	        this.expresion(0);
	        this.state = 27;
	        this.match(MiniLuaParser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	imprimir() {
	    let localctx = new ImprimirContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, MiniLuaParser.RULE_imprimir);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29;
	        this.match(MiniLuaParser.PRINT);
	        this.state = 30;
	        this.match(MiniLuaParser.PAR_IZQ);
	        this.state = 31;
	        this.expresion(0);
	        this.state = 32;
	        this.match(MiniLuaParser.PAR_DER);
	        this.state = 33;
	        this.match(MiniLuaParser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	mientras() {
	    let localctx = new MientrasContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, MiniLuaParser.RULE_mientras);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 35;
	        this.match(MiniLuaParser.WHILE);
	        this.state = 36;
	        this.expresion(0);
	        this.state = 37;
	        this.match(MiniLuaParser.DO);
	        this.state = 39; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 38;
	            this.instruccion();
	            this.state = 41; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 1048582) !== 0));
	        this.state = 43;
	        this.match(MiniLuaParser.END);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	expresion(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ExpresionContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 10;
	    this.enterRecursionRule(localctx, 10, MiniLuaParser.RULE_expresion, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 52;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 19:
	            localctx = new NumeroContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 46;
	            this.match(MiniLuaParser.NUMERO);
	            break;
	        case 20:
	            localctx = new VariableContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 47;
	            this.match(MiniLuaParser.ID);
	            break;
	        case 5:
	            localctx = new ParentesisContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 48;
	            this.match(MiniLuaParser.PAR_IZQ);
	            this.state = 49;
	            this.expresion(0);
	            this.state = 50;
	            this.match(MiniLuaParser.PAR_DER);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 65;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,5,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 63;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,4,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new MulDivContext(this, new ExpresionContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniLuaParser.RULE_expresion);
	                    this.state = 54;
	                    if (!( this.precpred(this._ctx, 6))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 6)");
	                    }
	                    this.state = 55;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!(_la===9 || _la===10)) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 56;
	                    this.expresion(7);
	                    break;

	                case 2:
	                    localctx = new AddSubContext(this, new ExpresionContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniLuaParser.RULE_expresion);
	                    this.state = 57;
	                    if (!( this.precpred(this._ctx, 5))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 5)");
	                    }
	                    this.state = 58;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!(_la===11 || _la===12)) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 59;
	                    this.expresion(6);
	                    break;

	                case 3:
	                    localctx = new ComparacionContext(this, new ExpresionContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniLuaParser.RULE_expresion);
	                    this.state = 60;
	                    if (!( this.precpred(this._ctx, 4))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 4)");
	                    }
	                    this.state = 61;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 516096) !== 0))) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 62;
	                    this.expresion(5);
	                    break;

	                } 
	            }
	            this.state = 67;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,5,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


}

MiniLuaParser.EOF = antlr4.Token.EOF;
MiniLuaParser.PRINT = 1;
MiniLuaParser.WHILE = 2;
MiniLuaParser.DO = 3;
MiniLuaParser.END = 4;
MiniLuaParser.PAR_IZQ = 5;
MiniLuaParser.PAR_DER = 6;
MiniLuaParser.IGUAL = 7;
MiniLuaParser.PUNTO_COMA = 8;
MiniLuaParser.MULT = 9;
MiniLuaParser.DIV = 10;
MiniLuaParser.SUMA = 11;
MiniLuaParser.RESTA = 12;
MiniLuaParser.MENOR = 13;
MiniLuaParser.MAYOR = 14;
MiniLuaParser.MENOR_IGUAL = 15;
MiniLuaParser.MAYOR_IGUAL = 16;
MiniLuaParser.IGUAL_IGUAL = 17;
MiniLuaParser.DISTINTO = 18;
MiniLuaParser.NUMERO = 19;
MiniLuaParser.ID = 20;
MiniLuaParser.WS = 21;

MiniLuaParser.RULE_programa = 0;
MiniLuaParser.RULE_instruccion = 1;
MiniLuaParser.RULE_asignacion = 2;
MiniLuaParser.RULE_imprimir = 3;
MiniLuaParser.RULE_mientras = 4;
MiniLuaParser.RULE_expresion = 5;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_programa;
    }

	EOF() {
	    return this.getToken(MiniLuaParser.EOF, 0);
	};

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_instruccion;
    }

	asignacion() {
	    return this.getTypedRuleContext(AsignacionContext,0);
	};

	imprimir() {
	    return this.getTypedRuleContext(ImprimirContext,0);
	};

	mientras() {
	    return this.getTypedRuleContext(MientrasContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitInstruccion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AsignacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_asignacion;
    }

	ID() {
	    return this.getToken(MiniLuaParser.ID, 0);
	};

	IGUAL() {
	    return this.getToken(MiniLuaParser.IGUAL, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(MiniLuaParser.PUNTO_COMA, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitAsignacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ImprimirContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_imprimir;
    }

	PRINT() {
	    return this.getToken(MiniLuaParser.PRINT, 0);
	};

	PAR_IZQ() {
	    return this.getToken(MiniLuaParser.PAR_IZQ, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PAR_DER() {
	    return this.getToken(MiniLuaParser.PAR_DER, 0);
	};

	PUNTO_COMA() {
	    return this.getToken(MiniLuaParser.PUNTO_COMA, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitImprimir(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MientrasContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_mientras;
    }

	WHILE() {
	    return this.getToken(MiniLuaParser.WHILE, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	DO() {
	    return this.getToken(MiniLuaParser.DO, 0);
	};

	END() {
	    return this.getToken(MiniLuaParser.END, 0);
	};

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitMientras(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExpresionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniLuaParser.RULE_expresion;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class NumeroContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NUMERO() {
	    return this.getToken(MiniLuaParser.NUMERO, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitNumero(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.NumeroContext = NumeroContext;

class ComparacionContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpresionContext);
	    } else {
	        return this.getTypedRuleContext(ExpresionContext,i);
	    }
	};

	MENOR() {
	    return this.getToken(MiniLuaParser.MENOR, 0);
	};

	MAYOR() {
	    return this.getToken(MiniLuaParser.MAYOR, 0);
	};

	MENOR_IGUAL() {
	    return this.getToken(MiniLuaParser.MENOR_IGUAL, 0);
	};

	MAYOR_IGUAL() {
	    return this.getToken(MiniLuaParser.MAYOR_IGUAL, 0);
	};

	IGUAL_IGUAL() {
	    return this.getToken(MiniLuaParser.IGUAL_IGUAL, 0);
	};

	DISTINTO() {
	    return this.getToken(MiniLuaParser.DISTINTO, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitComparacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.ComparacionContext = ComparacionContext;

class VariableContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	ID() {
	    return this.getToken(MiniLuaParser.ID, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitVariable(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.VariableContext = VariableContext;

class MulDivContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpresionContext);
	    } else {
	        return this.getTypedRuleContext(ExpresionContext,i);
	    }
	};

	MULT() {
	    return this.getToken(MiniLuaParser.MULT, 0);
	};

	DIV() {
	    return this.getToken(MiniLuaParser.DIV, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitMulDiv(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.MulDivContext = MulDivContext;

class AddSubContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpresionContext);
	    } else {
	        return this.getTypedRuleContext(ExpresionContext,i);
	    }
	};

	SUMA() {
	    return this.getToken(MiniLuaParser.SUMA, 0);
	};

	RESTA() {
	    return this.getToken(MiniLuaParser.RESTA, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitAddSub(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.AddSubContext = AddSubContext;

class ParentesisContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	PAR_IZQ() {
	    return this.getToken(MiniLuaParser.PAR_IZQ, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PAR_DER() {
	    return this.getToken(MiniLuaParser.PAR_DER, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof MiniLuaVisitor ) {
	        return visitor.visitParentesis(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniLuaParser.ParentesisContext = ParentesisContext;


MiniLuaParser.ProgramaContext = ProgramaContext; 
MiniLuaParser.InstruccionContext = InstruccionContext; 
MiniLuaParser.AsignacionContext = AsignacionContext; 
MiniLuaParser.ImprimirContext = ImprimirContext; 
MiniLuaParser.MientrasContext = MientrasContext; 
MiniLuaParser.ExpresionContext = ExpresionContext; 
