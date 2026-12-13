"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = require("./Employee");
class Manager extends Employee_1.Employee {
    constructor(data, teamSize) {
        super(data);
        this.teamSize = teamSize;
    }
    displayManager() {
        console.log("Manager:", this.name);
        console.log("Team Size:", this.teamSize);
    }
}
exports.Manager = Manager;
