
class Animal {

    eat(): void {
        console.log("Animal is eating");
    }
}

class Dog extends Animal {

    bark(): void {
        console.log("Dog is barking");
    }
}

class Cat extends Animal {

    meow(): void {
        console.log("Cat is meowing");
    }
}

// Creating objects
const dog = new Dog();
const cat = new Cat();

// Dog methods
dog.eat();
dog.bark();

// Cat methods
cat.eat();
cat.meow();

export {};
