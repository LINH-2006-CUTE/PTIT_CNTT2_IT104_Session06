class Student {
    id: number;
    name: string;
    age: number;

    constructor(id: number, name: string, age: number) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}

class Classroom {
    students: Student[] = [];
    allStudents: Student[] = [];
// them
    addStudent(student: Student) {
        this.students.push(student);
        this.allStudents.push(student);
    }

    // Xoa 
    removeStudent(studentId: number) {

    let student = this.students.find(student => student.id === studentId);
    if (student) {
        this.students = this.students.filter(student => student.id !== studentId);
        let available = this.allStudents.find(student => student.id === studentId);
        if (!available) {
            this.allStudents.push(student);
        }
    } else {
        console.log("Khong tim thay hoc sinh ");
    }
}


    // Sua 
    editStudent(studentId: number, newName: string, newAge: number) {
        let student = this.students.find(student => student.id === studentId);

        if (student) {
            student.name = newName;
            student.age = newAge;
        } else {
            console.log("Khong tim thay hoc sinh ");
        }
    }

    // hien thi danh sach
    showStudents() {
        console.log("Danh sach hoc sinh:");
        for (let student of this.students) {
            console.log(`ID: ${student.id}, Ten: ${student.name}, Tuoi: ${student.age}`);
        }
    }
}

let classroom = new Classroom();


let student1 = new Student(1, "An", 20);
let student2 = new Student(2, "Thanh", 21);
let student3 = new Student(3, "Binh", 22);


classroom.addStudent(student1);
classroom.addStudent(student2);
classroom.addStudent(student3);


classroom.showStudents();

classroom.removeStudent(2);
classroom.showStudents();

classroom.editStudent(1, "lan", 25);
classroom.showStudents();
