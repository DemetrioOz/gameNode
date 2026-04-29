import classData from "../data/classData.json" with { type: "json" };

export default class Player {
  classPlayer;
  level = 1;
  experience = 0;
  inventory = [];

  health;
  attack;
  defense;

  abilities;

  constructor(name) {
    this.name = name;
  }

  showClasses() {
    Object.values(classData).map((classe) => console.log(classe));
    return;
  }

  chooseClass(classPlayer) {
    const data = classData[classPlayer];
    if (!data) {
      console.log("Escolha uma classe válida");
      return;
    }

    this.classPlayer = classPlayer;
    this.health = data.health;
    this.attack = data.attack;
    this.defense = data.defense;
    this.abilities = data.abilities;
    return;
  }

  hello() {
    return "Hello, world!";
  }

  // attackEnemy(entity) {
  //   if (entity.defense === this.attack) {
  //     return "Miss";
  //   } else if (entity.defense > this.attack) {
  //     return "Block";
  //   } else {
  //     entity.health -= this.attack - entity.defense;
  //     if (entity.health <= 0) {
  //       return "Kill";
  //     } else {
  //       return "Hit";
  //     }
  //   }
  // }
}
