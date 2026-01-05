document.addEventListener("DOMContentLoaded", () => {
  const btnThemeToggle = document.querySelector("#theme-toggle");

  const API_URL = "/api/serie";

  // Funcionalidade do Modo Claro/Escuro
  btnThemeToggle.addEventListener("click", () => {
    const html = document.querySelector("html");

    document.body.classList.toggle("dark-mode");
    // Salva a preferência do tema no localStorage
    if (html.getAttribute("data-theme") == "dark") {
      html.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    } else if (html.getAttribute("data-theme") == "light") {
      html.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // Carregar preferência do tema
  const loadTheme = () => {
    const theme = localStorage.getItem("theme");
    const html = document.querySelector("html");

    if (theme === "dark") {
      html.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  };

  // Carrega os dados e o tema ao iniciar a página
  loadTheme();
  loadSeries();
});
