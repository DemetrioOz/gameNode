import Entity from "./Entity.js";

export default class Player extends Entity {
  classe;
  level;
  experience = 0;
  inventory = [];

  constructor(
    name,
    health,
    attack,
    defense,
    classe,
    level,
    experience,
    inventory,
  ) {
    super(name, health, attack, defense);
    this.classe = classe;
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
      // Aqui está o cálculo do dano: ataque - defesa
      entity.health -= this.attack - entity.defense;
      if (entity.health <= 0) {
        return "Kill";
      } else {
        return "Hit";
      }
    }
  }
}
