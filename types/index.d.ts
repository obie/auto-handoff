/**
 * When the main loop last went idle, in `$.clock.now()`'s milliseconds; null
 * while a turn runs, once the handoff has run, and after a /clear.
 */
export type IdleSince = number | null

/**
 * The handoff this session wrote last, and whether nothing has happened since;
 * null before the first and after a /clear.
 */
export type Handoff = { path: string; isLatest: boolean } | null

declare module 'claude-code' {
  interface PluginState {
    'auto-handoff': {
      idleSince: IdleSince
      isDone: boolean
      handoff: Handoff
    }
  }
}
