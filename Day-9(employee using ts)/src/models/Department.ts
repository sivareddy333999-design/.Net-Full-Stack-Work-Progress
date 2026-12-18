
export default class Department {
    departmentId: number;
    departmentName: string;
    employees: string[];

    constructor(id: number, name: string) {
        this.departmentId = id;
        this.departmentName = name;
        this.employees = [];
    }

    addEmployee(name: string): void {
        this.employees.push(name);
    }

    displayDepartment(): void {
        console.log("Department:", this.departmentName);
        console.log("Employees:", this.employees);
    }
}
