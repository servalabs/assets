import { Fragment } from "react";
import { splitMoney, type KeyFactSegment } from "./money";

/** Renders text with each money amount wrapped in `<mark class="rm-money">`. */
export function MoneyText({ text, className = "rm-money" }: { text: string; className?: string }) {
  return (
    <>
      {splitMoney(text).map((seg, i) =>
        seg.money ? (
          <mark key={i} className={className}>
            {seg.text}
          </mark>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Renders key-fact segments (from `splitCardKeyFacts`): money and numbers get
 * `className`, words and names get `termClassName` (a subtler variant).
 */
export function KeyFactsText({
  segments,
  className = "rm-money",
  termClassName = "rm-money rm-fact-term",
}: {
  segments: KeyFactSegment[];
  className?: string;
  termClassName?: string;
}) {
  return (
    <>
      {segments.map((seg, i) =>
        seg.kind ? (
          <mark key={i} className={seg.kind === "term" ? termClassName : className}>
            {seg.text}
          </mark>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}
