"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let studentArr = [];
class Classroom {
    students = [];
    showStudents() {
        console.log("Danh sach học sinh:");
        this.students.forEach((student) => {
            console.log(`ID: ${student.getId()},Ten: ${student.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudentByID(id) {
        return this.students.filter((student) => student.getId() === id);
    }
    addStudentInClass(studentId) {
        for (let i = 0; i < studentArr.length; i++) {
            if (studentArr[i].getId() === studentId) {
                this.students.push(studentArr[i]);
                studentArr.splice(i, 1); //xóa
                break;
            }
        }
    }
}
studentArr.push(new Student(1, "Linh"));
studentArr.push(new Student(2, "An"));
studentArr.push(new Student(3, "Hung"));
studentArr.push(new Student(4, "Mai"));
studentArr.push(new Student(5, "Nam"));
studentArr.push(new Student(6, "Hoa"));
let class1 = new Classroom();
let class2 = new Classroom();
class1.addStudentInClass(1);
class1.addStudentInClass(2);
class1.addStudentInClass(3);
class2.addStudentInClass(4);
class2.addStudentInClass(5);
class2.addStudentInClass(6);
console.log("Hoc sinh lop1;");
class1.showStudents();
console.log("Hoc sinh lop2");
class2.showStudents();
