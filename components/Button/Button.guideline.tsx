/* Demo, anatomy and Do / Don't pictures for the Button guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";
import styles from "./Button.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/STxudIGA8ceTgaPZGkFROb/Olympus?node-id=11370-3373";

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2">
    <path d={d} />
  </svg>
);
const plus = <Icon d="M12 5v14M5 12h14" />;
const arrow = <Icon d="M5 12h14M13 6l6 6-6 6" />;
const download = <Icon d="M12 4v11M7 11l5 5 5-5M5 20h14" />;
const star = <Icon d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z" />;

/* ---------- Demo ---------- */

function Select<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export function ButtonDemo() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [state, setState] = useState<"default" | "pressed" | "disabled">("default");
  const [icon, setIcon] = useState<"none" | "start" | "end">("start");

  const props = [
    `variant="${variant}"`,
    `size="${size}"`,
    state === "disabled" && "disabled",
    icon === "start" && "startIcon={<PlusIcon />}",
    icon === "end" && "endIcon={<ArrowIcon />}",
  ].filter(Boolean).join(" ");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <Select label="Style" value={variant} options={["primary", "outlined", "text"] as const} onChange={setVariant} />
        <Select label="Size" value={size} options={["lg", "md", "sm"] as const} onChange={setSize} />
        <Select label="State" value={state} options={["default", "pressed", "disabled"] as const} onChange={setState} />
        <Select label="Icon" value={icon} options={["none", "start", "end"] as const} onChange={setIcon} />
      </div>
      <div className={styles.preview}>
        <Button
          variant={variant}
          size={size}
          disabled={state === "disabled"}
          data-state={state}
          {...(icon === "start" ? { startIcon: plus } : icon === "end" ? { endIcon: arrow } : {})}
        >
          ยืนยัน
        </Button>
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{`<Button ${props}>\n  ยืนยัน\n</Button>`}</pre>
    </div>
  );
}

export function ButtonAnatomy() {
  const mark = (n: number, at: string) => <span className={`${styles.mark} ${at}`}>{n}</span>;
  return (
    <div className={styles.anatomy}>
      <span className={styles.part}>
        {mark(1, styles.atSide)}
        {mark(2, styles.atStart)}
        {mark(3, styles.atLabel)}
        <Button size="lg" startIcon={plus} tabIndex={-1}>เพิ่มรายการ</Button>
      </span>
      <span className={styles.part}>
        {mark(4, styles.atEnd)}
        <Button size="lg" variant="outlined" endIcon={arrow} tabIndex={-1}>ถัดไป</Button>
      </span>
    </div>
  );
}

/* ---------- Do / Don't pictures ---------- */

const Screen = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className={styles.screen}>
    {title && <strong>{title}</strong>}
    <i />
    <i />
    {children}
  </div>
);
const Row = ({ children }: { children: ReactNode }) => <div className={styles.row}>{children}</div>;
const full = { flex: 1 };
const wide = { width: "100%" };

const pair = (left: ReactNode, right: ReactNode) => (
  <Screen title="ลบบัตรนี้?">
    <Row>
      {left}
      {right}
    </Row>
  </Screen>
);
const keep = <Button variant="outlined" style={full}>ไม่ลบ</Button>;
const remove = <Button style={full}>ลบบัตร</Button>;

const single = (title: string, button: ReactNode) => <Screen title={title}>{button}</Screen>;

export const buttonVisuals: Record<string, RuleVisual> = {
  "BTN-01": { do: pair(keep, remove), dont: pair(keep, <Button style={full}>ตกลง</Button>) },
  "BTN-02": {
    do: single("ตรวจสอบการโอน", <Button size="lg" style={wide}>ยืนยันการโอน</Button>),
    dont: single(
      "ตรวจสอบการโอน",
      <Button size="lg" className={styles.wrap}>ยืนยันการโอนเงินไปยังบัญชีปลายทางที่เลือกไว้</Button>,
    ),
  },
  "BTN-03": {
    do: single("สมัครบัตรเครดิต", <>
      <u>เงื่อนไขการสมัคร</u>
      <Button size="lg" style={wide}>สมัครบัตร</Button>
    </>),
    dont: single("สมัครบัตรเครดิต", <Row>
      <Button variant="outlined" style={full}>เงื่อนไขการสมัคร</Button>
      <Button style={full}>สมัครบัตร</Button>
    </Row>),
  },
  "BTN-04": {
    do: single("ตรวจสอบการโอน", <Button size="lg" style={wide}>ยืนยันการโอน</Button>),
    dont: single("ตรวจสอบการโอน", <>
      <Button size="lg" style={wide}>ยืนยัน</Button>
      <Button size="lg" style={wide}>บันทึกเป็นรายการโปรด</Button>
    </>),
  },
  "BTN-05": {
    do: single("ขั้นตอนที่ 2 จาก 3", <Row>
      <Button variant="outlined" size="lg" style={full}>ย้อนกลับ</Button>
      <Button size="lg" style={full}>ถัดไป</Button>
    </Row>),
    dont: single("ขั้นตอนที่ 3 จาก 3", <Button variant="outlined" size="lg" style={wide}>ยืนยัน</Button>),
  },
  "BTN-06": {
    do: single("เพิ่มเติม", <Button variant="outlined" size="lg" style={wide}>ออกจากระบบ</Button>),
    dont: single("เพิ่มเติม", <Button size="lg" style={wide}>ออกจากระบบ</Button>),
  },
  "BTN-07": {
    do: single("เปิดการแจ้งเตือน", <>
      <Button size="lg" style={wide}>เปิดการแจ้งเตือน</Button>
      <Button variant="text" size="lg">ข้ามไปก่อน</Button>
    </>),
    dont: single("ตรวจสอบการโอน", <Button variant="text" size="lg">ยืนยัน</Button>),
  },
  "BTN-08": {
    do: single("บัตรเครดิต", <>
      <Button variant="outlined" size="sm">ดูรายละเอียด</Button>
      <Button size="lg" style={wide}>ชำระยอด</Button>
    </>),
    dont: single("บัตรเครดิต", <>
      <Button variant="outlined" size="sm">ดูรายละเอียด</Button>
      <Button size="sm">ชำระยอด</Button>
    </>),
  },
  "BTN-09": {
    do: single("ข้อมูลผู้สมัคร", <Button size="lg" style={wide} disabled>ถัดไป</Button>),
    dont: single("ข้อมูลผู้สมัคร", <Button size="lg" style={{ ...wide, opacity: 0.4 }}>ถัดไป</Button>),
  },
  "BTN-10": {
    do: single("ใบแจ้งยอด", <Button variant="outlined" startIcon={download}>ดาวน์โหลดใบแจ้งยอด</Button>),
    dont: single("บัตรเครดิต", <Button startIcon={star}>สมัครบัตร</Button>),
  },
  "BTN-11": { do: pair(keep, remove), dont: pair(remove, keep) },
  "BTN-12": {
    do: <div className={styles.phone}><Button size="lg" style={wide}>ยืนยันการโอน</Button></div>,
    dont: (
      <div className={`${styles.phone} ${styles.noGap}`}>
        <Button size="lg" style={{ ...wide, borderRadius: 0 }}>ยืนยันการโอน</Button>
      </div>
    ),
  },
};
