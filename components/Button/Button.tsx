import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "outlined" | "text";
export type ButtonSize = "lg" | "md" | "sm";

/* One icon side at a time (OLP usage rule). */
type IconProps =
  | { startIcon?: ReactNode; endIcon?: never }
  | { startIcon?: never; endIcon?: ReactNode };

export type ButtonProps = ComponentProps<"button"> &
  IconProps & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  };

/** The circle from Figma. Its size and color follow the Button around it. */
export function ButtonPlaceholderIcon() {
  return <span className={styles.placeholderIcon} />;
}

export function Button({
  variant = "primary",
  size = "md",
  startIcon,
  endIcon,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {startIcon && (
        <span className={styles.icon} aria-hidden="true">
          {startIcon}
        </span>
      )}
      <span>{children}</span>
      {endIcon && (
        <span className={styles.icon} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  );
}
