"use client";

import { useState } from "react";

export function OfficialPdfReader({ url, title }: { url: string; title: string }) {
  const [attempt, setAttempt] = useState(0);
  const retry = () => setAttempt(value => value + 1);

  return <div className="official-pdf-reader">
    <div className="official-pdf-toolbar">
      <a href={url} target="_blank" rel="noopener noreferrer">新窗口打开 PDF ↗</a>
      <button type="button" onClick={retry}>重新加载</button>
    </div>
    {/* Cross-origin PDF failures are not reliably observable through load/error.
        Keep the external fallback visible regardless of the frame's state. */}
    <iframe
      key={attempt}
      className="official-pdf-frame"
      src={`${url}#page=1&view=FitH&navpanes=0`}
      title={`${title} · 官方 PDF`}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
    <p className="official-pdf-help">
      PDF 由 arXiv 直接提供，本站不保存副本。
      若浏览器不支持内嵌阅读、显示空白或被拦截，请使用上方「新窗口打开 PDF」。
      <span>PDF 不提供本站逐句翻译／高亮；右侧为原创导师解读。</span>
    </p>
  </div>;
}
