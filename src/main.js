// import Monster from "./Entities/Monster.js";
import Player from "./Entities/Player.js";
// import monsters from "./data/monsterData.json" with { type: "json" };
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

(async () => {
  const classPlayer = "";
  const player = new Player();
  // rl.question("Enter your name: ", (name) => {
  //   player.createPlayer(name);
  //   rl.close();
  // });
  player.showClasses();
  rl.question("Enter your name: ", (name) => {
    player.chooseClass(name);
    rl.close();
  });
  player.chooseClass();
  console.log(player);
  // function spawnMonster(id) {
  //   const data = monsters.find((monster) => monster.id === id);
  //   return new Monster(classData
  //     data.id,
  //     data.name,
  //     data.health,
  //     data.attack,
  //     data.defense,
  //   );
  // }
  // const goblin = spawnMonster("goblin");
  // console.log(goblin.checkBaseStats());
  // console.log(player.attackEnemy(goblin));
  // console.log(goblin.checkBaseStats());
})();
