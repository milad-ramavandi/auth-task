"use client";

import { ButtonHTMLAttributes } from "react";
import styles from "./index.module.scss";
import Link from "next/link";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  href?: string;
  onClick?: () => void
}

const Button = ({ label, href,onClick, ...props }: Props) => {
  if (href) {
    return (
      <Link href={href}>
        <button className={styles.button} {...props}>
          {label}
        </button>
      </Link>
    );
  }
  return (
    <button className={styles.button} {...props} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
