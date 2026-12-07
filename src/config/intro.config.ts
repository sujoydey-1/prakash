/**
 * Permanent Central Configuration — Signature Opening Animation
 *
 * Protected Architecture Note:
 * The SignatureIntro component is a permanent, client-approved branding feature.
 * Future homepage, hero, layout, and content redesigns must preserve this
 * configuration and the global root-layout integration unless the client
 * explicitly requests its removal.
 */

export const INTRO_ENABLED = true;

/**
 * When true (default), the opening intro replays on every full-page load or
 * browser refresh (normal refresh, hard refresh, new tab, incognito), while
 * remaining suppressed during internal SPA route changes and section navigation.
 */
export const INTRO_REPLAY_ON_REFRESH = true;

/**
 * Legacy/stale storage keys cleared automatically when INTRO_REPLAY_ON_REFRESH
 * is enabled so stale browser state never silently suppresses the opening intro.
 */
export const INTRO_STALE_STORAGE_KEYS = [
  "pn_signature_intro_seen_v1",
] as const;

export const INTRO_COPY = {
  brandLeft: "Prakash Nimbalkar.",
  brandRight: "PN.",
  marqueeStatement: "STRATEGY · EXECUTION · GROWTH · ",
  loadingLabel: "LOADING",
  welcomeLabel: "WELCOME",
  skipLabel: "Skip Intro",
} as const;

export const INTRO_TIMING = {
  /** Minimum branded countdown curve in ms (Phase 1–2: ~0.15s..1.0s) */
  counterDurationMs: 880,
  /** Maximum time counter may wait on font readiness before completing anyway */
  fontWaitCapMs: 1080,
  /** Brief beat at 100% before capsule expansion begins */
  expandDelayMs: 90,
  /** Time from expansion start until black full-screen begins dissolving into homepage */
  revealDelayMs: 660,
  /** Total time from expansion start until overlay completely unmounts */
  completeDelayMs: 1200,
  /** Bounded hard safety fallback ceiling from mount ensuring homepage is never blocked */
  hardTimeoutMs: 2600,
} as const;

export const INTRO_CONFIG = {
  enabled: INTRO_ENABLED,
  replayOnRefresh: INTRO_REPLAY_ON_REFRESH,
  staleStorageKeys: INTRO_STALE_STORAGE_KEYS,
  copy: INTRO_COPY,
  timing: INTRO_TIMING,
  sessionKey: "pn_signature_intro_seen_v1",
} as const;
