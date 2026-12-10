class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking");
    }
}
// Creating object
const dog = new Dog("Tommy");
// Calling methods
dog.eat();
dog.bark();
export {};
