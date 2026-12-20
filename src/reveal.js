// Gentle fade-up for anything with the class "reveal", as it scrolls into
// view. Watches for new pages too, since the site changes pages without
// reloading. People who prefer reduced motion see everything at once.

export function revealOnScroll() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    document.documentElement.classList.add("no-reveal");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  const watch = () => {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
      observer.observe(element);
    });
  };

  watch();
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
}
