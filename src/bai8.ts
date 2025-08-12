class Book {
    id: number;
    title: string;
    author: string;
    stock: number;
    status: string;
    constructor(id: number, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member {
    id: number;
    name: string;
    contact: string;
    lendedBooks: number[]; 
    status: string;

    constructor(id: number, name: string, contact: string, status: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = status;
    }
}

class LendedBook {
    memberId: number;
    bookId: number;
    dueDate: string;
    constructor(memberId: number, bookId: number, dueDate: string) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Library {
    books: Book[] = [];
    members: Member[] = [];
    addBook(book: Book) {
        this.books.push(book);
    }

    showBooks() {
        console.log("Danh sach sach trong thu vien:");
        for (let book of this.books) {
            console.log(`ID: ${book.id},Title:${book.title},Author: ${book.author},Stock:${book.stock},Status:${book.status}`);
        }
    }
}
let library = new Library();
const book1 = new Book(1, "Dac Nhan Tam", "Dale Carnegie", 5, "Co san");
const book2 = new Book(2, "Toi Thay Hoa Vang Tren Co Xanh", "Nguyen Nhat Anh", 3, "Co san");
const book3 = new Book(3, "Harry Potter va Hoi Phuong Hoang", "J.K. Rowling", 2, "Co san");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

library.showBooks();
