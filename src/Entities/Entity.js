export default class Entity {
  name;
  health;
  attack;
  defense;

  constructor(name, health, attack, defense) {
    this.name = name;
    this.health = health;
    this.attack = attack;
    this.defense = defense;
  }

  checkBaseStats() {
    return {
      health: this.health,
      attack: this.attack,
      defense: this.defense,
    };
  }
}
