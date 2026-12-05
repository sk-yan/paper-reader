"use client";

import { useEffect, useMemo, useState } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { paperMathOptions, rehypePaperMathCompatibility } from "../lib/math-options";
import { researchFocus } from "../data/research-focus";
import { filterDiscoveryPapers, type DiscoveryDigest, type DiscoveryPaper, type DiscoveryPriority } from "../lib/discovery";
import { DiscoveryReadingGuide, ReadingGuideBadge } from "./DiscoveryReadingGuide";
import { withBasePath } from "../lib/site-url";
import { publishedPapers } from "../data/library";

type View = "brief" | "candidates" | "screening";
const topicName = (slug: string) => researchFocus.find((topic) => topic.slug === slug)?.label ?? slug;
// Match the exact reviewed version, not merely a title or a newer arXiv revision.
const readingFor = (paper: DiscoveryPaper) => publishedPapers.find((entry) => entry.publication.url === paper.url && entry.href);

function Reassessment({paper}: {paper: DiscoveryPaper}) {
  const review = paper.reassessment;
  if (!review) return null;
  return <aside className="discovery-candidate-guide">
    <strong>{review.label}</strong><p>{review.note}</p><small>{review.basis} · 研究相关性，不是论文质量评级</small>
  </aside>;
}

function DiscoveryList({ papers, priorities = [], updates = false }: { papers: DiscoveryPaper[]; priorities?: DiscoveryPriority[]; updates?: boolean }) {
  return <ol className="index-list discovery-list">{papers.map((paper, i) => { const reading = readingFor(paper); const pick = priorities.find((item) => item.id === paper.id); return <li key={paper.id}>
    <span className="index-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
    <article>
      <div className="index-paper-meta"><span>{reading?.archived ? "历史报告 · 已移出库" : reading?.status === "completed" ? "精读已入库" : reading ? "精读制作中" : updates ? "旧稿更新" : "新论文候选 · 未完成精读"}</span><span>{paper.topics.map(topicName).join(" / ")}</span></div>
      <h2><a href={paper.url} target="_blank" rel="noreferrer">{paper.title}</a></h2>
      <p className="index-title-zh">{paper.authors.slice(0, 3).join(" · ")}{paper.authors.length > 3 ? " 等" : ""}</p>
      <Reassessment paper={paper} />
      {pick ? <aside className="discovery-candidate-guide" aria-label={`${pick.label} 推荐导读`}>
        <ReadingGuideBadge pick={pick} />
        <p><strong>推荐理由：</strong>{pick.reason || "推荐理由待补充。"}</p>
        <details><summary>展开重点阅读与边界</summary><DiscoveryReadingGuide pick={pick} /></details>
      </aside> : null}
      <footer><span>首次提交 {paper.published.slice(0, 10)} UTC</span>{updates || paper.published !== paper.updated ? <span>修订 {paper.updated.slice(0, 10)} UTC</span> : null}<span>{paper.version}</span>{reading?.href ? <a href={withBasePath(reading.href)}>打开导师精读 →</a> : null}<a href={paper.url} target="_blank" rel="noreferrer">官方原文 ↗</a></footer>
    </article>
  </li>; })}</ol>;
}

