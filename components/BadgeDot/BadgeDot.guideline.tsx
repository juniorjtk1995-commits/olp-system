/* Demo, anatomy and Do / Don't pictures for the BadgeDot guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { Badge } from "../Badge/Badge";
import { BadgeCount } from "../BadgeCount/BadgeCount";
import { BadgeDot } from "./BadgeDot";
import styles from "./BadgeDot.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/fpknhP9ERKny6ozxiYwtZb/Design-System?node-id=11370-3759";

export function BadgeDotDemo() {
  const [label, setLabel] = useState("มีเรื่องใหม่");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <label>
          Label (screen reader)
          <input value={label} onChange={(e) => setLabel(e.target.value)} />
        </label>
      </div>
      <div className={styles.preview}>
        <BadgeDot label={label} />
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{label ? `<BadgeDot label="${label}" />` : "<BadgeDot />"}</pre>
    </div>
  );
}

export function BadgeDotAnatomy() {
  return (
    <span className={styles.part}>
      <span className={`${styles.mark} ${styles.atSide}`}>1</span>
      <BadgeDot />
    </span>
  );
}

const dot = <BadgeDot />;
const item = (name: string, { mark, end }: { mark?: ReactNode; end?: ReactNode } = {}) => (
  <div className={styles.item}>
    <span className={styles.name}>
      {name}
      {mark}
    </span>
    {end}
  </div>
);
const screen = (children: ReactNode) => <div className={styles.screen}>{children}</div>;

export const badgeDotVisuals: Record<string, RuleVisual> = {
  "BDT-01": {
    do: screen(item("ข้อความ", { end: <BadgeCount>3</BadgeCount> })),
    dont: screen(item("ข้อความ", { mark: <>{dot}{dot}{dot}</> })),
  },
  "BDT-02": {
    do: screen(item("โอนเงิน", { end: <Badge color="error">ไม่สำเร็จ</Badge> })),
    dont: screen(item("โอนเงิน", { mark: dot })),
  },
  "BDT-03": {
    do: screen(<>{item("ข้อความ", { mark: dot })}{item("สิทธิพิเศษ")}{item("ตั้งค่า")}</>),
    dont: screen(<>
      {item("ข้อความ", { mark: dot })}
      {item("สิทธิพิเศษ", { mark: dot })}
      {item("ตั้งค่า", { mark: dot })}
    </>),
  },
};
