
const values = new WeakMap<object, Map<string | symbol, any>>();

export function Required(target: object, propertyKey: string | symbol) {
    Object.defineProperty(target, propertyKey, {
        get: function () {
            return values.get(this)?.get(propertyKey);
        },

        set: function (value: any) {
            if (value === undefined || value === null || value === "") {
                console.log(propertyKey.toString() + " is required");
                throw new Error(propertyKey.toString() + " cannot be empty");
            }

            let properties = values.get(this);

            if (!properties) {
                properties = new Map();
                values.set(this, properties);
            }

            properties.set(propertyKey, value);
            console.log(propertyKey.toString() + " validation successful");
        },

        enumerable: true,
        configurable: true
    });
}
