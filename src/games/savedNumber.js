/** Scores saved between visits. Private browsing can block storage, and then they last until the page reloads. */
export function readNumber(key) {
  try {
    return Number(localStorage.getItem(key)) || 0
  } catch {
    return 0
  }
}

export function saveNumber(key, value) {
  try {
    localStorage.setItem(key, String(value))
  } catch {
    // Nothing to do: the game keeps its own copy.
  }
}
