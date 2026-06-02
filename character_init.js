class Character {
    constructor(name, classType) {
        this.name = name;
        this.classType = classType;
        this.level = 1;
        this.hp = 100;
        this.isAlive = true;
        this.inventory = [];
    }
}
const hero1 = new Character ("Neo", "Hacker");
const hero2 = new Character ("Trinity", "Gunner");
const hero3 = new Character("", "Hacker");
hero1.inventory.push("Sword");
const hero4 = new Character("Neo");
const hero5 = new Character(12345, "Hacker");
const hero6 = new Character("Neo", {
    role: "Hacker"
});
console.log(hero1);
console.log(hero2);
console.log(hero3);
console.log(hero4);
console.log(hero5);
console.log(hero6);
const heroes = [];
for (let i = 0; i < 1000; i++) {
    heroes.push(
        new Character(`Hero${i}`, "Warrior")
    );
}
console.log(heroes.length);