let students = [
  { name: "Alice", grade: 85 },
  { name: "Bob", grade: 72 },
  { name: "Charlie", grade: 91 }
];
let studentMap = Object.fromEntries(
  students.map(student => [student.name, student.grade])
);
let baseObj = Object.create({});
let fullMap = Object.assign(baseObj, studentMap);
function getGrade(name) {
  if (typeof name !== "string") {
    console.log("Error: Name must be a string");
    return -1;
  }

  if (!Object.keys(fullMap).includes(name)) {
    console.log("Error: Student not found");
    return -1;
  }
  console.log("All Grades:", Object.values(fullMap));

  return fullMap[name];
}
console.log(getGrade("Alice"));   
console.log(getGrade("Daniel"));  
console.log(getGrade(100));  