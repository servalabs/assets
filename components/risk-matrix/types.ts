import type { CSSProperties, ReactNode } from "react";

export type Severity = "CRITICAL" | "HIGH" | "UNKNOWN";

/** A single citation. `label` is what the UI shows on the chip — the publisher
 *  name (e.g. "Reuters", "FTC", "EDPB") so sources read as named evidence rather
 *  than "Source 1". Chips wrap (flex-wrap, no nowrap), so long names are fine. */
export interface RiskSource {
  url: string;
  label: string;
}

export interface RiskEvent {
  year: string;
  severity: Severity;
  title: string;
  desc: string;
  sources: RiskSource[];
  /** Editorial image key, resolved via the bundled asset map (optional). */
  image?: string;
  /** Audiences this event is most relatable to (e.g. ["IN"]). See exposures.ts. */
  audiences?: string[];
  /** 1 = everyday life, 2 = organisations, 3 = government/spy background. */
  rank?: 1 | 2 | 3;
  /** Shown first for its entity (see exposures.ts). */
  pin?: boolean;
  /** Plain short wording (see simple-wording.ts), shown instead of
   *  `title` / `desc` only in the opt-in highlights mode. */
  simpleTitle?: string;
  simpleDesc?: string;
}

export interface Scandal {
  name: string;
  /** Logo key resolved via the bundled asset map (e.g. "google-logo.svg"). */
  logo: string;
  /** Node/brand accent color (any CSS color). */
  color: string;
  /** Short editorial tagline shown under the name, e.g. "The Data Harvester". */
  description: string;
  /** Placement: orbiting tech giant, or a central intel/state node. */
  category: "tech" | "agency";
  events: RiskEvent[];
}

/** Demo values shown by the bundled FingerprintMirror. All optional — the
 *  component ships sensible defaults, so hosts inject nothing to get a working
 *  panel. Country-specific hosts can pass neutral values here. */
export interface FingerprintConfig {
  tagline?: ReactNode;
  identity?: string;
  ip?: string;
  location?: string;
  isp?: string;
  timezone?: string;
}

export interface RiskMatrixProps {
  /** Extra class on the component root (host theming hook). */
  className?: string;
  /** Inline styles on the component root — the intended place to map the
   *  `--rm-*` theme variables to a host's own tokens (inline wins over the
   *  stylesheet defaults). */
  style?: CSSProperties;
  /** Small uppercase kicker above the title. */
  eyebrow?: ReactNode;
  /** Main heading. */
  title?: ReactNode;
  /** Supporting line under the heading. */
  subtitle?: ReactNode;
  /** Right-panel content shown when the YOU node is selected.
   *  Defaults to the bundled FingerprintMirror. Pass `null` to disable. */
  youPanel?: ReactNode;
  /** Config for the default FingerprintMirror (ignored when `youPanel` is set). */
  fingerprint?: FingerprintConfig;
  /** Label rendered in the YOU node (default "YOU"). */
  youLabel?: string;
  /** Optional flag image URL rendered inside the YOU node. */
  youFlagUrl?: string;
  /** Opt-in "scroll through companies" mode. Ordered entity keys: the panel
   *  opens on the first one, and scrolling past the end (or start) of the
   *  panel's history moves to the next (or previous) entity. Prev/next
   *  buttons offer the same for touch and keyboard. Omit to keep the
   *  original click-to-select panel. */
  scrollChain?: string[];
  /** Float events tagged with this audience (e.g. "IN") to the top of each
   *  entity's history and mark them with `featuredAudienceLabel`. */
  featuredAudience?: string;
  /** Badge text for featured events (default "Relevant to you"). */
  featuredAudienceLabel?: string;
  /** Custom order for each entity's history. Receives the entity's events in
   *  data order and returns them in display order (it may reorder, never
   *  needs to copy). Overrides the `featuredAudience` float-to-top; the
   *  featured badge is still shown. Pass a stable (module-level) function. */
  sortEvents?: (events: RiskEvent[]) => RiskEvent[];
  /** Entity keys for the orbiting ring, in clockwise order from the lower
   *  left. Defaults to `TECH_ORDER`. Agencies always stay in the centre. */
  techOrder?: string[];
  /** Highlight currency amounts ("$5 billion", "€1.2 billion", "₹500 crore")
   *  in incident headlines and explanations, and show a "Money" chip on those
   *  incidents. */
  highlightMoney?: boolean;
  /** Broader text highlight: money, percentages, big counts, security words
   *  (military, spy, intelligence agency) and well-known organisation names,
   *  at most a handful per card; the selected entity's own name is skipped.
   *  Replaces the text part of `highlightMoney` (its chip still follows
   *  `highlightMoney` / `hideEventChips`). */
  highlightKeyFacts?: boolean;
  /** Hide the per-incident chips (severity, featured audience, money). The
   *  sort order and the featured card tint are unchanged. */
  hideEventChips?: boolean;
  /** Hide the "Compliance & Risk History" heading above the incident list. */
  hideTimelineTitle?: boolean;
  /** Central agency cluster: "row" (default, side by side) or "triangle"
   *  (the larger second agency, the US flag, centred with the other three
   *  around it). */
  agencyLayout?: "row" | "triangle";
  /** Opt-in highlights mode: picks an entity's few key incidents (receives
   *  its events in data order). Wheeling over the map card switches the panel
   *  to these, shown with their plain `simpleTitle` / `simpleDesc` wording;
   *  wheeling over the panel (or clicking a node) returns to the full list.
   *  Wheel switching needs `scrollChain` and `holdWheel`. Pass a stable function. */
  orbitHighlights?: (events: RiskEvent[]) => RiskEvent[];
  /** Opt-in "hold the page" wheel mode for scroll-driven hosts: while this
   *  returns true, wheeling over the matrix moves through the chain (see
   *  `orbitHighlights`) and never scrolls the page until the chain's end.
   *  Return false (e.g. while the host is still animating the matrix in) to
   *  let the page scroll. Replaces the default end-of-list chaining. */
  holdWheel?: () => boolean;
  /** Light up the selected agency in the centre cluster the way a selected
   *  orbit node is lit. */
  markActiveAgency?: boolean;
}
