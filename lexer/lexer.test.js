import { expect, describe, test } from "@jest/globals";
import { Lexer } from "./lexer.js";
import { TOKENS } from "../token/token.js";

const expectedTokens = [
  { type: "FUNCTION", literal: "fn", line: 1, column: 1 },
  { type: "IDENT", literal: "add", line: 1, column: 3 },
  { type: "LPAREN", literal: "(", line: 1, column: 6 },
  { type: "IDENT", literal: "a", line: 1, column: 7 },
  { type: "COMMA", literal: ",", line: 1, column: 8 },
  { type: "IDENT", literal: "b", line: 1, column: 9 },
  { type: "RPAREN", literal: ")", line: 1, column: 10 },
  { type: "LBRACE", literal: "{", line: 1, column: 11 },
  { type: "IF", literal: "if", line: 2, column: 0 },
  { type: "LPAREN", literal: "(", line: 2, column: 2 },
  { type: "IDENT", literal: "a", line: 2, column: 3 },
  { type: "NOTEQUALS", literal: "!=", line: 2, column: 4 },
  { type: "IDENT", literal: "b", line: 2, column: 6 },
  { type: "RPAREN", literal: ")", line: 2, column: 7 },
  { type: "RETURN", literal: "return", line: 2, column: 8 },
  { type: "INT", literal: "1", line: 2, column: 14 },
  { type: "SEMICOLON", literal: ";", line: 2, column: 15 },
  { type: "RETURN", literal: "return", line: 3, column: 0 },
  { type: "IDENT", literal: "a", line: 3, column: 6 },
  { type: "PLUS", literal: "+", line: 3, column: 7 },
  { type: "IDENT", literal: "b", line: 3, column: 8 },
  { type: "SEMICOLON", literal: ";", line: 3, column: 9 },
  { type: "RBRACE", literal: "}", line: 4, column: 0 },
  { type: "LET", literal: "let", line: 6, column: 0 },
  { type: "IDENT", literal: "result", line: 6, column: 3 },
  { type: "EQUALS", literal: "=", line: 6, column: 9 },
  { type: "IDENT", literal: "add", line: 6, column: 10 },
  { type: "LPAREN", literal: "(", line: 6, column: 13 },
  { type: "INT", literal: "1", line: 6, column: 14 },
  { type: "COMMA", literal: ",", line: 6, column: 15 },
  { type: "INT", literal: "2", line: 6, column: 16 },
  { type: "RPAREN", literal: ")", line: 6, column: 17 },
  { type: "SEMICOLON", literal: ";", line: 6, column: 18 },
  { type: "IF", literal: "if", line: 7, column: 0 },
  { type: "LPAREN", literal: "(", line: 7, column: 2 },
  { type: "IDENT", literal: "result", line: 7, column: 3 },
  { type: "GT", literal: ">", line: 7, column: 9 },
  { type: "INT", literal: "0", line: 7, column: 10 },
  { type: "RPAREN", literal: ")", line: 7, column: 11 },
  { type: "LBRACE", literal: "{", line: 7, column: 12 },
  { type: "RETURN", literal: "return", line: 8, column: 0 },
  { type: "IDENT", literal: "result", line: 8, column: 6 },
  { type: "SEMICOLON", literal: ";", line: 8, column: 12 },
  { type: "RBRACE", literal: "}", line: 9, column: 0 },
  { type: "ELSE", literal: "else", line: 9, column: 1 },
  { type: "LBRACE", literal: "{", line: 9, column: 5 },
  { type: "RETURN", literal: "return", line: 10, column: 0 },
  { type: "INT", literal: "0", line: 10, column: 6 },
  { type: "SEMICOLON", literal: ";", line: 10, column: 7 },
  { type: "RBRACE", literal: "}", line: 11, column: 0 },
];

describe("Lexer", () => {
  test("nextToken should return tokens with correct type, literal, line and column", () => {
    const code = `fn add(a, b) {
    if (a != b) return 1;
    return a + b;
  }

  let result = add(1, 2);
  if (result > 0) {
    return result;
  } else {
    return 0;
  }`;

    const lexer = new Lexer(code);
    lexer.readChar();

    expectedTokens.forEach((expected, index) => {
      const token = lexer.nextToken();
      expect(token).toBeDefined();
      expect(token.type).toBe(expected.type);
      expect(token.literal).toBe(expected.literal);
      expect(token.line).toBe(expected.line);
      expect(token.column).toBe(expected.column);
    });

    // Verify we've consumed all tokens
    const nextToken = lexer.nextToken();
    expect(nextToken.type).toBe(TOKENS.EOF);
  });
});
