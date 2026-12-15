import type { Content } from "@/content";
import { GuaranteeIcon } from "./icons";

export function GuaranteeBand({ content }: { content: Content }) {
  const t = content.guarantee;
  return (
    <aside className="guar" id="guarantee" aria-labelledby="guar-title">
      <h3 className="guar-title" id="guar-title">
        <GuaranteeIcon />
        <span>{t.title}</span>
      </h3>
      <div className="guar-sep" aria-hidden="true" />
      <div className="guar-text">
        <span className="guar-tag">{t.tag}</span>
        <p>{t.text}</p>
      </div>
    </aside>
  );
}
