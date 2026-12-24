import type { ComponentProps, ReactNode } from "react";
import styles from "./Chip.module.css";

export type ChipSize = "md" | "sm";

export type ChipProps = ComponentProps<"button"> & {
  size?: ChipSize;
  /** Sets the selected look and aria-pressed. Leave out if the chip is not a toggle. */
  selected?: boolean;
  /** The dot after the chip. Hidden when selected or disabled, as in Figma. */
  badge?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

/** The circle from Figma. Its color follows the Chip around it. */
export function ChipPlaceholderIcon() {
  return <span className={styles.placeholderIcon} />;
}

export function Chip({
  size = "md",
  selected,
  badge = false,
  iconLeft,
  iconRight,
  disabled,
  className,
  type = "button",
  children,
  ...props
}: ChipProps) {
  const classes = [styles.chip, styles[size], className].filter(Boolean).join(" ");

  return (
    <button type={type} className={classes} disabled={disabled} aria-pressed={selected} {...props}>
      {iconLeft && (
        <span className={styles.icon} aria-hidden="true">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className={styles.icon} aria-hidden="true">
          {iconRight}
        </span>
      )}
      {badge && !selected && !disabled && <span className={styles.dot} aria-hidden="true" />}
    </button>
  );
}
