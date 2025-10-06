"use client";

import { useState } from "react";
import styles from "./Counter.module.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className={styles.container}>
      <p className={styles.value}>Valor atual: {count}</p>
      <div className={styles.buttons}>
        <button onClick={decrement} className={styles.button}>-</button>
        <button onClick={increment} className={styles.button}>+</button>
      </div>
    </div>
  );
}
