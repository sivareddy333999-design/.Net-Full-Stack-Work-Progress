
import { Employee } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export default class EmployeeService {
    employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {
        this.employees.push(employee);
        console.log("Employee Added Successfully");
    }

    @LogMethod
    updateSalary(id: number, salary: number): void {
        const employee = this.employees.find(emp => emp.id === id);

        if (employee) {
            employee.salary = salary;
            console.log("Salary Updated Successfully");
        } else {
            console.log("Employee Not Found");
        }
    }

    @LogMethod
    displayEmployees(): void {
        this.employees.forEach(emp => {
            console.log(
                emp.id,
                emp.name,
                emp.email,
                emp.salary,
                emp.status
            );
        });
    }
}
