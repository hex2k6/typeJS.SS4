type Person = {
  name: string;
  age: number;
};
type Employee = {
    employeeId: string;
    position: string;
};

type Manager = Person & Employee ;
function fprintManager(manager: Manager): void {
    console.log(`Nhân viên: ${manager.name} (${manager.age} tuổi), Mã nhân viên: ${manager.employeeId} - Phòng: ${manager.position}`);
}
let staff: Manager = {
    name: "Nguyễn Văn A",
    age: 30,
    employeeId: "EMP001",
    position: "Trưởng phòng Kỹ thuật"
};
fprintManager(staff);