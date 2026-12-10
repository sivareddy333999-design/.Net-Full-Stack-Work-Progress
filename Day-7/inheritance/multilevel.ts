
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

class Puppy extends Dog {

    play(): void {
        console.log("Puppy is playing");
    }
}

// Creating object
const puppy = new Puppy();

// Calling methods
puppy.eat();
puppy.bark();
puppy.play();

export {};
