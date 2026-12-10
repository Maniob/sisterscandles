/** Usuwa #hash z adresu. Nie rzuca błędu, gdy strona jest otwarta lokalnie (file://) lub w ramce. */
export function clearHash() {
  try {
    history.replaceState(null, "", window.location.href.split("#")[0]);
  } catch {
    try {
      window.location.hash = "";
    } catch {
      /* nic — strona i tak działa */
    }
  }
}
