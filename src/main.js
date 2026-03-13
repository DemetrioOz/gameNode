import Monster from "./Entities/Monster.js";
import Player from "./Entities/Player.js";
import monsters from "./data/monsterData.json" with { type: "json" };

(() => {
  const player = new Player("User", 100, 10, 10, "Warrior", 1, 0, [], []);
  console.log(player.checkBaseStats());

  function spawnMonster(id) {
    const data = monsters.find((monster) => monster.id === id);
    return new Monster(
      data.id,
      data.name,
      data.health,
      data.attack,
      data.defense,
    );
  }
  const goblin = spawnMonster("goblin");
  console.log(goblin.checkBaseStats());
  console.log(player.attackEnemy(goblin));
  console.log(goblin.checkBaseStats());
})();
