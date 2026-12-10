console.clear();

function heading(title) {
    console.log(
        "%c========== " + title + " ==========",
        "color: blue; font-size: 16px; font-weight: bold;"
    );
}

function operation(name, before, after) {
    console.log("%c" + name, "color: green; font-weight: bold;");
    console.log("Before:", before);
    console.log("After:", after);
    console.log("------------------------------");
}

heading("JavaScript Introduction");

console.log("Student Management Application");

console.log("Identifiers: name, age, student");
console.log("Keywords: var, let, const");
console.log("Literals: Magbul, 21, true");
console.log("Operators: +, -, *, =");
console.log("Separators: (), {}, [], ;, ,");

let studentName = "ch siva sankar reddy";
let age = 21;
let course = "B.Tech IoT";

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);


heading("Variables");

var college = "SRGEC";
console.log("Original College:", college);

college = "Gudlavalleru Engineering College";
console.log("After Reassignment:", college);

college = "SRGEC";
console.log("Final College:", college);

let marks = 85;
console.log("Original Marks:", marks);

marks = 90;
console.log("Updated Marks:", marks);

const rollNumber = 101;
console.log("Roll Number:", rollNumber);

console.log("var: Redeclaration and reassignment allowed");
console.log("let: Reassignment allowed, redeclaration not allowed");
console.log("const: Redeclaration and reassignment not allowed");


heading("Hoisting");

console.log("Before declaration, a =", a);

var a = 10;

console.log("After declaration, a =", a);

try {
    console.log(b);
} catch (error) {
    console.warn("Let Hoisting:", error.message);
}

let b = 20;
console.log("After declaration, b =", b);

try {
    console.log(c);
} catch (error) {
    console.warn("Const Hoisting:", error.message);
}

const c = 30;
console.log("After declaration, c =", c);


heading("JavaScript Data Types");

let number = 100;
let string = "JavaScript";
let boolean = true;
let undefinedValue;
let nullValue = null;
let bigNumber = 12345678901234567890n;
let symbolValue = Symbol("student");

let student = {
    name: "ch siva sankar reddy",
    age: 21,
    course: "B.Tech IoT"
};

console.table([
    { Value: number, DataType: typeof number },
    { Value: string, DataType: typeof string },
    { Value: boolean, DataType: typeof boolean },
    { Value: undefinedValue, DataType: typeof undefinedValue },
    { Value: nullValue, DataType: typeof nullValue },
    { Value: bigNumber.toString(), DataType: typeof bigNumber },
    { Value: symbolValue.toString(), DataType: typeof symbolValue },
    { Value: JSON.stringify(student), DataType: typeof student }
]);

console.log("typeof null returns object due to historical JavaScript behavior.");

document.getElementById("details").innerHTML =
    "Name: " + studentName +
    "<br>Age: " + age +
    "<br>Course: " + course +
    "<br>College: " + college +
    "<br>Marks: " + marks +
    "<br>Roll Number: " + rollNumber;


heading("Array Operations");

let students = [
    "ramu",
    "vamsi",
    "surya ganesh",
    "chaithanay",
    "Sarath",
    "Ravi",
    "likitha",
    "Anjali",
    "Vamsi nadh",
    "Sai ram"
];

console.log("Original Array:");
console.table(students);

let beforePush = [...students];
students.push("Ramesh");
operation("Push - Add element at end", beforePush, students);

let beforePop = [...students];
students.pop();
operation("Pop - Remove last element", beforePop, students);

let beforeShift = [...students];
students.shift();
operation("Shift - Remove first element", beforeShift, students);

let beforeUnshift = [...students];
students.unshift("ch siva sankar reddy");
operation("Unshift - Add element at beginning", beforeUnshift, students);

heading("Slice");

let selectedStudents = students.slice(0, 3);
console.log("Original Array:", students);
console.log("Selected Students:", selectedStudents);

heading("Splice");

let beforeSplice = [...students];
students.splice(2, 1, "surya ganesh");
operation("Splice - Replace an element", beforeSplice, students);

heading("IndexOf");

console.log("Index of Priya:", students.indexOf("likitha"));

heading("Includes");

console.log("Is Rahul available?", students.includes("sai ram"));

heading("Join");

console.log("Joined Students:", students.join(", "));

heading("Concat");

let newStudents = ["sarath", "sai ram"];
let allStudents = students.concat(newStudents);

console.log("Original Array:", students);
console.log("New Array:", newStudents);
console.log("Combined Array:", allStudents);

heading("Reverse");

let reverseStudents = [...students].reverse();

console.log("Original Array:", students);
console.log("Reversed Array:", reverseStudents);

heading("Sort");

let sortedStudents = [...students].sort();

console.log("Original Array:", students);
console.log("Sorted Array:", sortedStudents);

heading("ForEach");

students.forEach(function(name, index) {
    console.log("Index:", index, "Student:", name);
});

heading("Map");

let upperNames = students.map(function(name) {
    return name.toUpperCase();
});

console.log("Original Names:", students);
console.log("Uppercase Names:", upperNames);

heading("Filter");

let filteredNames = students.filter(function(name) {
    return name.length > 4;
});

console.log("Students with more than 4 characters:", filteredNames);

heading("Find");

let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});

console.log("First student whose name starts with S:", foundStudent);


document.getElementById("students").innerHTML =
    students.join("<br>");

document.getElementById("types").innerHTML =
    "Number: " + typeof number +
    "<br>String: " + typeof string +
    "<br>Boolean: " + typeof boolean +
    "<br>Undefined: " + typeof undefinedValue +
    "<br>Null: " + typeof nullValue +
    "<br>BigInt: " + typeof bigNumber +
    "<br>Symbol: " + typeof symbolValue +
    "<br>Object: " + typeof student;

heading("Application Completed");

console.log("All operations executed successfully!");