import type { ComponentProps } from "react";
import styles from "./BadgeDot.module.css";

export type BadgeDotProps = Omit<ComponentProps<"span">, "children"> & {
  /** Read by screen readers. Without it the dot is hidden from them. */
  label?: string;
};

export function BadgeDot({ label, className, ...props }: BadgeDotProps) {
  const classes = [styles.dot, className].filter(Boolean).join(" ");
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return <span className={classes} {...a11y} {...props} />;
}
