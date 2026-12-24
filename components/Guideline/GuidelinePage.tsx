import { Fragment, type ReactNode } from "react";
import styles from "./Guideline.module.css";

export type RuleVisual = { do: ReactNode; dont: ReactNode };

type Props = {
  /** The component's .md file, written to docs/components/_template.md. */
  source: string;
  category?: string;
  demo: ReactNode;
  anatomy?: ReactNode;
  visuals?: Record<string, RuleVisual>;
};

const HIDDEN_SECTIONS = ["สำหรับ Developer"];
const RULE = /^([A-Z]+-\d+) · (.*)$/;

/** **bold**, `code` and [links](url). */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <span key={i}>{link[1]}</span>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Splits text at lines that start with the given heading marks. */
function split(text: string, marks: string) {
  const [intro, ...rest] = text.split(new RegExp(`^${marks} `, "m"));
  const parts = rest.map((chunk) => {
    const [title, ...body] = chunk.split("\n");
    return { title: title.trim(), body: body.join("\n").trim() };
  });
  return { intro: intro.trim(), parts };
}

/** Paragraphs, lists, tables and quotes: what the template uses. */
function Blocks({ text }: { text: string }) {
  return text
    .split(/\n\s*\n/)
    .filter((block) => block.trim())
    .map((block, i) => {
      const lines = block.trim().split("\n");
      if (lines[0].startsWith("|")) {
        const [head, , ...rows] = lines.map((l) =>
          l.replace(/\\\|/g, "¦").slice(1, -1).split("|").map((c) => c.trim().replace(/¦/g, "|")),
        );
        return (
          <table key={i} className={styles.table}>
            <thead>
              <tr>{head.map((c, j) => <th key={j}>{inline(c)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>{row.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        );
      }
      if (lines[0].startsWith(">")) {
        return (
          <blockquote key={i} className={styles.remark}>
            {inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}
          </blockquote>
        );
      }
      if (/^(-|\d+\.) /.test(lines[0])) {
        const List = lines[0].startsWith("-") ? "ul" : "ol";
        return (
          <List key={i} className={styles.list}>
            {lines.map((l, j) => <li key={j}>{inline(l.replace(/^(-|\d+\.) /, ""))}</li>)}
          </List>
        );
      }
      return <p key={i}>{inline(lines.join(" "))}</p>;
    });
}

function Rule({ id, title, body, visual }: { id: string; title: string; body: string; visual?: RuleVisual }) {
  const lines = body.split("\n");
  const find = (mark: string) =>
    lines.find((l) => l.startsWith(`- ${mark}`))?.replace(/^- \S+ \*\*[^*]+\*\*\s*/, "");
  const text = lines.filter((l) => !/^- (✅|❌)/.test(l)).join("\n");
  const cards = [
    { kind: "do", label: "✓ Do", caption: find("✅"), mock: visual?.do },
    { kind: "dont", label: "✕ Don't", caption: find("❌"), mock: visual?.dont },
  ];

  return (
    <article className={styles.rule}>
      <h3>
        <span className={styles.ruleId}>{id}</span>
        {inline(title)}
      </h3>
      <Blocks text={text} />
      <div className={styles.cards}>
        {cards.map(
          (card) =>
            card.caption && (
              <figure key={card.kind} className={styles[card.kind]}>
                <span className={styles.badge}>{card.label}</span>
                {/* inert: a picture of the rule, not a control to use */}
                {card.mock && <div className={styles.stage} inert>{card.mock}</div>}
                <figcaption>{inline(card.caption)}</figcaption>
              </figure>
            ),
        )}
      </div>
    </article>
  );
}

function Section({ title, body, anatomy, visuals }: { title: string; body: string } & Pick<Props, "anatomy" | "visuals">) {
  const { intro, parts } = split(body, "###");
  const isOverview = title === "Overview";

  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {intro && <Blocks text={intro} />}
      {title === "Anatomy" && anatomy && <div className={styles.anatomy}>{anatomy}</div>}
      <div className={isOverview ? styles.columns : undefined}>
        {parts.map((part) => {
          const rule = part.title.match(RULE);
          return rule ? (
            <Rule key={part.title} id={rule[1]} title={rule[2]} body={part.body} visual={visuals?.[rule[1]]} />
          ) : (
            <div key={part.title}>
              <h3>{inline(part.title)}</h3>
              <Blocks text={part.body} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function GuidelinePage({ source, category = "Components", demo, anatomy, visuals }: Props) {
  const { intro, parts } = split(source, "##");
  const [heading, ...rest] = intro.split(/\n\s*\n/);
  const meta = rest.filter((b) => b.startsWith(">")).join("\n");
  const description = rest.filter((b) => !b.startsWith(">")).join("\n\n");

  return (
    <main className={styles.page}>
      <header>
        <p className={styles.category}>{category}</p>
        <h1>{heading.replace(/^# /, "")}</h1>
        <div className={styles.lead}>
          <Blocks text={description} />
        </div>
        {meta && <Blocks text={meta} />}
      </header>

      <section className={styles.section}>
        <h2>Demo</h2>
        {demo}
      </section>

      {parts
        .filter((part) => !HIDDEN_SECTIONS.includes(part.title))
        .map((part) => (
          <Section key={part.title} {...part} anatomy={anatomy} visuals={visuals} />
        ))}
    </main>
  );
}
