/** Motion language — one expressive curve for entrances, one for state changes. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const; // expo-out: confident, settles softly
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const; // quart in-out: menus, curtains

export const DURATION = {
  fast: 0.35,
  base: 0.8,
  slow: 1.2,
} as const;
