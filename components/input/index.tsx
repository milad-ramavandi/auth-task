"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import styles from "./index.module.scss";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className={styles.inputGroup}>
        <label className={styles.label}>{label}</label>
        <input ref={ref} className={styles.input} {...props} />
        {error && <span className={styles.error}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
