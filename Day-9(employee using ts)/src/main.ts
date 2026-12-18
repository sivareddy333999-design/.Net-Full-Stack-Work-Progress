
import { Employee } from "./models/Employee";
import Department from "./models/Department";
import { Manager } from "./models/Manager";
import EmployeeService from "./services/EmployeeService";

const employee1 = new Employee({
    id: 101,
    name: "Sankar",
    email: "sankar@gmail.com",
    salary: 30000,
    department: "IT"
});

const employee2 = new Employee({
    id: 102,
    name: "Ravi",
    email: "ravi@gmail.com",
    salary: 35000
});

const manager = new Manager({
    id: 103,
    name: "Kiran",
    email: "kiran@gmail.com",
    salary: 60000
}, 5);

const department = new Department(1, "Software Development");

department.addEmployee(employee1.name);
department.addEmployee(employee2.name);

const service = new EmployeeService();

service.addEmployee(employee1);
service.addEmployee(employee2);
service.addEmployee(manager);

service.displayEmployees();

service.updateSalary(101, 40000);

service.displayEmployees();

department.displayDepartment();

manager.displayManager();
