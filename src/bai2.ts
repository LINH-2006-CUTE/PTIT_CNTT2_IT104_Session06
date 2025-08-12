abstract class Job {
    public type: string;

    constructor (type: string) {
        this.type = type;
    }

    printType() : void {
        console.log(`Loai cong viec: ${this.type}`);
        
    }

    abstract calculate(): number;
}

class PartimeJob extends Job {
    public workingHour: number;

    constructor (workingHour: number, type: string) {
        super(type);
        this.workingHour = workingHour;
    }
    calculate(): number {
        return 30000*this.workingHour;
    }

}

 class FulltimeJob extends Job {
    constructor (type: string) {
        super(type);
       
    }
    calculate(): number {
         return 10000000;
    }
 }

 const partTime = new PartimeJob(12,"part time");
 const fullTime = new FulltimeJob("full time");

 partTime.printType();
 fullTime.printType();