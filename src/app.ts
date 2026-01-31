// student info 
// name:Samrat,age:19,isEnrolled:true,courses:JavaScript,TypeScript,ReactJs,NextJs scores:88,89,93,97 ,address:Cumilla,info : samrat,19,true

type Student = {
    name:string,
    age : number,
    isEnrolled:boolean,
    courses:string[],
    scores:number[]
    address:string,
    info:[string,number,boolean],
}

let student1:Student = {
    name:'Samrat',
    age:19,
    isEnrolled:true,
    courses:['JavaScript','TypeScript','ReactJs','NextJs'],
    scores:[88,89,93,97],
    address:'Cumilla',
    info : ['samrat',19,true]
}

let student2:Student ={
    name:'Asif',
    age:18,
    isEnrolled:false,
    courses:[],
    scores:[],
    address:"Dhaka",
    info:['asif',18,false]
}

function displayStudentInfo (student:Student) : void {
    console.log(`Student Name :${student.name}`)
    console.log(`Student Age :${student.age}`)
    console.log(`Student Status: ${student.isEnrolled}`)
    console.log(`Student Coureses : ${student.courses.join(',')}`)
    console.log(`Student Address : ${student.address}`)
    console.log(`Student Info :${student.info.join(' | ')}`)
}

displayStudentInfo(student1)