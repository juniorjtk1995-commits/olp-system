import type { ComponentProps } from "react";
import styles from "./Badge.module.css";

export type BadgeColor = "discount" | "warning" | "error" | "info" | "neutral" | "new";

export type BadgeProps = Omit<ComponentProps<"span">, "color"> & {
  color?: BadgeColor;
};

export function Badge({ color = "discount", className, children, ...props }: BadgeProps) {
  const classes = [styles.badge, styles[color], className].filter(Boolean).join(" ");

  return (
    <span className={classes} {...props}>
      <span className={styles.label}>{children}</span>
    </span>
  );
}
