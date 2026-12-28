/** Unfinished work stays in this browser. The LMS can replace these two functions to save it on the server. */
const PREFIX = 'ciy-portal:draft:';

export function readDraft<T>(key: string): T | undefined {
  try {
    const saved = localStorage.getItem(PREFIX + key);
    return saved === null ? undefined : (JSON.parse(saved) as T);
  } catch {
    return undefined;
  }
}

export function saveDraft(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked. The editor still works without drafts.
  }
}
