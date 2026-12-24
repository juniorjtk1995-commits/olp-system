/* Demo, anatomy and Do / Don't pictures for the Chip guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { Chip, ChipPlaceholderIcon, type ChipSize } from "./Chip";
import styles from "./Chip.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/STxudIGA8ceTgaPZGkFROb/Olympus?node-id=11370-5578";

const icon = <ChipPlaceholderIcon />;
const states = ["default", "pressed", "disabled", "selected"] as const;

export function ChipDemo() {
  const [size, setSize] = useState<ChipSize>("md");
  const [state, setState] = useState<(typeof states)[number]>("default");
  const [icons, setIcons] = useState(true);
  const [badge, setBadge] = useState(true);

  const props = [
    `size="${size}"`,
    state === "selected" && "selected",
    state === "disabled" && "disabled",
    badge && "badge",
    icons && "iconLeft={<ChipPlaceholderIcon />} iconRight={<ChipPlaceholderIcon />}",
  ].filter(Boolean).join(" ");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <label>
          Size
          <select value={size} onChange={(e) => setSize(e.target.value as ChipSize)}>
            <option>md</option>
            <option>sm</option>
          </select>
        </label>
        <label>
          State
          <select value={state} onChange={(e) => setState(e.target.value as typeof state)}>
            {states.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>
          <input type="checkbox" checked={icons} onChange={(e) => setIcons(e.target.checked)} />
          Icons
        </label>
        <label>
          <input type="checkbox" checked={badge} onChange={(e) => setBadge(e.target.checked)} />
          Badge
        </label>
      </div>
      <div className={styles.preview}>
        <Chip
          size={size}
          selected={state === "selected"}
          disabled={state === "disabled"}
          data-state={state}
          badge={badge}
          iconLeft={icons ? icon : undefined}
          iconRight={icons ? icon : undefined}
        >
          หมวดหมู่
        </Chip>
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{`<Chip ${props}>\n  หมวดหมู่\n</Chip>`}</pre>
    </div>
  );
}

export function ChipAnatomy() {
  const mark = (n: number, at: string) => <span className={`${styles.mark} ${at}`}>{n}</span>;
  return (
    <span className={styles.part}>
      {mark(1, styles.at1)}
      {mark(2, styles.at2)}
      {mark(3, styles.at3)}
      {mark(4, styles.at4)}
      {mark(5, styles.at5)}
      <Chip badge iconLeft={icon} iconRight={icon} tabIndex={-1}>หมวดหมู่</Chip>
    </span>
  );
}

const row = (children: ReactNode) => <div className={styles.row}>{children}</div>;
const filters = (selected?: string, size?: ChipSize) =>
  row(["ทั้งหมด", "อาหาร", "เดินทาง"].map((label) => (
    <Chip key={label} size={size} selected={label === selected}>{label}</Chip>
  )));

export const chipVisuals: Record<string, RuleVisual> = {
  "CHP-01": {
    do: row(<Chip>เดินทาง</Chip>),
    dont: row(<Chip>ค่าเดินทางและค่าน้ำมันรายเดือน</Chip>),
  },
  "CHP-02": { do: row(<Chip selected>รอชำระ</Chip>), dont: row(<Chip selected>ยืนยันการโอน</Chip>) },
  "CHP-03": { do: filters("อาหาร"), dont: filters() },
  "CHP-04": {
    do: filters("อาหาร"),
    dont: row(<>
      <Chip selected>ทั้งหมด</Chip>
      <Chip size="sm">อาหาร</Chip>
      <Chip>เดินทาง</Chip>
    </>),
  },
};
