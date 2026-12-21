// Read the preference before the first paint, including on slow connections.
(() => {
  const root = document.documentElement;
  let choice;
  try {
    choice = localStorage.getItem("nammadevs-theme");
    if (localStorage.getItem("nammadevs-reduce-motion") === "1")
      root.dataset.motion = "reduced";
  } catch {}
  const system = matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  root.dataset.preference =
    choice === "light" || choice === "system" ? choice : "dark";
  root.dataset.theme =
    root.dataset.preference === "system" ? system : root.dataset.preference;
  root.style.colorScheme = root.dataset.theme;
})();
