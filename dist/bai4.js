"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return (this.width + this.height) * 2;
    }
}
const circle = new Circle(2);
const rectangle = new Rectangle(5, 12);
console.log("Dien tich cua hinh tron :", circle.calculateArea());
console.log("Chu vi cua hinh tron:", circle.calculatePerimeter());
console.log("Dien tich hinh chu nhat:", rectangle.calculateArea());
console.log("Chu vi hinh chu nhat:", rectangle.calculatePerimeter());
