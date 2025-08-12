"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor() {
        this.speed = 0;
    }
    speedUp(race) {
        this.speed += race;
        console.log(`tang len ${race}`);
    }
    slowDown(race) {
        this.speed -= race;
        if (this.speed < 0)
            this.speed = 0;
        console.log(`Giam len ${race}`);
    }
    stop() {
        this.speed = 0;
        console.log(`Stop`);
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(30); // Tăng tốc 30 km/h
myVehicle.slowDown(10); // Giảm tốc 10 km/h
myVehicle.stop(); // Dừng lại
