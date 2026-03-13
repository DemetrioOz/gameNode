import Entity from "./Entity.js";
import classData from "./data/classData.json" with { type: "json" };

export default class Player extends Entity {
  classPlayer;
  level;
  experience = 0;
  inventory = [];

  constructor(
    name,
    health,
    attack,
    defense,
    classPlayer,
    level,
    experience,
    inventory,
  ) {
    super(name, health, attack, defense);
    this.classPlayer = classPlayer;
    this.level = level;
    this.experience = experience;
    this.inventory = inventory;
  }

  hello() {
    return "Hello, world!";
  }

  attackEnemy(entity) {
    if (entity.defense === this.attack) {
      return "Miss";
    } else if (entity.defense > this.attack) {
      return "Block";
    } else {
      entity.health -= this.attack - entity.defense;
      if (entity.health <= 0) {
        return "Kill";
      } else {
        return "Hit";
      }
    }
  }
}
