import { createNoise2D } from "simplex-noise";

const noise = new createNoise2D();

function generateMap(width, height) {
  let map = [];

  for (let y = 0; y < height; y++) {
    let line = [];
    for (let x = 0; x < width; x++) {
      let value = noise(x / 50, y / 50);
      if (value < -0.2) line.push("b");
      else if (value < 0.2) line.push("g");
      else line.push("m");
    }
    map.push(line);
  }
  return map;
}

// Função para renderizar o mapa num elemento HTML
// function renderMapToHTML(map, containerId) {
//   const container = document.getElementById(containerId);
//   if (!container) {
//     console.error(`Elemento com id "${containerId}" não encontrado.`);
//     return;
//   }
//   // Limpa o container antes de renderizar
//   container.innerHTML = "";

//   const table = document.createElement("table");
//   table.style.borderCollapse = "collapse";
//   table.style.fontSize = "12px";
//   table.style.fontFamily = "monospace";
//   table.style.lineHeight = "10px";
//   table.style.background = "#222";
//   for (let y = 0; y < map.length; y++) {
//     const tr = document.createElement("tr");
//     for (let x = 0; x < map[y].length; x++) {
//       const td = document.createElement("td");
//       td.textContent = map[y][x];
//       td.style.padding = "0px 1px";
//       td.style.textAlign = "center";
//       td.style.border = "none";
//       // Opcional: colorir o fundo baseado no tile
//       if (map[y][x] === "🌊") td.style.background = "#003366";
//       else if (map[y][x] === "🟩") td.style.background = "#3e663a";
//       else td.style.background = "#666";
//       tr.appendChild(td);
//     }
//     table.appendChild(tr);
//   }
//   container.appendChild(table);
// }

// Exemplo de uso para um mapa 40x20 (100x100 pode ficar pesado para navegador)
const map = generateMap(100, 100);
console.log(map);

// Use isso numa página HTML com um elemento: <div id="map"></div>
// window.onload = () => {
//   renderMapToHTML(map, "map");
// };
