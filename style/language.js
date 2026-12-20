// The globe switch and language initialization live in translation.js.
// ========================================
// FIRST-TIME SLOVAK TRANSLATION NOTICE
// ========================================

const translationNotice = document.getElementById("translationNotice");
const closeTranslationNotice = document.getElementById("closeTranslationNotice");

function showTranslationNotice() {

  if (!translationNotice) return;

  // Has the visitor already seen the notice?
  try {
    if (localStorage.getItem("translationNoticeShown")) return;
    localStorage.setItem("translationNoticeShown", "true");
  } catch (error) {
    // The language switch still works when storage is disabled.
  }

  // Show notification
  setTimeout(() => {
    translationNotice.classList.add("show");
  }, 300);

  // Automatically hide after 7 500 seconds
  setTimeout(() => {
    translationNotice.classList.remove("show");
  }, 7500);

}

// Close button
if (closeTranslationNotice) {

  closeTranslationNotice.addEventListener("click", () => {
    translationNotice.classList.remove("show");
  });

}
