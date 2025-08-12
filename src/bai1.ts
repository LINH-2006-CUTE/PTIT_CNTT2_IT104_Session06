 abstract class Shape {
    private name: string;

    constructor (name: string) {
        this.name = name;
    }
    
    getName(): string {
            return this.name;
    }
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor (width: number, height: number, name: string) {
        super(name);
        this.width = width;
        this.height = height;
    }

    getSize(): void {
        console.log(`Chieu rong: ${this.width}`);
        console.log(`Chieu dai: ${this.height}`);
    }
}
const rectangle = new Rectangle (1,5, "HCN");
rectangle.getSize();