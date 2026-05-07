let employeeServiceData
if (typeof require !== "undefined") {
  employeeServiceData = require("./employeeService")
} else {
  employeeServiceData = window.employeeService
}
const dashboardService = {
  summary() {
    let all = employeeServiceData.getAll()
    return {
      total: all.length,
      active: all.filter(e => e.status === "Active").length,
      inactive: all.filter(e => e.status === "Inactive").length,
      departments: new Set(all.map(e => e.department)).size
    }
  }
}
if (typeof module !== "undefined") {
  module.exports = dashboardService
}