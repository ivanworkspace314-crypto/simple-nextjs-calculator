import React from "react";
import styles from "../page.module.css";

const CalculatorDisplay = ({ expression, result }) => {
  return (
    <>
      <div className={`${styles["grid-item"]} ${styles["display-item"]} ${styles["grid-item-span-three"]}`}>
        {expression}
      </div>
      <div className={`${styles["grid-item"]} ${styles["display-item"]}`}>{result}</div>
    </>
  );
};

export default CalculatorDisplay;
