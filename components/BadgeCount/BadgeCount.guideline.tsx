/* Demo, anatomy and Do / Don't pictures for the BadgeCount guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { Badge } from "../Badge/Badge";
import { BadgeCount } from "./BadgeCount";
import styles from "./BadgeCount.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/fpknhP9ERKny6ozxiYwtZb/Design-System?node-id=11370-3757";

export function BadgeCountDemo() {
  const [number, setNumber] = useState("00");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <label>
          Number
          <input value={number} onChange={(e) => setNumber(e.target.value)} />
        </label>
      </div>
      <div className={styles.preview}>
        <BadgeCount>{number}</BadgeCount>
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{`<BadgeCount>${number}</BadgeCount>`}</pre>
    </div>
  );
}

export function BadgeCountAnatomy() {
  return (
    <span className={styles.part}>
      <span className={`${styles.mark} ${styles.atSide}`}>1</span>
      <span className={`${styles.mark} ${styles.atLabel}`}>2</span>
      <BadgeCount>00</BadgeCount>
    </span>
  );
}

const item = (name: string, badge?: ReactNode) => (
  <div className={styles.screen}>
    <div className={styles.item}>
      <span>{name}</span>
      {badge}
    </div>
    <i />
    <i />
  </div>
);

export const badgeCountVisuals: Record<string, RuleVisual> = {
  "BCT-01": {
    do: item("ข้อความ", <BadgeCount>12</BadgeCount>),
    dont: item("ข้อความ", <BadgeCount>1250</BadgeCount>),
  },
  "BCT-02": {
    do: item("ข้อความ"),
    dont: item("ข้อความ", <BadgeCount>0</BadgeCount>),
  },
  "BCT-03": {
    do: item("คำขอเปิดบัตร", <Badge color="info">รออนุมัติ</Badge>),
    dont: item("คำขอเปิดบัตร", <BadgeCount>รอ</BadgeCount>),
  },
};
