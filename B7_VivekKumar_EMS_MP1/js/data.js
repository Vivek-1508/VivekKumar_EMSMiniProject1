// ================= ADMIN DATA =================
let admin = {
    username: "admin",
    password: "admin123"
}

// ================= EMPLOYEE DATA =================
let employees = [

    {
        id: 1,
        firstName: "Rahul",
        lastName: "Sharma",
        email: "rahul@mail.com",
        phone: "9876543210",
        department: "Engineering",
        designation: "Software Engineer",
        salary: 750000,
        joinDate: "2022-01-10",
        status: "Active"
    },

    {
        id: 2,
        firstName: "Priya",
        lastName: "Menon",
        email: "priya@mail.com",
        phone: "9876543211",
        department: "HR",
        designation: "HR Executive",
        salary: 500000,
        joinDate: "2021-03-11",
        status: "Active"
    },

    {
        id: 3,
        firstName: "Amit",
        lastName: "Patel",
        email: "amit@mail.com",
        phone: "9876543212",
        department: "Finance",
        designation: "Accountant",
        salary: 600000,
        joinDate: "2020-07-12",
        status: "Inactive"
    },

    {
        id: 4,
        firstName: "Sneha",
        lastName: "Reddy",
        email: "sneha@mail.com",
        phone: "9876543213",
        department: "Marketing",
        designation: "Manager",
        salary: 650000,
        joinDate: "2022-02-15",
        status: "Active"
    },

    {
        id: 5,
        firstName: "Karan",
        lastName: "Singh",
        email: "karan@mail.com",
        phone: "9876543214",
        department: "Operations",
        designation: "Supervisor",
        salary: 700000,
        joinDate: "2019-08-22",
        status: "Active"
    },

    {
        id: 6,
        firstName: "Meera",
        lastName: "Joshi",
        email: "meera@mail.com",
        phone: "9876543215",
        department: "Engineering",
        designation: "Frontend Dev",
        salary: 720000,
        joinDate: "2023-04-10",
        status: "Active"
    },

    {
        id: 7,
        firstName: "Rohit",
        lastName: "Verma",
        email: "rohit@mail.com",
        phone: "9876543216",
        department: "Engineering",
        designation: "Backend Dev",
        salary: 800000,
        joinDate: "2021-05-19",
        status: "Inactive"
    },

    {
        id: 8,
        firstName: "Anjali",
        lastName: "Kapoor",
        email: "anjali@mail.com",
        phone: "9876543217",
        department: "HR",
        designation: "Recruiter",
        salary: 450000,
        joinDate: "2020-11-11",
        status: "Active"
    },

    {
        id: 9,
        firstName: "Arjun",
        lastName: "Nair",
        email: "arjun@mail.com",
        phone: "9876543218",
        department: "Marketing",
        designation: "SEO Specialist",
        salary: 520000,
        joinDate: "2022-06-17",
        status: "Active"
    },

    {
        id: 10,
        firstName: "Vikas",
        lastName: "Gupta",
        email: "vikas@mail.com",
        phone: "9876543219",
        department: "Finance",
        designation: "Analyst",
        salary: 620000,
        joinDate: "2021-09-14",
        status: "Active"
    },

    {
        id: 11,
        firstName: "Pooja",
        lastName: "Das",
        email: "pooja@mail.com",
        phone: "9876543220",
        department: "Operations",
        designation: "Coordinator",
        salary: 480000,
        joinDate: "2020-02-05",
        status: "Inactive"
    },

    {
        id: 12,
        firstName: "Ravi",
        lastName: "Kumar",
        email: "ravi@mail.com",
        phone: "9876543221",
        department: "Engineering",
        designation: "DevOps",
        salary: 900000,
        joinDate: "2019-12-20",
        status: "Active"
    },

    {
        id: 13,
        firstName: "Neha",
        lastName: "Saxena",
        email: "neha@mail.com",
        phone: "9876543222",
        department: "Marketing",
        designation: "Content Lead",
        salary: 530000,
        joinDate: "2023-01-10",
        status: "Active"
    },

    {
        id: 14,
        firstName: "Aditya",
        lastName: "Malhotra",
        email: "aditya@mail.com",
        phone: "9876543223",
        department: "Finance",
        designation: "Auditor",
        salary: 610000,
        joinDate: "2021-07-07",
        status: "Inactive"
    },

    {
        id: 15,
        firstName: "Simran",
        lastName: "Kaur",
        email: "simran@mail.com",
        phone: "9876543224",
        department: "HR",
        designation: "HR Manager",
        salary: 700000,
        joinDate: "2018-03-03",
        status: "Active"
    }

]

if (typeof module !== "undefined") {
    module.exports = { admin, employees }
}

if (typeof window !== "undefined") {
    window.admin = admin
    window.employees = employees
}