import type { ComponentProps } from "react";
import styles from "./BadgeCount.module.css";

/** Children is the number to show. Figma allows for two digits (24px wide at most). */
export type BadgeCountProps = ComponentProps<"span">;

export function BadgeCount({ className, children, ...props }: BadgeCountProps) {
  const classes = [styles.count, className].filter(Boolean).join(" ");

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
