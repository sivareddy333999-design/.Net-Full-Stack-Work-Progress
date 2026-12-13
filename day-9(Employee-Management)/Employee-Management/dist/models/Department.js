"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    constructor(id, name) {
        this.departmentId = id;
        this.departmentName = name;
        this.employees = [];
    }
    addEmployee(name) {
        this.employees.push(name);
    }
    displayDepartment() {
        console.log("Department:", this.departmentName);
        console.log("Employees:", this.employees);
    }
}
exports.default = Department;
