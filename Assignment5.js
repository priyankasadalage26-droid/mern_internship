const students = [
      {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
     },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
     {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
        },
        {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
]
for(let e of students){
    console.log(e)
}
console.log(" Display all student records.")
const studtentdetails=students.map(({name,email,course})=>({name,email,course}))
console.log(studtentdetails)

console.log(" Display only the name, email and course of each student using the map() method")
students.filter((e)=>e.course=='MERN Stack').forEach((e)=>console.log(e))

console.log("Display all students enrolled in the MERN Stack course using the filter() method.")
students.filter((e)=>e.marks>75).forEach((e)=>console.log(e))

console.log("Find the student whose ID is 3 using the find() method.")
const stu=students.find((e)=>e.id===3)
console.log(stu)

console.log("Sort students by their marks in descending order using the sort() method")
students.sort((a,b)=>b.marks-a.marks).forEach((e)=>console.log(e))

console.log("Display the names of all students in uppercase using the map() method.")
students.map(e=>e.name.toUpperCase()).forEach((e)=>console.log(e))
