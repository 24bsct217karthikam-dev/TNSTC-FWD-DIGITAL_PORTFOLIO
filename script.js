// Predefined color themes

const themes = [

  { primary: "#4a90e2", background: "#f9f9f9", text: "#333" },

  { primary: "#e94e77", background: "#fff0f5", text: "#222" },

  { primary: "#2ecc71", background: "#f0fff4", text: "#111" },

  { primary: "#f39c12", background: "#fffaf0", text: "#222" }

];

let currentTheme = 0;

document.getElementById("colorBtn").addEventListener("click", () => {

  // Change to the next theme

  currentTheme = (currentTheme + 1) % themes.length;

  const theme = themes[currentTheme];

  // Update CSS variables dynamically

  document.documentElement.style.setProperty("--primary", theme.primary);

  document.documentElement.style.setProperty("--background", theme.background);

  document.documentElement.style.setProperty("--text", theme.text);

});