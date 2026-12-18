
export function LogClass(constructor: Function) {
    console.log("Class Decorator Executed");
    console.log("Class Name:", constructor.name);
}
