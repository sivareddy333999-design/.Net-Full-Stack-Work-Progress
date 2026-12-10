
interface Camera {

    takePhoto(): void;
}

interface MusicPlayer {

    playMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {

    takePhoto(): void {
        console.log("Taking a photo");
    }

    playMusic(): void {
        console.log("Playing music");
    }
}

// Creating object
const phone = new SmartPhone();

// Calling methods
phone.takePhoto();
phone.playMusic();

export {};
