class Student {
  private id: number;
  private name: string;

  constructor(id: number, name: string) {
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

let studentArr: Student[] = [];

class Classroom {
  students: Student[] = []; 
  showStudents() {
   
    this.students.forEach((student) => {
      console.log(`ID: ${student.getId()},Ten: ${student.getName()}`);
    });
  }

  addStudent(student: Student) {
    this.students.push(student);
  }


  filterStudentByID(id: number) {
    return this.students.filter((student) => student.getId() === id);
  }
  addStudentInClass(studentId: number) {
    for (let i = 0; i < studentArr.length; i++) {
      if (studentArr[i].getId() === studentId) {
        this.students.push(studentArr[i]);
        studentArr.splice(i, 1)//xóa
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
