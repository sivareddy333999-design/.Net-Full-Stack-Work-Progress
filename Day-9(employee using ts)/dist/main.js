"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = require("./models/Employee");
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = require("./models/Manager");
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
const employee1 = new Employee_1.Employee({
    id: 101,
    name: "Sankar",
    email: "sankar@gmail.com",
    salary: 30000,
    department: "IT"
});
const employee2 = new Employee_1.Employee({
    id: 102,
    name: "Ravi",
    email: "ravi@gmail.com",
    salary: 35000
});
const manager = new Manager_1.Manager({
    id: 103,
    name: "Kiran",
    email: "kiran@gmail.com",
    salary: 60000
}, 5);
const department = new Department_1.default(1, "Software Development");
department.addEmployee(employee1.name);
department.addEmployee(employee2.name);
const service = new EmployeeService_1.default();
service.addEmployee(employee1);
service.addEmployee(employee2);
service.addEmployee(manager);
service.displayEmployees();
service.updateSalary(101, 40000);
service.displayEmployees();
department.displayDepartment();
manager.displayManager();
