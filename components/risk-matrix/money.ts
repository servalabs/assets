/**
 * Money amounts in incident text ("$5 billion", "€1.2 billion", "₹500 crore",
 * "US$95 million", "$600m"). Only currency amounts — percentages and bare
 * numbers never match. Used by RiskMatrix's opt-in `highlightMoney` and
 * exported so host variants (e.g. servalabs.com's phone version) can reuse it.
 */
export const MONEY_RE =
  /(?:US\$|\$|€|£|₹)\s?\d+(?:,\d+)*(?:\.\d+)?(?:(?:\s?(?:million|billion|trillion|crores?|lakhs?|bn))\b|(?:m|k)\b)?/gi;

export interface MoneySegment {
  text: string;
  money: boolean;
}

/** Split text into plain and money segments (in order; joined they equal the input). */
export function splitMoney(text: string): MoneySegment[] {
  const out: MoneySegment[] = [];
  let last = 0;
  for (const match of text.matchAll(MONEY_RE)) {
    const start = match.index ?? 0;
    if (start > last) out.push({ text: text.slice(last, start), money: false });
    out.push({ text: match[0], money: true });
    last = start + match[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), money: false });
  return out;
}

/** Every money amount found in the text, in order. */
export function findMoney(text: string): string[] {
  return Array.from(text.matchAll(MONEY_RE), (m) => m[0]);
}

export function hasMoney(...texts: string[]): boolean {
  return texts.some((t) => findMoney(t).length > 0);
}

/* ------------------------------------------------------------------------ *
 * Key facts: a broader, opt-in highlight (RiskMatrix `highlightKeyFacts`).
 * Money amounts, percentages, big counts ("87 million users", "5,000
 * machines"), state/security words (military, spy, intelligence agency)
 * and well-known organisation names. Generic: no claim text is edited.
 * ------------------------------------------------------------------------ */

export type KeyFactKind = "money" | "number" | "term";

export interface KeyFactSegment {
  text: string;
  /** null = plain text. */
  kind: KeyFactKind | null;
}

const COUNT_NOUNS =
  "users|people|accounts|records|customers|subscribers|devices|phones|machines|computers|servers|emails|messages|text messages|texts|calls|photos|images|files|documents|pages|pieces|requests|searches|conversations|children|citizens|Americans|Indians|employees|organisations|organizations|companies|websites|apps";

/** Percentages: "77%", "2.5 per cent". */
const PERCENT_RE = /\b\d+(?:\.\d+)?\s?(?:%|per\s?cent\b|percent\b)/gi;
/** Big counts: a scale word and/or a counted noun, never a bare number or a year. */
const COUNT_RE = new RegExp(
  `\\b(?!(?:19|20)\\d\\d\\b)\\d+(?:[.,]\\d+)*\\s?(?:(?:million|billion|trillion|crores?|lakhs?)\\b(?:\\s(?:${COUNT_NOUNS})\\b)?|(?:${COUNT_NOUNS})\\b)`,
  "gi",
);
/** Organisation names: case-sensitive so "apple", "zoom" and "metadata" never match. */
const ORG_RE =
  /\b(?:NSA|CIA|FBI|GCHQ|Pentagon|Mossad|Unit 8200|Five Eyes|PRISM|Pegasus|NSO Group|Palantir|Huawei|Google|Apple|Meta|Facebook|Instagram|WhatsApp|Microsoft|Amazon|AWS|OpenAI|ChatGPT|Zoom|Yahoo)\b/g;
/** State / security words (case-insensitive). */
const WORD_RE =
  /\b(?:military|army|armed forces|defen[cs]e (?:department|ministry|contracts?)|department of defen[cs]e|(?:intelligence|spy) agenc(?:y|ies)|spy(?:ing|ware)?|spies|spied)\b/gi;

