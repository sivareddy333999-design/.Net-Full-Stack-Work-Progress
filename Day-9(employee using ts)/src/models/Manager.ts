
import { Employee, EmployeeData } from "./Employee";

export class Manager extends Employee {
    teamSize: number;

    constructor(data: EmployeeData, teamSize: number) {
        super(data);
        this.teamSize = teamSize;
    }

    displayManager(): void {
        console.log("Manager:", this.name);
        console.log("Team Size:", this.teamSize);
    }
}
