import type { ReactNode } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Approved copy prose as nodes: [label](href) becomes a real anchor,
 * blank lines become paragraphs. Copy strings are never rendered bare.
 */
export function renderCopy(text: string): ReactNode {
  return text
    .split(/\n{2,}/)
    .map((para, i) => {
      const nodes: ReactNode[] = [];
      let rest = para;
      let key = 0;
      LINK.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = LINK.exec(rest)) !== null) {
        if (m.index > 0) nodes.push(rest.slice(0, m.index));
        nodes.push(<a key={`l${i}-${key++}`} href={m[2]}>{m[1]}</a>);
        rest = rest.slice(m.index + m[0].length);
      }
      if (rest) nodes.push(rest);
      return <p key={i}>{nodes}</p>;
    });
}
