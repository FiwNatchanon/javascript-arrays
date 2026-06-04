const employees = [
  {
    name: "James",
    age: 40,
    hobbies: ["Football", "Social media"],
  },
  {
    name: "Alex",
    age: 25,
    hobbies: ["Cryptocurrency", "Social media"],
  },
  {
    name: "Alicia",
    age: 29,
    hobbies: ["Shopping", "Reading novels"],
  },
  {
    name: "Kody",
    age: 19,
    hobbies: ["Computer games", "Wakeboard"],
  },
];

updateEmployees.pop(); //ผมไม่แน่ใจว่าโจทย์ต้องการให้ลบแบบนี้แล้วเจอ Error
employees.pop(); //หรือให้ลบปกติแบบนี้ 
console.log(employees)
