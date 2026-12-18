
import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmployeeStatus = "Active" | "Inactive";

export interface EmployeeData {
    id: number;
    name: string;
    email: string;
    salary: number;
    department?: string;
}

@LogClass
export class Employee {
    @Required
    id: number;

    @Required
    name: string;

    @Required
    email: string;

    salary: number;
    status: EmployeeStatus;

    constructor(data: EmployeeData) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.salary = data.salary;
        this.status = "Active";
    }
}
