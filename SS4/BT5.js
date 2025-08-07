function fprintManager(manager) {
    console.log("Nh\u00E2n vi\u00EAn: ".concat(manager.name, " (").concat(manager.age, " tu\u1ED5i), M\u00E3 nh\u00E2n vi\u00EAn: ").concat(manager.employeeId, " - Ph\u00F2ng: ").concat(manager.position));
}
var staff = {
    name: "Nguyễn Văn A",
    age: 30,
    employeeId: "EMP001",
    position: "Trưởng phòng Kỹ thuật"
};
fprintManager(staff);
