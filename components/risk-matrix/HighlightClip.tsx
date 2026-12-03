import { Fragment, type CSSProperties } from "react";
import { splitCardKeyFacts, type KeyFactSegment } from "./money";
import type { RiskEvent } from "./types";

/** Marker sweeps start after the clipping lands, then follow one another. */
const SWEEP_START_S = 0.35;
const SWEEP_STEP_S = 0.32;

interface HighlightClipProps {
  event: RiskEvent;
  entityName: string;
  entityLogo?: string;
  /** 0-based position among the entity's highlights, and how many there are. */
  index: number;
  count: number;
  /** Entity names not to mark (its own name on its own card). */
  exclude: string[];
  totalEvents: number;
  onShowAll: () => void;
}

/**
 * Highlights mode (RiskMatrix `orbitHighlights`): one incident at a time as a
 * newspaper clipping. The plain hook is the headline, the plain line runs
 * under it, and a highlighter marker sweeps across the key facts (money, %,
 * big counts, agencies, companies) one after another. Reduced motion: the
 * marks are simply shown.
 */
export default function HighlightClip({
  event,
  entityName,
  entityLogo,
  index,
  count,
  exclude,
  totalEvents,
  onShowAll,
}: HighlightClipProps) {
  const headline = event.simpleTitle ?? event.title;
  const line = event.simpleDesc ?? event.desc;
  const facts = splitCardKeyFacts(headline, line, { exclude, max: 4 });
  let order = 0;
  const marked = (segments: KeyFactSegment[]) =>
    segments.map((seg, i) =>
      seg.kind ? (
        <mark
          key={i}
          className={`rm-clip-mark${seg.kind === "term" ? " rm-clip-mark--term" : ""}`}
          style={{ "--rm-sweep-delay": `${SWEEP_START_S + order++ * SWEEP_STEP_S}s` } as CSSProperties}
        >
          {seg.text}
        </mark>
      ) : (
        <Fragment key={i}>{seg.text}</Fragment>
      ),
    );
  const source = event.sources[0];

  return (
    <div className="rm-clip-view">
      <div className="rm-clip-meta">
        {entityLogo && <img src={entityLogo} alt="" decoding="async" />}
        <span className="rm-clip-entity">{entityName}</span>
        <span className="rm-clip-count" aria-live="polite">
          {index + 1} of {count}
        </span>
      </div>

      <article className="rm-clip">
        <p className="rm-clip-dateline">
          {source ? (
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          ) : null}
          {source ? " · " : ""}
          {event.year}
        </p>
        <h4 className="rm-clip-head">{marked(facts.title)}</h4>
        <p className="rm-clip-line">{marked(facts.desc)}</p>
      </article>

      <div className="rm-clip-foot">
        <span className="rm-clip-dots" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={i === index ? "is-on" : undefined} />
          ))}
        </span>
        <span className="rm-clip-hint">Scroll the map for more</span>
        {totalEvents > count && (
          <button type="button" className="rm-hl-all" onClick={onShowAll}>
            See all {totalEvents}
          </button>
        )}
      </div>
    </div>
  );
}
