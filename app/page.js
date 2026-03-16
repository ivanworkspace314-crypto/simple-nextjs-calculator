"use client";
import React from "react";
import { useState } from "react";
import styles from "./page.module.css";
import CalculatorDisplay from "./component/CalculatorDisplay";
import { evaluateExpression } from "./utils/evaluateExpression";

const calculatorButtons = [
  { label: "AC", space: 2, utility: true },
  { label: "DEL", space: 1, utility: true },
  { label: "÷", space: 1, utility: false },
  { label: "1", space: 1, utility: false },
  { label: "2", space: 1, utility: false },
  { label: "3", space: 1, utility: false },
  { label: "*", space: 1, utility: false },
  { label: "4", space: 1, utility: false },
  { label: "5", space: 1, utility: false },
  { label: "6", space: 1, utility: false },
  { label: "+", space: 1, utility: false },
  { label: "7", space: 1, utility: false },
  { label: "8", space: 1, utility: false },
  { label: "9", space: 1, utility: false },
  { label: "-", space: 1, utility: false },
  { label: ".", space: 1, utility: false },
  { label: "0", space: 1, utility: false },
  { label: "=", space: 2, utility: true },
];

const Page = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const buttonHandler = (button) => {
    if (button.utility && button.label === "AC") {
      setExpression("");
      setResult("");
      return;
    }

    if (button.utility && button.label === "DEL") {
      setExpression((previousExpression) => previousExpression.slice(0, -1));
      return;
    }

    if (button.utility && button.label === "=") {
      try {
        const calculatedResult = evaluateExpression(expression);
        setResult(calculatedResult);
      } catch {
        setResult("Error");
      }

      return;
    }

    setExpression((previousExpression) => previousExpression + button.label);
  };

  return (
    <div className={styles["page-wrapper"]}>
      <div className={styles["grid-container"]}>
        <CalculatorDisplay expression={expression} result={result} />
        {calculatorButtons.map((button, index) => (
          <button 
            onClick={() => buttonHandler(button)}
            type="button"
            key={`${button.label}-${index}`}
            className={`${styles["grid-item"]} 
            ${button.space === 2 ? styles["grid-item-span-two"] : ""}
            ${button.space === 3 ? styles["grid-item-span-three"] : ""}`.trim()}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Page;
