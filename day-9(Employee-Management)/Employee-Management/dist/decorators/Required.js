"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
const values = new WeakMap();
function Required(target, propertyKey) {
    Object.defineProperty(target, propertyKey, {
        get: function () {
            var _a;
            return (_a = values.get(this)) === null || _a === void 0 ? void 0 : _a.get(propertyKey);
        },
        set: function (value) {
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
