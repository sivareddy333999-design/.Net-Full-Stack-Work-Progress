
class Animal {

    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name + " is eating");
    }
}

class Dog extends Animal {

    bark(): void {
        console.log(this.name + " is barking");
    }
}

// Creating object
const dog = new Dog("Tommy");

// Calling methods
dog.eat();
dog.bark();

export {};
