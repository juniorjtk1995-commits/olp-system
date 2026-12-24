import type { ComponentProps } from "react";
import styles from "./InlineBanner.module.css";

export type InlineBannerType = "announce" | "information" | "neutral";

export type InlineBannerProps = Omit<ComponentProps<"div">, "title" | "children"> & {
  type?: InlineBannerType;
  title: string;
  description: string;
  /** The link under the description (Figma "cta"). */
  action?: { label: string; href: string };
  /** Shows the close button (Figma "closed"). The parent removes the banner. */
  onClose?: () => void;
};

export function InlineBanner({
  type = "announce",
  title,
  description,
  action,
  onClose,
  className,
  ...props
}: InlineBannerProps) {
  const classes = [styles.banner, styles[type], className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...props}>
      <div className={styles.header}>
        <span className={styles.leadingIcon} aria-hidden="true" />
        <p className={styles.title}>{title}</p>
        {onClose && (
          <button type="button" className={styles.close} onClick={onClose} aria-label="ปิด">
            <span className={styles.closeIcon} aria-hidden="true" />
          </button>
        )}
      </div>
      <p className={styles.description}>{description}</p>
      {action && (
        <a className={styles.action} href={action.href}>
          {action.label}
        </a>
      )}
    </div>
  );
}