export function DailyDiscoveryApp({ digest, dates }: { digest: DiscoveryDigest; dates: string[] }) {
  const [view, setView] = useState<View>("brief");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      setView(hash === "candidates" || hash === "screening" ? hash : "brief");
    };
    const timer = window.setTimeout(syncHash, 0);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => { window.clearTimeout(timer); window.removeEventListener("hashchange", syncHash); window.removeEventListener("popstate", syncHash); };
  }, []);
  const chooseView = (next: View) => {
    setView(next);
    window.history.replaceState(null, "", `#${next}`);
  };
  const papers = useMemo(() => filterDiscoveryPapers(digest.candidates, query, topic), [digest.candidates, query, topic]);
  const pool = new Map([...digest.candidates,...digest.updates].map(p => [p.id,p]));
  const tracks = ["ysk","ls"] as const;
  const pickCount = tracks.reduce((n, track) => n + digest.trackPicks[track].length, 0);

  return <main className="paper-index discovery-page">
    <a className="index-skip" href="#discovery-content">跳到每日内容</a>
    <header className="index-nav">
      <a className="index-brand" href={withBasePath("/")}><b>PA</b><span>Paper Atlas<small>发现新论文，再选一篇读深。</small></span></a>
      <nav aria-label="主导航"><a href="https://sk-yan.github.io/">个人主页</a><a href={withBasePath("/discovery/")} aria-current="page">每日发现</a><a href={withBasePath("/")}>精读收藏</a></nav>
    </header>
    <div className="index-container">
      <header className="discovery-heading">
        <p className="index-eyebrow">DAILY DISCOVERY / {digest.date}</p>
        <h1>每日发现<span>今天，有哪些论文值得读？</span></h1>
        <p>按研究线分别选读。每栏最多两篇，可直接跳到自己的推荐。</p>
        {Boolean(digest.scopeRemovals) && <p className="discovery-boundary">方向复审后移除 {digest.scopeRemovals} 条不相关记录。列表和计数为保留结果；原期筛选文字记载的是当时的检索范围。</p>}
        <div className="discovery-stats"><span><b>{digest.candidates.length}</b> 新稿候选</span><span><b>{digest.updates.length}</b> 旧稿更新</span><span><b>{pickCount}</b> 分栏推荐</span></div>
        <p className="discovery-boundary">初筛不等于完整精读；已完成的推荐会显示「打开导师精读」，其余候选不会计入「精读已完成」。</p>
      </header>
      <nav className="discovery-dates" aria-label="历史日报"><strong>日报日期</strong>{dates.map((date) => <a key={date} aria-current={date === digest.date ? "date" : undefined} href={withBasePath(`/discovery/${date}/`)}>{date}</a>)}</nav>
      <div className="discovery-tabs" role="group" aria-label="每日发现内容">
        {([ ["brief", "今日简报"], ["candidates", `完整候选 · ${digest.candidates.length}`], ["screening", "筛选依据"] ] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={view === key} onClick={() => chooseView(key)}>{label}</button>)}
      </div>
      <section id="discovery-content" tabIndex={-1}>
        {view === "brief" && <>
          <header className="track-intro"><div><p className="index-eyebrow">RESEARCH DESKS / {digest.date}</p><h2>为什么推荐，重点读哪里</h2></div>
            <nav aria-label="跳到研究线推荐">{tracks.map(t => <a key={t} href={`#${t}`}>{t} · {digest.trackPicks[t].length} 篇 ↓</a>)}</nav></header>
          {tracks.map(track => <section className="track-desk" id={track} key={track} aria-labelledby={`desk-${track}`}>
            <header><h2 id={`desk-${track}`}>{track} <span>的推荐</span></h2><small>{digest.trackPicks[track].length} / 2 篇</small></header>
            {digest.trackPicks[track].length < 2 && <p className="discovery-boundary">{digest.trackPicks[track].length ? "本期仅一篇符合这条线的选读标准。" : "本期没有与这条研究线足够相关的论文。"}</p>}
            <div className="discovery-priorities desk-cards">{digest.trackPicks[track].map((pick,i) => {
              const paper = pool.get(pick.id)!;
              const reading = readingFor(paper);
              return <article className="discovery-priority-card" key={paper.id}>
                <small className="desk-kicker">{track.toUpperCase()} / 0{i+1}　·　{reading?.archived ? "历史报告 · 已移出库" : reading?.status === "completed" ? "精读已入库" : reading ? "精读制作中" : "候选初筛"}</small>
                <h3 className="desk-title"><a href={paper.url} title={paper.title}>{pick.label}</a></h3>
                <h4 className="discovery-guide-heading">为什么推荐</h4><p className="discovery-guide-reason">{pick.reason}</p>
                <h4 className="discovery-guide-heading">重点读哪里</h4><p><a href={pick.sectionUrl ?? paper.url} target="_blank" rel="noreferrer"><strong>{pick.section} ↗</strong></a><br/>{pick.question}</p>
                <footer className="discovery-guide-links">{reading?.href && <a href={withBasePath(reading.href)}>打开导师精读 →</a>}<a href={paper.url} target="_blank" rel="noreferrer">官方论文 ↗</a></footer>
              </article>;
            })}</div>
          </section>)}
          <details className="desk-archive"><summary>原期简报与推荐（历史记录）</summary><p>{digest.summary}</p>
            {digest.priorities.map(p=><section key={p.id}><h3>{p.label}</h3><p>{p.reason}</p><DiscoveryReadingGuide pick={p}/></section>)}
            <div className="discovery-prose"><ReactMarkdown skipHtml remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypePaperMathCompatibility, [rehypeKatex, paperMathOptions]]} urlTransform={url=>withBasePath(defaultUrlTransform(url))}>{digest.reportMarkdown}</ReactMarkdown></div>
          </details></>}
        {view === "candidates" ? <>
          <div className="discovery-search"><label className="index-search"><span>搜索候选</span><input type="search" aria-label="搜索候选" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="论文名、作者或 arXiv ID…" /></label>
          <div className="index-topics" role="group" aria-label="按研究方向筛选"><button type="button" aria-pressed={topic === "all"} onClick={() => setTopic("all")}>全部方向</button>{researchFocus.map((item) => <button type="button" key={item.slug} aria-pressed={topic === item.slug} onClick={() => setTopic(item.slug)}>{item.label}</button>)}</div></div>
          <p className="discovery-result" role="status">找到 {papers.length} 篇候选；跨方向不重复展示。</p>
          {papers.length ? <DiscoveryList papers={papers} priorities={digest.priorities} /> : <div className="index-empty"><h2>没有匹配的候选</h2><button type="button" onClick={() => { setQuery(""); setTopic("all"); }}>清除筛选</button></div>}
          <h2 className="discovery-updates-title">旧稿更新 · {digest.updates.length}</h2><p className="discovery-boundary">以下不计入新稿数量，也不意味着已经完成版本差异核对。</p><DiscoveryList papers={digest.updates} updates />
        </> : view === "screening" ? <div className="discovery-prose"><ReactMarkdown skipHtml remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypePaperMathCompatibility, [rehypeKatex, paperMathOptions]]} urlTransform={(url) => withBasePath(defaultUrlTransform(url))}>{digest.appendixMarkdown}</ReactMarkdown></div> : null}
      </section>
      <footer className="index-footer"><span>Paper Atlas · 来源可追溯，初筛与精读分开</span><p>想深入哪篇？回到 Codex 聊天，发送论文标题或链接即可。</p></footer>
    </div>
  </main>;
}
