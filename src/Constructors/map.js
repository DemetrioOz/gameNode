import { createNoise2D } from "simplex-noise";

const noise = new createNoise2D();

function generateMap(width, height) {
  let map = [];

  for (let y = 0; y < height; y++) {
    let line = [];
    for (let x = 0; x < width; x++) {
      let value = noise(x / 50, y / 50);
      if (value < -0.2) line.push("🌊");
      else if (value < 0.2) line.push("🟩");
      else line.push("⛰️");
    }
    map.push(line);
  }
  return map;
}

const map = generateMap(100, 100);
console.log(map);
