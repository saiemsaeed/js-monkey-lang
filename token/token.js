export const TOKENS = {
  EQUALS: "EQUALS",
  NOTEQUALS: "NOTEQUALS",
  PLUS: "PLUS",
  MINUS: "MINUS",
  BANG: "BANG",
  ASTERISK: "ASTERISK",
  SLASH: "SLASH",
  LT: "LT",
  GT: "GT",
  COMMA: "COMMA",
  SEMICOLON: "SEMICOLON",
  LPAREN: "LPAREN",
  RPAREN: "RPAREN",
  LBRACE: "LBRACE",
  RBRACE: "RBRACE",
  IDENT: "IDENT",
  INT: "INT",
  STRING: "STRING",
  TRUE: "TRUE",
  FALSE: "FALSE",
  ASSIGN: "ASSIGN",
  ILLEGAL: "ILLEGAL",
  EOF: "EOF",
};

export const KEYWORDS = {
  fn: "FUNCTION",
  let: "LET",
  if: "IF",
  else: "ELSE",
  return: "RETURN",
  true: "TRUE",
  false: "FALSE",
};

export function lookupIdentifier(identifier) {
  return KEYWORDS[identifier] || TOKENS.IDENT;
}

export class Token {
  constructor(type, literal, line, column) {
    this.type = type;
    this.literal = literal;
    this.line = line;
    this.column = column;
  }
}
