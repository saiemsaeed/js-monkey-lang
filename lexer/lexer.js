import { Token, TOKENS, KEYWORDS } from "../token/token.js";

export class Lexer {
  constructor(input) {
    this.input = input;
    this.position = 0;
    this.readPosition = 0;
    this.currentChar = this.input[this.position];
  }

  nextToken() {
    let token;

    this.skipWhitespace();

    switch (this.currentChar) {
      case "=":
        if (this.peekChar() === "=") {
          this.readChar();
          token = new Token(TOKENS.EQUALS, "==");
          break;
        }
        token = new Token(TOKENS.EQUALS, this.currentChar);
        break;
      case "+":
        token = new Token(TOKENS.PLUS, this.currentChar);
        break;
      case "-":
        token = new Token(TOKENS.MINUS, this.currentChar);
        break;
      case "!":
        if (this.peekChar() === "=") {
          this.readChar();
          token = new Token(TOKENS.NOTEQUALS, "!=");
          break;
        }
        token = new Token(TOKENS.BANG, this.currentChar);
        break;
      case "*":
        token = new Token(TOKENS.ASTERISK, this.currentChar);
        break;
      case "/":
        token = new Token(TOKENS.SLASH, this.currentChar);
        break;
      case "<":
        token = new Token(TOKENS.LT, this.currentChar);
        break;
      case ">":
        token = new Token(TOKENS.GT, this.currentChar);
        break;
      case ",":
        token = new Token(TOKENS.COMMA, this.currentChar);
        break;
      case ";":
        token = new Token(TOKENS.SEMICOLON, this.currentChar);
        break;
      case "(":
        token = new Token(TOKENS.LPAREN, this.currentChar);
        break;
      case ")":
        token = new Token(TOKENS.RPAREN, this.currentChar);
        break;
      case "{":
        token = new Token(TOKENS.LBRACE, this.currentChar);
        break;
      case "}":
        token = new Token(TOKENS.RBRACE, this.currentChar);
        break;
      default:
        if (this.isDigit(this.currentChar)) {
          const number = this.readNumber();
          token = new Token(TOKENS.INT, number);
          return token;
        } else if (this.isLetter(this.currentChar)) {
          const identifier = this.readIdentifier();
          token = this.lookUpIdentifier(identifier);
          return token;
        } else {
          token = new Token(TOKENS.ILLEGAL, this.currentChar);
        }
        break;
    }

    this.readChar();
    return token;
  }

  readChar() {
    this.currentChar = this.input[this.readPosition];
    this.position = this.readPosition;
    this.readPosition++;
  }

  isDigit(char) {
    return char >= "0" && char <= "9";
  }

  isLetter(char) {
    return (char >= "a" && char <= "z") || (char >= "A" && char <= "Z");
  }

  peekChar() {
    if (this.readPosition >= this.input.length) {
      return undefined;
    }
    return this.input[this.readPosition];
  }

  skipWhitespace() {
    while (
      this.currentChar === " " ||
      this.currentChar === "\t" ||
      this.currentChar === "\n" ||
      this.currentChar === "\r"
    ) {
      this.readChar();
    }
  }

  readIdentifier() {
    let position = this.position;
    while (this.isLetter(this.currentChar)) {
      this.readChar();
    }
    return this.input.slice(position, this.position);
  }

  readNumber() {
    const position = this.position;
    while (this.isDigit(this.currentChar)) {
      this.readChar();
    }
    return this.input.slice(position, this.position);
  }

  lookUpIdentifier(identifier) {
    if (KEYWORDS[identifier]) {
      return new Token(KEYWORDS[identifier], identifier);
    }
    return new Token(TOKENS.IDENT, identifier);
  }
}

function readCode() {
  let code = `fn add(a, b) {
    if (a != b) return 1;
    return a + b;
  }

  let result = add(1, 2);
  if (result > 0) {
    return result;
  } else {
    return 0;
  }
`;
  const lexer = new Lexer(code);
  lexer.readChar();
  let tokens = [];
  while (lexer.currentChar !== undefined) {
    const token = lexer.nextToken();
    if (token) {
      tokens.push(token);
    }
  }
  console.log(tokens);
}

readCode();
