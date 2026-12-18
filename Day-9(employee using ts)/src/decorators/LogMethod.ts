
export function LogMethod(
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log("Method Executed:", propertyName);
        return originalMethod.apply(this, args);
    };

    return descriptor;
}
