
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

class Puppy extends Dog {

    play(): void {
        console.log("Puppy is playing");
    }
}

// Creating objects
const dog = new Dog();
const cat = new Cat();
const puppy = new Puppy();

// Dog methods
dog.eat();
dog.bark();

// Cat methods
cat.eat();
cat.meow();

// Puppy methods
puppy.eat();
puppy.bark();
puppy.play();

export {};
