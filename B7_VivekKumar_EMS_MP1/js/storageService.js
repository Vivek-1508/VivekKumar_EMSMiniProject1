let defaultEmployees
// Support both Node (Jest) and Browser
if (typeof require !== "undefined") {
  try {
    defaultEmployees = require("./data").employees
  } catch (e) { }
}
if (typeof window !== "undefined") {
  defaultEmployees = window.employees
}
const storageService = {
  getAll() {
    let stored = typeof localStorage !== "undefined"
      ? localStorage.getItem("employees")
      : null
    if (stored) {
      return JSON.parse(stored)
    }
    // initialize storage
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("employees", JSON.stringify(defaultEmployees))
    }
    return defaultEmployees
  },
  getById(id) {
    let employees = this.getAll()
    return employees.find(e => e.id === id)
  },
  add(emp) {
    let employees = this.getAll()
    employees.push(emp)
    this.saveAll(employees)
  },
  remove(id) {
    let employees = this.getAll()
    employees = employees.filter(e => e.id !== id)
    this.saveAll(employees)
  },
  nextId() {
    let employees = this.getAll()
    return employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1
  },
  saveAll(data) {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("employees", JSON.stringify(data))
    }

  }
}
if (typeof module !== "undefined") {
  module.exports = storageService
}
if (typeof window !== "undefined") {
  window.storageService = storageService
}