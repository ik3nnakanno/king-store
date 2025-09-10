document.addEventListener("DOMContentLoaded", () => {
  // Check if user has visited before
  const visitedBefore = localStorage.getItem("visited");

  // Set delay based on first visit or not
  const delay = visitedBefore ? 500 : 3500;

  setTimeout(() => {
    // Safely add classes only if elements exist
    document.querySelector(".hero-content")?.classList.add("active");
    document.querySelector(".hero .promo")?.classList.add("active");
    // Mark site as visited
    localStorage.setItem("visited", "true");
  }, delay);
});
