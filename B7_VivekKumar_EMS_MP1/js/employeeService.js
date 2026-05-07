let storageServiceData = typeof require !== "undefined"
  ? require("../js/storageService")
  : window.storageService

const employeeService = {

getAll(){
return storageServiceData.getAll()
},

getById(id){
return storageServiceData.getById(id)
},

add(emp){

let employees = storageServiceData.getAll()

emp.id = storageServiceData.nextId()

employees.push(emp)

storageServiceData.saveAll(employees)

},

remove(id){

let employees = storageServiceData.getAll()

employees = employees.filter(e => e.id !== id)

storageServiceData.saveAll(employees)

},

update(emp){

let employees = storageServiceData.getAll()

let index = employees.findIndex(e => e.id === emp.id)

if(index !== -1){
employees[index] = emp
}

storageServiceData.saveAll(employees)

},

search(q){

q = q.toLowerCase()

let employees = storageServiceData.getAll()

return employees.filter(e =>

(e.firstName + " " + e.lastName).toLowerCase().includes(q) ||
e.email.toLowerCase().includes(q) ||
e.department.toLowerCase().includes(q)

)

}

}

// Export for Jest
if (typeof module !== "undefined") {
module.exports = employeeService
}

// Expose to browser
if (typeof window !== "undefined") {
window.employeeService = employeeService
}