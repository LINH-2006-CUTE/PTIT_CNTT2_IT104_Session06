"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height, name) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`Chieu rong: ${this.width}`);
        console.log(`Chieu dai: ${this.height}`);
    }
}
const rectangle = new Rectangle(1, 5, "HCN");
rectangle.getSize();
