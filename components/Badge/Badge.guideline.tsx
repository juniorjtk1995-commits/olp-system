/* Demo, anatomy and Do / Don't pictures for the Badge guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { Badge, type BadgeColor } from "./Badge";
import styles from "./Badge.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/STxudIGA8ceTgaPZGkFROb/Olympus?node-id=11370-3668";
const colors: BadgeColor[] = ["discount", "warning", "error", "info", "neutral", "new"];

export function BadgeDemo() {
  const [color, setColor] = useState<BadgeColor>("discount");
  const [label, setLabel] = useState("ลด 30%");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <label>
          Color
          <select value={color} onChange={(e) => setColor(e.target.value as BadgeColor)}>
            {colors.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Label
          <input value={label} onChange={(e) => setLabel(e.target.value)} />
        </label>
      </div>
      <div className={styles.preview}>
        <Badge color={color}>{label}</Badge>
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{`<Badge color="${color}">${label}</Badge>`}</pre>
    </div>
  );
}

export function BadgeAnatomy() {
  return (
    <span className={styles.part}>
      <span className={`${styles.mark} ${styles.atSide}`}>1</span>
      <span className={`${styles.mark} ${styles.atLabel}`}>2</span>
      <Badge>ลด 30%</Badge>
    </span>
  );
}

const Screen = ({ children }: { children: ReactNode }) => <div className={styles.screen}>{children}</div>;
const item = (name: string, badges: ReactNode) => (
  <Screen>
    <div className={styles.item}>
      <span>{name}</span>
      <span className={styles.row}>{badges}</span>
    </div>
    <i />
    <i />
  </Screen>
);
const badge = (color: BadgeColor, label: string) => <Badge color={color}>{label}</Badge>;

export const badgeVisuals: Record<string, RuleVisual> = {
  "BDG-01": {
    do: item("สิทธิพิเศษ", badge("new", "ใหม่")),
    dont: item("สิทธิพิเศษ", badge("discount", "ลดพิเศษสำหรับสมาชิกใหม่เท่านั้น")),
  },
  "BDG-02": {
    do: item("คำขอเปิดบัตร", badge("info", "รออนุมัติ")),
    dont: item("บัตรเครดิต", badge("new", "กดสมัคร")),
  },
  "BDG-03": {
    do: item("คูปอง", badge("warning", "ใกล้หมดอายุ")),
    dont: item("คูปอง", badge("discount", "ใกล้หมดอายุ")),
  },
  "BDG-04": {
    do: item("โอนเงิน", badge("error", "ไม่สำเร็จ")),
    dont: item("โอนเงิน", badge("error", "รายการ")),
  },
  "BDG-05": {
    do: item("แพ็กเกจ", badge("warning", "ใกล้หมด")),
    dont: item("แพ็กเกจ", <>
      {badge("new", "ใหม่")}
      {badge("discount", "ลด 30%")}
      {badge("warning", "ใกล้หมด")}
    </>),
  },
};