/** Names that refer to an entity itself: skipped on that entity's own card. */
export const KEY_FACT_ALIASES: Record<string, string[]> = {
  meta: ["Meta", "Facebook"],
  openai: ["OpenAI", "ChatGPT"],
  amazon: ["Amazon", "AWS"],
  google: ["Google", "Alphabet"],
};

/** Same fact said twice: "spy" / "spies" / "spy agency" are one idea, as are
 *  "194 million texts" / "194 million text messages". */
function factKey(h: Hit): string {
  const t = h.text.toLowerCase().replace(/\s+/g, " ");
  if (h.kind === "term" && /^sp(?:y|ies|ied)/.test(t)) return "spy";
  if (h.kind === "number") return t.split(" ").slice(0, 2).join(" ");
  return t;
}

const PRIORITY: Record<KeyFactKind, number> = { money: 0, number: 1, term: 2 };

interface Hit {
  field: 0 | 1;
  start: number;
  end: number;
  kind: KeyFactKind;
  text: string;
}

function collectHits(text: string, field: 0 | 1, exclude: Set<string>): Hit[] {
  const hits: Hit[] = [];
  const add = (re: RegExp, kind: KeyFactKind) => {
    for (const m of text.matchAll(re)) {
      const start = m.index ?? 0;
      const end = start + m[0].length;
      if (kind === "term" && exclude.has(m[0].toLowerCase())) continue;
      // Earlier (higher-priority) patterns win overlaps.
      if (hits.some((h) => start < h.end && end > h.start)) continue;
      hits.push({ field, start, end, kind, text: m[0] });
    }
  };
  add(MONEY_RE, "money");
  add(PERCENT_RE, "number");
  add(COUNT_RE, "number");
  add(ORG_RE, "term");
  add(WORD_RE, "term");
  return hits;
}

function toSegments(text: string, hits: Hit[]): KeyFactSegment[] {
  const out: KeyFactSegment[] = [];
  let last = 0;
  for (const h of [...hits].sort((a, b) => a.start - b.start)) {
    if (h.start > last) out.push({ text: text.slice(last, h.start), kind: null });
    out.push({ text: h.text, kind: h.kind });
    last = h.end;
  }
  if (last < text.length) out.push({ text: text.slice(last), kind: null });
  return out;
}

export interface KeyFactOptions {
  /** Entity keys or names whose own mentions are not highlighted (e.g. "meta", "Meta"). */
  exclude?: string[];
  /** Most highlights across the whole card (title + description). Default 4. */
  max?: number;
}

/**
 * Split a card's title and description into plain / key-fact segments with
 * one shared budget: money first, then numbers, then words; each distinct
 * fact is marked once (its first mention) so repeats don't add noise.
 */
export function splitCardKeyFacts(
  title: string,
  desc: string,
  { exclude = [], max = 4 }: KeyFactOptions = {},
): { title: KeyFactSegment[]; desc: KeyFactSegment[] } {
  const ex = new Set<string>();
  for (const name of exclude) {
    ex.add(name.toLowerCase());
    for (const alias of KEY_FACT_ALIASES[name.toLowerCase()] ?? []) ex.add(alias.toLowerCase());
  }
  const all = [...collectHits(title, 0, ex), ...collectHits(desc, 1, ex)].sort(
    (a, b) => a.field - b.field || a.start - b.start,
  );
  const seen = new Set<string>();
  const unique = all.filter((h) => {
    const k = factKey(h);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const chosen = new Set(
    [...unique]
      .sort((a, b) => PRIORITY[a.kind] - PRIORITY[b.kind] || a.field - b.field || a.start - b.start)
      .slice(0, max),
  );
  const pick = (field: 0 | 1) => unique.filter((h) => h.field === field && chosen.has(h));
  return { title: toSegments(title, pick(0)), desc: toSegments(desc, pick(1)) };
}

/** Key-fact segments for a single string (its own budget). */
export function splitKeyFacts(text: string, options?: KeyFactOptions): KeyFactSegment[] {
  return splitCardKeyFacts(text, "", options).title;
}
