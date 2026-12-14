
console.log("WEEK 2 - DAY 1");
console.log("Interview Status Tracking");

// 1. var, let and const

var company = "Cynaris Solutions";
let applicantName = "Aishwarya";
const internship = "Full Stack Development";

// 2. Data Types

let age = 21;
let isSelected = true;
let skills = ["HTML", "CSS", "JavaScript"];

let applicant = {
    name: applicantName,
    company: company,
    status: "Screening"
};

// 3. Normal Function

function greetApplicant(name) {
    return "Welcome " + name;
}

// 4. Arrow Function

const updateStatus = (status) => {
    return status;
};

// 5. Template Literals

console.log(`Applicant Name: ${applicantName}`);
console.log(`Company: ${company}`);
console.log(`Internship: ${internship}`);

// 6. Object

console.log("Applicant Details:", applicant);

// 7. Function Call

console.log(greetApplicant(applicantName));

console.log("Updated Status:", updateStatus("Technical Round 1"));

// 8. Array Methods

console.log("Applicant Skills:");

skills.forEach((skill) => {
    console.log(skill);
});

// 9. Scope

function showMessage() {
    let message = "Interview process started";
    console.log(message);
}

showMessage();

console.log("JavaScript Practice Completed!");
