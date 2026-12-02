// Invite links: itravelmemoirs.com/?ref=CODE
// The code is kept in this browser until the friend signs up and confirms
// their email. The server decides whether it counts, so this is only a note.

const KEY = "itravel_ref";
const CODE_PATTERN = /^[A-Za-z0-9]{6}$/;

export function captureReferral() {
  try {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("ref");
    if (!code || !CODE_PATTERN.test(code)) return;

    window.localStorage.setItem(KEY, code.toUpperCase());

    // Tidy the address bar, so the code isn't shared again by accident.
    params.delete("ref");
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", url);
  } catch {
    // Private browsing can block storage: the invite just won't count.
  }
}

export function getStoredReferral() {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function clearStoredReferral() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}

export function inviteLink(code) {
  return `${window.location.origin}/?ref=${code}`;
}
