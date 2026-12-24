/* Demo, anatomy and Do / Don't pictures for the Inline banner guideline page. */
import { useState, type ReactNode } from "react";
import type { RuleVisual } from "../Guideline/GuidelinePage";
import { InlineBanner, type InlineBannerProps, type InlineBannerType } from "./InlineBanner";
import styles from "./InlineBanner.guideline.module.css";

const FIGMA_URL =
  "https://www.figma.com/design/STxudIGA8ceTgaPZGkFROb/Olympus?node-id=11370-3938";

const types = ["announce", "information", "neutral"] as const;
const close = () => {};

const maintenance = {
  title: "ปิดปรับปรุงระบบ",
  description: "ระบบปิดปรับปรุง 7 ธ.ค. เวลา 00.00 - 05.00 น.",
};
const expiring = {
  type: "information",
  title: "บัตรเครดิตใกล้หมดอายุ",
  description: "บัตรจะหมดอายุสิ้นเดือนนี้ กรุณาต่ออายุ",
} as const;

export function InlineBannerDemo() {
  const [type, setType] = useState<InlineBannerType>("announce");
  const [link, setLink] = useState(true);
  const [closable, setClosable] = useState(true);

  const code = [
    `<InlineBanner`,
    `  type="${type}"`,
    `  title="${maintenance.title}"`,
    `  description="${maintenance.description}"`,
    link && `  action={{ label: "ดูรายละเอียด", href: "/notice" }}`,
    closable && `  onClose={hideBanner}`,
    `/>`,
  ].filter(Boolean).join("\n");

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value as InlineBannerType)}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          <input type="checkbox" checked={link} onChange={(e) => setLink(e.target.checked)} />
          Link
        </label>
        <label>
          <input type="checkbox" checked={closable} onChange={(e) => setClosable(e.target.checked)} />
          Close button
        </label>
      </div>
      <div className={styles.preview}>
        <InlineBanner
          {...maintenance}
          type={type}
          action={link ? { label: "ดูรายละเอียด", href: "#" } : undefined}
          onClose={closable ? close : undefined}
        />
        <a href={FIGMA_URL} target="_blank" rel="noreferrer">Go to Figma</a>
      </div>
      <pre>{code}</pre>
    </div>
  );
}

export function InlineBannerAnatomy() {
  const mark = (n: number, at: string) => <span className={`${styles.mark} ${at}`}>{n}</span>;
  return (
    <div className={styles.part}>
      {mark(1, styles.at1)}
      {mark(2, styles.at2)}
      {mark(3, styles.at3)}
      {mark(4, styles.at4)}
      {mark(5, styles.at5)}
      {mark(6, styles.at6)}
      <InlineBanner {...maintenance} action={{ label: "ดูรายละเอียด", href: "#" }} onClose={close} />
    </div>
  );
}

const banner = (props: InlineBannerProps) => <InlineBanner {...props} />;
const stack = (children: ReactNode) => <div className={styles.stack}>{children}</div>;
const link = (label: string) => banner({ ...maintenance, action: { label, href: "#" } });

export const inlineBannerVisuals: Record<string, RuleVisual> = {
  "IBN-01": {
    do: banner(maintenance),
    dont: banner({
      title: maintenance.title,
      description:
        "เพื่อพัฒนาการให้บริการให้ดียิ่งขึ้นและรองรับการใช้งานที่เพิ่มขึ้นในอนาคต เราจำเป็นต้องปิดปรับปรุงระบบและบริการที่เกี่ยวข้องทั้งหมดเป็นการชั่วคราวในวันที่ 7 ธันวาคม เวลา 00.00 - 05.00 น.",
    }),
  },
  "IBN-02": {
    do: banner(expiring),
    dont: banner({ ...expiring, title: "โปรดทราบ" }),
  },
  "IBN-03": { do: link("ดูช่วงเวลาปิดปรับปรุง"), dont: link("คลิกที่นี่") },
  "IBN-04": { do: banner(expiring), dont: banner({ ...expiring, onClose: close }) },
  "IBN-05": {
    do: banner(maintenance),
    dont: stack(<>
      {banner(maintenance)}
      {banner(expiring)}
    </>),
  },
};
