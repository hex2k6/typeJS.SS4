function interface(student) {
    console.log("T\u00EAn t\u00F4i l\u00E0 ".concat(student.name, ", t\u00F4i ").concat(student.age, " tu\u1ED5i v\u00E0 email c\u1EE7a t\u00F4i l\u00E0 ").concat(student.email, "."));
}
var student1 = {
    name: 'Nguyen Van A',
    age: 20,
    email: 'A@gmail.com'
};
var student2 = {
    name: 'Nguyen Van B',
    age: 22,
    email: 'B@gmail.com'
};
interface(student1);
interface(student2);
