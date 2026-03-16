const operators = ["+", "-", "*", "/"];

const isOperator = (token) => operators.includes(token);

const normalizeExpression = (value) => value.replaceAll("÷", "/");

const tokenizeExpression = (rawExpression) => {
  const expression = normalizeExpression(rawExpression);
  const tokens = [];
  let index = 0;
  let expectsNumber = true;

  while (index < expression.length) {
    const currentChar = expression[index];

    if (currentChar === " ") {
      index += 1;
      continue;
    }

    if (expectsNumber) {
      let numberString = "";
      let hasDot = false;

      if (currentChar === "-") {
        numberString += "-";
        index += 1;
      }

      while (index < expression.length) {
        const digitOrDot = expression[index];

        if (digitOrDot >= "0" && digitOrDot <= "9") {
          numberString += digitOrDot;
          index += 1;
          continue;
        }

        if (digitOrDot === ".") {
          if (hasDot) {
            throw new Error("Invalid number");
          }

          hasDot = true;
          numberString += digitOrDot;
          index += 1;
          continue;
        }

        break;
      }

      if (
        numberString === "" ||
        numberString === "-" ||
        numberString === "." ||
        numberString === "-."
      ) {
        throw new Error("Expected number");
      }

      tokens.push(Number(numberString));
      expectsNumber = false;
      continue;
    }

    if (isOperator(currentChar)) {
      tokens.push(currentChar);
      expectsNumber = true;
      index += 1;
      continue;
    }

    throw new Error("Invalid character");
  }

  if (tokens.length === 0 || expectsNumber) {
    throw new Error("Incomplete expression");
  }

  return tokens;
};

const toPostfix = (tokens) => {
  const output = [];
  const operatorStack = [];
  const precedence = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
  };

  for (const token of tokens) {
    if (typeof token === "number") {
      output.push(token);
      continue;
    }

    while (
      operatorStack.length > 0 &&
      precedence[operatorStack[operatorStack.length - 1]] >= precedence[token]
    ) {
      output.push(operatorStack.pop());
    }

    operatorStack.push(token);
  }

  while (operatorStack.length > 0) {
    output.push(operatorStack.pop());
  }

  return output;
};

const evaluatePostfix = (postfixTokens) => {
  const numberStack = [];

  for (const token of postfixTokens) {
    if (typeof token === "number") {
      numberStack.push(token);
      continue;
    }

    if (numberStack.length < 2) {
      throw new Error("Invalid expression");
    }

    const right = numberStack.pop();
    const left = numberStack.pop();

    if (token === "+") {
      numberStack.push(left + right);
      continue;
    }

    if (token === "-") {
      numberStack.push(left - right);
      continue;
    }

    if (token === "*") {
      numberStack.push(left * right);
      continue;
    }

    if (token === "/") {
      if (right === 0) {
        throw new Error("Cannot divide by zero");
      }

      numberStack.push(left / right);
    }
  }

  if (numberStack.length !== 1) {
    throw new Error("Invalid expression");
  }

  const result = numberStack[0];
  return Number.isInteger(result)
    ? String(result)
    : String(parseFloat(result.toFixed(10)));
};

export const evaluateExpression = (rawExpression) => {
  const tokens = tokenizeExpression(rawExpression);
  const postfix = toPostfix(tokens);
  return evaluatePostfix(postfix);
};
