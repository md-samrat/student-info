"use strict";
// student info 
// name:Samrat,age:19,isEnrolled:true,courses:JavaScript,TypeScript,ReactJs,NextJs scores:88,89,93,97 ,address:Cumilla,info : samrat,19,true
let student1 = {
    name: 'Samrat',
    age: 19,
    isEnrolled: true,
    courses: ['JavaScript', 'TypeScript', 'ReactJs', 'NextJs'],
    scores: [88, 89, 93, 97],
    address: 'Cumilla',
    info: ['samrat', 19, true]
};
let student2 = {
    name: 'Asif',
    age: 18,
    isEnrolled: false,
    courses: [],
    scores: [],
    address: "Dhaka",
    info: ['asif', 18, false]
};
function displayStudentInfo(student) {
    console.log(`Student Name :${student.name}`);
    console.log(`Student Age :${student.age}`);
    console.log(`Student Status: ${student.isEnrolled}`);
    console.log(`Student Coureses : ${student.courses.join(',')}`);
    console.log(`Student Address : ${student.address}`);
    console.log(`Student Info :${student.info.join(' | ')}`);
}
displayStudentInfo(student1);
