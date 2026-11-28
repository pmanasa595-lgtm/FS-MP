const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector(".theme-icon");
const themeText = themeToggleBtn.querySelector(".theme-text");
const rootElement = document.documentElement;

// Load saved theme or default to light
const savedTheme = localStorage.getItem("campus-theme") || "light";
applyTheme(savedTheme);

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = rootElement.getAttribute("data-theme");
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("campus-theme", nextTheme);
});

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  if (theme === "dark") {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }
}