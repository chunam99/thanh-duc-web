export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;

  const section = document.getElementById(id);
  if (!section) return;

  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}
