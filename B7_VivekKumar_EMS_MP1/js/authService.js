let adminData

// Support Node (Jest) and Browser
if (typeof require !== "undefined") {
  adminData = require("./data").admin
} else {
  adminData = window.admin
}

const authService = {
  signup(username, password) {
    let users = JSON.parse(localStorage.getItem("admins")) || []
    let exists = users.find(u => u.username.toLowerCase() === username.toLowerCase())
      || username.toLowerCase() === adminData.username.toLowerCase()
    if (exists) {
      return false
    }
    users.push({ username, password })
    localStorage.setItem("admins", JSON.stringify(users))
    return true
  },
  login(username, password) {
    if (username === adminData.username && password === adminData.password) {
      localStorage.setItem("loggedInUser", username)
      return true
    }
    let users = JSON.parse(localStorage.getItem("admins")) || []
    let user = users.find(u => u.username === username && u.password === password)
    if (user) {
      localStorage.setItem("loggedInUser", username)
      return true
    }
    return false
  },
  logout() {
    localStorage.removeItem("loggedInUser")
  },
  isAuthenticated() {
    return localStorage.getItem("loggedInUser") !== null
  }
}
if (typeof module !== "undefined") {
  module.exports = authService
}