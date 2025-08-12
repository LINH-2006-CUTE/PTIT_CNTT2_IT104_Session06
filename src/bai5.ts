interface Geometry {
    calculateArea(): number;
    calculatePerimeter():number;
}

interface ChangeSpeed {
    speedUp(race: number): void; 
    slowDown(race: number): void; 
    stop(): void;                   
}

class Vehicle implements ChangeSpeed {
    private speed: number;
    constructor() {
        this.speed = 0; 
    }

    speedUp(race:number): void {
        this.speed += race;
        console.log(`tang len ${race}`);
    }

    slowDown(race: number): void {
        this.speed -= race;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giam len ${race}`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Stop`);
    }
}

const myVehicle = new Vehicle();

myVehicle.speedUp(30);   // Tăng tốc 30 km/h
myVehicle.slowDown(10);  // Giảm tốc 10 km/h
myVehicle.stop();        // Dừng lại
