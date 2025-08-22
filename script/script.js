
function toggleMode() {
  // Seleciona o elemento HTML (<html>)
  const html = document.documentElement;

  // Alterna a classe "light" no <html>
  html.classList.toggle("light");

  // Seleciona a imagem dentro do #profile
  const img = document.querySelector("#profile img");

  // Verifica se o modo claro está ativo
  if (html.classList.contains("light")) {
    // Se sim, altera a imagem para ingridy1.jpg
    img.setAttribute("src", "./img/ingridy1.jpg");
  } else {
    // Se não, altera a imagem para ingridy2.jpg
    img.setAttribute("src", "./img/ingridy2.jpg");
  }
}
