interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}

class Circle implements Geometry {
    private radius: number;
    constructor(radius: number) {
        this.radius = radius;
    }
    calculateArea(): number {
        return Math.PI*this.radius * this.radius;
    }

    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle implements Geometry {
    private width: number;
    private height: number;

    constructor(width: number,height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width*this.height;
    }

    calculatePerimeter(): number {
        return (this.width + this.height)*2;
    }
}


const circle = new Circle(2);
const rectangle = new Rectangle(5,12);


console.log("Dien tich cua hinh tron :",circle.calculateArea());
console.log("Chu vi cua hinh tron:",circle.calculatePerimeter());


console.log("Dien tich hinh chu nhat:",rectangle.calculateArea());
console.log("Chu vi hinh chu nhat:",rectangle.calculatePerimeter());
