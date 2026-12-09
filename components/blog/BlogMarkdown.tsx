import type { ReactNode } from "react";

export type BlogHeading = { id: string; text: string; level: 2 | 3 };

function plainText(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "")
    .trim();
}

export function slugifyHeading(value: string) {
  return (
    plainText(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "seccion"
  );
}

/** h2 y h3 del markdown (fuera de bloques de código) con ids únicos; es la base del índice. */
export function extractHeadings(content: string): BlogHeading[] {
  const used = new Map<string, number>();
  const result: BlogHeading[] = [];
  let inCode = false;
  for (const line of content.split(/\r?\n/)) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const base = slugifyHeading(match[2]);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    result.push({ id: count ? `${base}-${count + 1}` : base, text: plainText(match[2]), level: match[1].length as 2 | 3 });
  }
  return result;
}

function splitRow(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

const TABLE_SEPARATOR = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function inlineMarkdown(value: string, keyPrefix: string): ReactNode[] {
  const tokens = /(!\[([^\]]*)\]\(([^)\s]+)(?:\s+=(\d+)x(\d+))?(?:\s+"[^"]*")?\)|\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_)/g;
  const result: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = tokens.exec(value))) {
    if (match.index > cursor) result.push(value.slice(cursor, match.index));
    if (match[1]) {
      const width = match[4] ? Number(match[4]) : 1200;
      const height = match[5] ? Number(match[5]) : 675;
      result.push(<img key={`${keyPrefix}-img-${index}`} src={match[3]} alt={match[2] || "Imagen del artículo"} width={width} height={height} loading="lazy" decoding="async" />);
    } else if (match[6]) {
      const external = /^https?:\/\//i.test(match[7]);
      result.push(<a key={`${keyPrefix}-link-${index}`} href={match[7]} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{match[6]}</a>);
    } else if (match[8]) result.push(<code key={`${keyPrefix}-code-${index}`}>{match[8]}</code>);
    else if (match[9] || match[10]) result.push(<strong key={`${keyPrefix}-strong-${index}`}>{match[9] || match[10]}</strong>);
    else result.push(<em key={`${keyPrefix}-em-${index}`}>{match[11] || match[12]}</em>);
    cursor = match.index + match[0].length;
    index += 1;
  }
  if (cursor < value.length) result.push(value.slice(cursor));
  return result;
}

function markdownBlocks(content: string): ReactNode[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let ordered = false;
  let code: string[] | null = null;
  const headingIds = new Map<string, number>();

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={`p-${blocks.length}`}>{inlineMarkdown(paragraph.join(" "), `p-${blocks.length}`)}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (!list.length) return;
    const Tag = ordered ? "ol" : "ul";
    blocks.push(<Tag key={`list-${blocks.length}`}>{list.map((item, index) => <li key={index}>{inlineMarkdown(item, `li-${blocks.length}-${index}`)}</li>)}</Tag>);
    list = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.trim().startsWith("```")) {
      flushParagraph();
      flushList();
      if (code) {
        blocks.push(<pre key={`code-${index}`}><code>{code.join("\n")}</code></pre>);
        code = null;
      } else {
        code = [];
      }
      continue;
    }

    if (code) {
      code.push(line);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const Tag = `h${heading[1].length}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      let id: string | undefined;
      if (heading[1].length === 2 || heading[1].length === 3) {
        const base = slugifyHeading(heading[2]);
        const count = headingIds.get(base) ?? 0;
        headingIds.set(base, count + 1);
        id = count ? `${base}-${count + 1}` : base;
      }
      blocks.push(<Tag key={`h-${index}`} id={id} className="scroll-mt-28">{inlineMarkdown(heading[2], `h-${index}`)}</Tag>);
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && TABLE_SEPARATOR.test(lines[index + 1]) && lines[index + 1].includes("-")) {
      flushParagraph();
      flushList();
      const header = splitRow(line);
      const rows: string[][] = [];
      let next = index + 2;
      while (next < lines.length && lines[next].includes("|") && lines[next].trim()) {
        rows.push(splitRow(lines[next]));
        next += 1;
      }
      const key = `table-${index}`;
      blocks.push(
        <div key={key} className="blog-table-wrap">
          <table>
            <thead><tr>{header.map((cell, c) => <th key={c}>{inlineMarkdown(cell, `${key}-h-${c}`)}</th>)}</tr></thead>
            <tbody>{rows.map((row, r) => <tr key={r}>{header.map((_, c) => <td key={c}>{inlineMarkdown(row[c] ?? "", `${key}-${r}-${c}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      index = next - 1;
      continue;
    }

    const listItem = line.match(/^\s*(?:[-*+]|(\d+)\.)\s+(.+)$/);
    if (listItem) {
      flushParagraph();
      const nextOrdered = Boolean(listItem[1]);
      if (list.length && nextOrdered !== ordered) flushList();
      ordered = nextOrdered;
      list.push(listItem[2]);
      continue;
    }

    if (line.trim().startsWith(">")) {
      flushParagraph();
      flushList();
      blocks.push(<blockquote key={`quote-${index}`}>{inlineMarkdown(line.replace(/^\s*>\s?/, ""), `quote-${index}`)}</blockquote>);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }

    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  if (code) blocks.push(<pre key="code-last"><code>{code.join("\n")}</code></pre>);
  return blocks;
}

export function BlogToc({ headings }: { headings: BlogHeading[] }) {
  if (headings.filter((h) => h.level === 2).length < 3) return null;
  return (
    <nav aria-label="Índice del artículo" className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-800">En este artículo</p>
      <ol className="mt-4 space-y-2 text-[0.95rem]">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "ml-5" : undefined}>
            <a href={`#${h.id}`} className="text-slate-700 hover:text-sky-700 hover:underline">{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BlogMarkdown({ content }: { content: string }) {
  return (
    <div className="blog-prose max-w-none">
      {markdownBlocks(content)}
    </div>
  );
}
