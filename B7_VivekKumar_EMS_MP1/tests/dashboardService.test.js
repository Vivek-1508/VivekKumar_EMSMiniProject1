const dashboardService = require("../js/dashboardService")
const employeeService = require("../js/employeeService")

describe("Dashboard Service Tests", () => {

    test("Total employees count should match employeeService", () => {

        const summary = dashboardService.summary()

        const total = employeeService.getAll().length

        expect(summary.total).toBe(total)

    })

    test("Active employees should match filtered data", () => {

        const summary = dashboardService.summary()

        const active = employeeService.getAll().filter(e => e.status === "Active").length

        expect(summary.active).toBe(active)

    })

    test("Department count should match unique departments", () => {

        const summary = dashboardService.summary()

        const departments = new Set(employeeService.getAll().map(e => e.department)).size

        expect(summary.departments).toBe(departments)

    })

})