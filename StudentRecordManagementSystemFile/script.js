//Array of Student Objects
let students = [
    { name: "Anjali", age: 18, marks: 85 },
    { name: "Renuka", age: 19, marks: 78 },
    { name: "Sneha", age: 18, marks: 92 },
    { name: "Mithun", age: 20, marks: 74 },
    { name: "Priya", age: 19, marks: 88 }
];

//Print each Student details
console.log("=== Student Details ===");
for (let student of students) {
    console.log(`Name: ${student.name}, Age: ${student.age}, Marks: ${student.marks}`);
}

// Calculate average marks
let totalMarks = 0;
for (let student of students) {
    totalMarks += student.marks;
}

let averageMarks = totalMarks / students.length;

// Display average
console.log("=========================");
console.log(`Class Average Marks: ${averageMarks.toFixed(2)}`);