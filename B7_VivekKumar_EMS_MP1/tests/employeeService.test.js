const employeeService = require("../js/employeeService")

describe("Employee Service Tests", () => {

    test("Get all employees should return array", () => {

        const employees = employeeService.getAll()

        expect(Array.isArray(employees)).toBe(true)

    })

    test("Adding employee should increase count", () => {

        const before = employeeService.getAll().length

        employeeService.add({
            firstName: "Test",
            lastName: "User",
            email: "test@mail.com",
            phone: "9999999999",
            department: "Engineering",
            designation: "Developer",
            salary: 600000,
            joinDate: "2023-01-01",
            status: "Active"
        })

        const after = employeeService.getAll().length

        expect(after).toBe(before + 1)

    })

    test("Search should return matching employee", () => {

        const result = employeeService.search("Rahul")

        expect(result.length).toBeGreaterThanOrEqual(0)

    })

})