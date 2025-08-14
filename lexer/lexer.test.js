import { Lexer } from "./lexer.js";

const expectedTokens = [
  "fn",
  "add",
  "(",
  "a",
  ",",
  "b",
  ")",
  "{",
  "if",
  "(",
  "a",
  "!=",
  "b",
  ")",
  "return",
  "1",
  ";",
  "return",
  "a",
  "+",
  "b",
  ";",
  "}",
  "let",
  "result",
  "=",
  "add",
  "(",
  "1",
  ",",
  "2",
  ")",
  ";",
  "if",
  "(",
  "result",
  ">",
  "0",
  ")",
  "{",
  "return",
  "result",
  ";",
  "}",
  "else",
  "{",
  "return",
  "0",
  ";",
  "}",
];

describe("Lexer", () => {
  test("nextToken should return tokens matching expected array", () => {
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

    expectedTokens.forEach((expectedLiteral, index) => {
      const token = lexer.nextToken();
      expect(token).toBeDefined();
      expect(token.literal).toBe(expectedLiteral);
    });

    // Verify we've consumed all tokens
    const nextToken = lexer.nextToken();
    expect(nextToken.literal).toBeUndefined();
  });
});
