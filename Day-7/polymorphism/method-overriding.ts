
class Animal {

    sound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    override sound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    override sound(): void {
        console.log("Cat meows");
    }
}

// Runtime polymorphism
const animal1: Animal = new Dog();
const animal2: Animal = new Cat();

// Calling overridden methods
animal1.sound();
animal2.sound();

export {};
