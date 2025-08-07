interface student {
    name: string,
    age: number,
    email: string
}
function interface(student: student): void {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}

let student1 : student = {
    name: 'Nguyen Van A',
    age: 20,
    email: 'A@gmail.com'
};
let student2 : student = {
    name: 'Nguyen Van B',
    age: 22,
    email: 'B@gmail.com'
};
interface(student1);
interface(student2);