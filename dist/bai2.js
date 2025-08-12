"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loai cong viec: ${this.type}`);
    }
}
class PartimeJob extends Job {
    workingHour;
    constructor(workingHour, type) {
        super(type);
        this.workingHour = workingHour;
    }
    calculate() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    calculate() {
        return 10000000;
    }
}
const partTime = new PartimeJob(12, "part time");
const fullTime = new FulltimeJob("full time");
partTime.printType();
fullTime.printType();
