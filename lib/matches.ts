/**
 * Matches are kept on the phone (localStorage) and, for logged-in users, synced to their
 * account (/api/matches) so they show up on any device.
 */

export type Verdict = "keep_going" | "ask_out" | "slow_down" | "move_on";
export type Checkin = { at: number; interest: number; verdict: Verdict };
export type Match = {
  id: string;
  name: string;
  memory: string;
  checkins: Checkin[];
  relation?: string; // who they are to the user: crush, friend, colleague…
  pronoun?: "he" | "she" | "they";
  relationDetail?: string; // for "someone else": boss, teacher, ex…
  last?: { verdict: Verdict; nextMove: string; green: string[]; red: string[] };
};

const KEY = "rizz_matches";
export const SOLID_AFTER = 3; // check-ins before the score counts as reliable

export function loadMatches(): Match[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveMatches(list: Match[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

const SYNCED = "rizz_matches_synced";
let pushTimer: ReturnType<typeof setTimeout> | null = null;

/** Saves to the account shortly after a change (batched). */
export function pushMatches(list: Match[]) {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    fetch("/api/matches", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matches: list }),
    }).catch(() => {});
  }, 800);
}

/**
 * Loads the account's matches. The first time on a device, anything saved only on the phone
 * is merged in and uploaded; after that the account copy wins.
 */
export async function syncMatches(local: Match[]): Promise<Match[] | null> {
  const r = await fetch("/api/matches").catch(() => null);
  if (!r?.ok) return null;
  const { matches: remote } = (await r.json()) as { matches: Match[] | null };
  if (!remote) return null; // not logged in with an account
  let list = remote;
  if (localStorage.getItem(SYNCED) !== "1") {
    const ids = new Set(remote.map((m) => m.id));
    list = [...remote, ...local.filter((m) => !ids.has(m.id))];
    if (list.length !== remote.length) pushMatches(list);
    localStorage.setItem(SYNCED, "1");
  }
  saveMatches(list);
  return list;
}

/** On logout, clear this device's copy so the next person doesn't see it. */
export function clearLocalMatches() {
  localStorage.removeItem(KEY);
  localStorage.removeItem(SYNCED);
  localStorage.removeItem("rizz_last_match");
}

/** Recent chats count more: weighted average of the last 5 scores. */
export function overallScore(m: Match): number | null {
  const recent = m.checkins.slice(-5);
  if (!recent.length) return null;
  let sum = 0;
  let w = 0;
  recent.forEach((c, i) => {
    sum += c.interest * (i + 1);
    w += i + 1;
  });
  return Math.round(sum / w);
}

export function trend(m: Match): "up" | "down" | "flat" | null {
  if (m.checkins.length < 2) return null;
  const last = m.checkins[m.checkins.length - 1].interest;
  const prev = m.checkins.slice(-4, -1);
  const avg = prev.reduce((s, c) => s + c.interest, 0) / prev.length;
  if (last - avg >= 8) return "up";
  if (avg - last >= 8) return "down";
  return "flat";
}

export const VERDICTS: Record<Verdict, { label: string; color: string }> = {
  ask_out: { label: "💘 Ask them out", color: "var(--ok)" },
  keep_going: { label: "🙂 Keep it going", color: "var(--warn)" },
  slow_down: { label: "🐢 Slow down", color: "var(--accent2)" },
  move_on: { label: "👋 Time to move on", color: "var(--bad)" },
};
