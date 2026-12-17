const root = document.documentElement;
const toggleCheckbox = document.getElementById("toggleCheckbox");

toggleCheckbox.checked = root.classList.contains("dark");

toggleCheckbox.addEventListener("change", function () {
  root.classList.toggle("dark", this.checked);
  try {
    localStorage.setItem("theme", this.checked ? "dark" : "light");
  } catch (e) {}
});

// Follow the OS theme until the visitor picks one.
if (window.matchMedia) {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", function (e) {
      let stored = null;
      try {
        stored = localStorage.getItem("theme");
      } catch (err) {}
      if (stored) return;
      root.classList.toggle("dark", e.matches);
      toggleCheckbox.checked = e.matches;
    });
}

// Reveal sections as they scroll into view.
const sections = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("appear");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  sections.forEach(function (s) {
    observer.observe(s);
  });
} else {
  sections.forEach(function (s) {
    s.classList.add("appear");
  });
}

// Header border once the page is scrolled.
const header = document.getElementById("site-header");
function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.getElementById("year").textContent = new Date().getFullYear();
