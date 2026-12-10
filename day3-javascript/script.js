
// DAY 3 - JavaScript ES6+ Basics

// 1. Variables
const company = "Cynaris Solutions";
let internName = "Aishwarya";

console.log("Company:", company);
console.log("Intern:", internName);

// 2. Arrow Function
const greet = (name) => {
    return `Hello, ${name}! Welcome to JavaScript ES6.`;
};

console.log(greet(internName));

// 3. Array Destructuring
const students = ["Aishwarya", "Rahul", "Priya"];

const [student1, student2, student3] = students;

console.log(student1, student2, student3);

// 4. Object Destructuring
const employee = {
    name: "Aishwarya",
    role: "Frontend Intern",
    department: "Development"
};

const { name, role, department } = employee;

console.log(name, role, department);

// 5. Template Literals
const message = `My name is ${name}.
I am a ${role}.
Department: ${department}`;

console.log(message);

// 6. filter()
const marks = [45, 80, 90, 35, 75];

const passedStudents = marks.filter(mark => mark >= 50);

console.log("Passed Marks:", passedStudents);

// 7. map()
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(number => number * 2);

console.log("Doubled Numbers:", doubled);

// 8. reduce()
const total = numbers.reduce((sum, number) => sum + number, 0);

console.log("Total:", total);

// 9. Interactive Browser Button
if (typeof document !== "undefined") {
    const button = document.createElement("button");

    button.textContent = "Click Me";

    document.body.appendChild(button);

    button.addEventListener("click", () => {
        alert("Hello! JavaScript is Working!");
    });
}

