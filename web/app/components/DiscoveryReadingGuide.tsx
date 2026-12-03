import { readingPriorityLabel, type DiscoveryPriority } from "../lib/discovery";

export function ReadingGuideBadge({ pick }: { pick: DiscoveryPriority }) {
  const guide = pick.readingGuide;
  return <div className="discovery-guide-badges">
    <span className={`discovery-guide-level ${guide?.essential ? "is-essential" : "is-reference"}`}>{readingPriorityLabel(guide)}</span>
    {guide ? <span className="discovery-guide-role">{guide.role}</span> : null}
  </div>;
}

export function DiscoveryReadingGuide({ pick }: { pick: DiscoveryPriority }) {
  const guide = pick.readingGuide;
  if (!guide) return <p className="discovery-guide-pending">重点阅读位置尚待核对，请先查看本期筛选依据。</p>;
  return <>
    <h3 className="discovery-guide-heading">重点读什么</h3>
    <ol className="discovery-guide-focus">{guide.focus.map((item, i) => <li key={`${item.section}-${i}`}>
      <a href={item.url} target="_blank" rel="noreferrer">{item.section}<span aria-hidden="true"> ↗</span></a>
      <p>{item.question}</p>
    </li>)}</ol>
    <div className="discovery-guide-caution"><strong>别把它理解成</strong><p>{guide.caution}</p></div>
  </>;
}
