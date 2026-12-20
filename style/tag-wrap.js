/*
 * Mobile project-tag typography.
 * Keep bracketed labels and their trailing middle dots together.
 * The desktop wording is restored exactly, and both languages keep
 * using the existing portfolio-language-change event.
 */
(() => {
  const narrow = window.matchMedia("(max-width: 1000px)");
  const originals = new WeakMap();

  function updateProjectTags() {
    document.querySelectorAll(".work-description > span").forEach((tag) => {
      for (const node of tag.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE) continue;

        const previous = originals.get(node);
        const current = node.nodeValue;
        const original = previous && current === previous.formatted
          ? previous.original
          : current;

        if (!narrow.matches) {
          if (current !== original) node.nodeValue = original;
          originals.delete(node);
          continue;
        }

        if (!/\]\s*·\s*\[/.test(original)) {
          originals.delete(node);
          continue;
        }

        // NBSP inside labels and before separators: wrap after the dot,
        // never before it. Visible tag text and punctuation are unchanged.
        const formatted = original
          .replace(/\[[^\]]+\]/gu, (label) => label.replace(/[ \t]+/g, "\u00A0"))
          .replace(/\]\s*·\s*\[/gu, "]\u00A0· [");

        originals.set(node, { original, formatted });
        if (current !== formatted) node.nodeValue = formatted;
      }
    });
  }

  document.addEventListener("portfolio-language-change", updateProjectTags);

  if (typeof narrow.addEventListener === "function") {
    narrow.addEventListener("change", updateProjectTags);
  } else {
    narrow.addListener(updateProjectTags);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateProjectTags, { once: true });
  } else {
    updateProjectTags();
  }
})();
