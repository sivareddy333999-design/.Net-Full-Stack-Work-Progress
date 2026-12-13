"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log("Class Decorator Executed");
    console.log("Class Name:", constructor.name);
}
