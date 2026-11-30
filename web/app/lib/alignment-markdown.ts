import type { Root, RootContent, Element, Text } from "hast";

type Options = { source: string; ends: number[]; side: string; active: number; hovered?: number | null };

// Run before KaTeX, so formula source positions are still available. Wrapping
// phrasing nodes preserves lists, emphasis, tables and fenced code verbatim.
export function rehypeAlignment(options: Options) {
  return (tree: Root) => {
    const noteStart = options.side === "chinese" ? options.source.search(/\n\s*\n(?:译注|译者注|翻译说明)[：:]/) : -1;
    const seen = new Set<number>();
    const indexAt = (offset: number) => {
      const i = options.ends.findIndex(end => offset < end);
      return i < 0 ? options.ends.length - 1 : i;
    };
    function wrap(node: Element | Text, index: number, block = false): Element {
      const first = !seen.has(index); seen.add(index);
      return { type: "element", tagName: block ? "div" : "span", properties: {
        className: ["alignment-unit", ...(block ? [] : ["alignment-unit--inline"]), ...(options.active === index ? ["is-aligned"] : []), ...(options.hovered === index ? ["is-alignment-hovered"] : [])],
        "data-align-side": options.side, "data-align-index": index,
        role: "button", tabIndex: first ? 0 : -1,
        "aria-pressed": options.active === index ? "true" : "false",
        "aria-label": `${options.side === "chinese" ? "中文" : "英文"} · 对应单元 ${index + 1}：定位${options.side === "chinese" ? "英文" : "中文"}`,
      }, children: [node] };
    }
    function visit(parent: Root | Element, inLink = false) {
      parent.children = parent.children.flatMap((node): RootContent[] => {
        const start = node.position?.start.offset, end = node.position?.end.offset;
        // Translator commentary is visible, but is not falsely mapped to author prose.
        if (noteStart >= 0 && start !== undefined && start >= noteStart) return [node];
        if (node.type === "element") {
          if (node.tagName === "a") { visit(node, true); return [node]; }
          if (node.tagName === "pre" || node.tagName === "code") {
            return start !== undefined && !inLink ? [wrap(node, indexAt(start), node.tagName === "pre")] : [node];
          }
          visit(node, inLink); return [node];
        }
        if (node.type !== "text" || start === undefined || end === undefined || !node.value.trim() || inLink) return [node];
        const cuts = options.ends.filter(x => x > start && x < end);
        if (!cuts.length) return [wrap(node, indexAt(start))];
        // Markdown escapes and HTML entities change the rendered length. Map
        // each raw boundary to decoded text without re-parsing the whole block.
        const raw = options.source.slice(start, end);
        const decodedLength = (prefix: string) => prefix
          .replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, "$1")
          .replace(/&(?:amp|lt|gt|quot|apos|nbsp);|&#(?:x[0-9a-f]+|\d+);/gi, entity => {
            const named: Record<string,string> = {"&amp;":"&","&lt;":"<","&gt;":">","&quot;":"\"","&apos;":"'","&nbsp;":"\u00a0"};
            if (named[entity]) return named[entity];
            const hex = entity.toLowerCase().startsWith("&#x");
            const n = parseInt(entity.slice(hex ? 3 : 2, -1), hex ? 16 : 10);
            return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "\ufffd";
          }).length;
        let previous = 0, rawPrevious = start;
        return [...cuts,end].map(cut => {
          const to = cut === end ? node.value.length : Math.min(node.value.length, decodedLength(raw.slice(0,cut-start)));
          const child: Text = { type:"text", value:node.value.slice(previous,to) };
          const result = wrap(child,indexAt(rawPrevious)); previous=to;rawPrevious=cut;return result;
        });
      }) as typeof parent.children;
    }
    visit(tree);
  };
}
