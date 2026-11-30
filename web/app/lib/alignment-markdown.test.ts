import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { describe, expect, it } from "vitest";
import { rehypeAlignment } from "./alignment-markdown";

function render(source:string,ends:number[],active=1) {
  return renderToStaticMarkup(createElement(ReactMarkdown,{remarkPlugins:[remarkGfm,remarkMath],rehypePlugins:[[rehypeAlignment,{source,ends,side:"english",active}],rehypeKatex]},source));
}
describe("alignment without Markdown destruction",()=>{
  it("marks multiple sentences inside a single emphasis node",()=>{
    const s="**First. Second.**";
    const html=render(s,[9,s.length]);
    expect(html.match(/<strong>/g)).toHaveLength(1);
    expect(html).toContain('data-align-index="1"');
    expect(html).toContain('is-aligned');
  });
  it("keeps table cells and list structure",()=>{
    const s="| A | B |\n|---|---|\n| One. Two. | Three. |\n\n- First. Next.\n- Last.";
    const html=render(s,[s.indexOf("Two."),s.indexOf("Three."),s.length]);
    expect(html).toContain("<table>");expect(html).toContain("<ul>");
    expect(html.match(/<td>/g)).toHaveLength(2);expect(html.match(/<li>/g)).toHaveLength(2);
  });
  it("keeps code/formulas and native link navigation",()=>{
    const s="Value $a.b$ remains. [Source](https://example.com).\n\n```python\nx = 1.2\n```";
    const html=render(s,[20,s.length]);
    expect(html).toContain('class="katex"');expect(html).not.toContain("katex-error");
    expect(html).toContain('<a href="https://example.com">Source</a>');
    expect(html).toContain('language-python');expect(html).toContain('x = 1.2');
  });
  it("does not misrepresent translator commentary as an author sentence",()=>{
    const source="这是译文。\n\n译注：这是读者说明。";
    const html=renderToStaticMarkup(createElement(ReactMarkdown,{rehypePlugins:[[rehypeAlignment,{source,ends:[source.length],side:"chinese",active:0}]]},source));
    expect(html).toContain('<p>译注：这是读者说明。</p>');
  });
});
