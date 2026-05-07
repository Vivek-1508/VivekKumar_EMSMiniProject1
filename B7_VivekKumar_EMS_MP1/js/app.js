$(document).ready(function () {
  let editEmployeeId = null
  let deleteEmployeeId = null
  let originalEmployees = []
  let nameSortState = 0
  let salarySortState = 0
  let dateSortState = 0

  /* NAVIGATION */

  function hideAllPages() {

    $("#signupPage").hide()
    $("#loginPage").hide()

  }

  /* LOGIN LINK */

  $("#showLogin").click(function (e) {

    e.preventDefault()

    hideAllPages()

    $("#loginPage").show()

  })

  /* CREATE ACCOUNT LINK */

  $("#showSignup").click(function (e) {

    e.preventDefault()

    hideAllPages()

    $("#signupPage").show()

  })


  /* SIGNUP */

  $("#signupForm").submit(function (e) {

    e.preventDefault()

    let data = {
      username: $("#signupUsername").val(),
      password: $("#signupPassword").val(),
      confirmPassword: $("#signupConfirm").val()
    }

    let errors = validationService.validateSignup(data)

    $(".error").text("")

    if (errors.username) {
      $("#signupUsernameError").text(errors.username)
    }

    if (errors.password) {
      $("#signupPasswordError").text(errors.password)
    }

    if (errors.confirmPassword) {
      $("#signupConfirmError").text(errors.confirmPassword)
    }

    if (Object.keys(errors).length > 0) {
      return
    }

    let success = authService.signup(data.username, data.password)

    if (!success) {

      $("#signupUsernameError").text("Username already exists")

      uiService.showToast("Account with this username already exists, kindly login", "error")

      return
    }

    $("#signupPage").hide()
    $("#loginPage").show()

    uiService.showToast("Account created successfully")

  })


  /* LOGIN */

  $("#loginForm").submit(function (e) {

    e.preventDefault()

    let data = {
      username: $("#loginUsername").val(),
      password: $("#loginPassword").val()
    }

    // clear old errors
    $(".error").text("")

    // run validation
    let errors = validationService.validateLogin(data)

    // show inline errors
    if (errors.username) {
      $("#loginUsernameError").text(errors.username)
    }

    if (errors.password) {
      $("#loginPasswordError").text(errors.password)
    }

    if (Object.keys(errors).length > 0) {
      return
    }

    // check credentials
    if (authService.login(data.username, data.password)) {

      hideAllPages()
      $("#dashboardPage").show()
      loadDashboard()

    } else {

      $("#loginPasswordError").text("Invalid credentials")

    }

  })

  /* DASHBOARD */

  function loadDashboard() {
    let summary = dashboardService.summary();

    $("#dashboardCards").html(`

<div class="col-md-3">
  <div class="kpi-card border-primary">
    <div class="kpi-icon bg-primary-light">
      <i class="bi bi-people"></i>
    </div>
    <div>
      <h3>${summary.total}</h3>
      <p>TOTAL EMPLOYEES</p>
    </div>
  </div>
</div>

<div class="col-md-3">
  <div class="kpi-card border-success">
    <div class="kpi-icon bg-success-light">
      <i class="bi bi-person-check"></i>
    </div>
    <div>
      <h3>${summary.active}</h3>
      <p>ACTIVE</p>
    </div>
  </div>
</div>

<div class="col-md-3">
  <div class="kpi-card border-danger">
    <div class="kpi-icon bg-danger-light">
      <i class="bi bi-person-x"></i>
    </div>
    <div>
      <h3>${summary.inactive}</h3>
      <p>INACTIVE</p>
    </div>
  </div>
</div>

<div class="col-md-3">
  <div class="kpi-card border-warning">
    <div class="kpi-icon bg-warning-light">
      <i class="bi bi-diagram-3"></i>
    </div>
    <div>
      <h3>${summary.departments}</h3>
      <p>DEPARTMENTS</p>
    </div>
  </div>
</div>

`)

    uiService.renderDepartmentTable();
    uiService.renderRecentEmployees();
  }




  // NAVBAR DASHBOARD
  $("#navDashboard").click(function (e) {
    e.preventDefault();

    $("#dashboardContent").show();
    $("#employeePage").hide();

    loadDashboard();
  });

  // NAVBAR EMPLOYEES
  $("#navEmployees").click(function (e) {

    e.preventDefault()

    $("#dashboardContent").hide()
    $("#employeePage").show()

    // RESET FILTERS
    $("#searchInput").val("")
    $("#departmentFilter").val("All")

    $(".status-btn").removeClass("active")
    $("#filterAll").addClass("active")

    applyFilters()

  })

  /* LOAD EMPLOYEES */

  function loadEmployees() {

    let data = employeeService.getAll()

    uiService.renderEmployees(data)

  }

  // APPLY FILTERS

  function applyFilters() {

    let data = employeeService.getAll()

    let query = $("#searchInput").val().toLowerCase()
    let dept = $("#departmentFilter").val()
    let status = $(".status-btn.active").length
      ? $(".status-btn.active").text().trim()
      : "All"

    /* SEARCH */

    if (query) {
      data = data.filter(e =>
        (e.firstName + " " + e.lastName).toLowerCase().includes(query) ||
        e.email.toLowerCase().includes(query)
      )
    }

    /* DEPARTMENT */

    if (dept && dept !== "All") {
      data = data.filter(e => e.department === dept)
    }

    /* STATUS */

    if (status !== "All") {
      data = data.filter(e => e.status === status)
    }

    uiService.renderEmployees(data)

    let total = employeeService.getAll().length
    $("#empCount").text(`${data.length} of ${total} employees`)

  }

  /* SEARCH */

  $("#searchInput").on("input", function () {
    applyFilters()
  })


  /* ADD EMPLOYEE */

  $(".addEmployeeBtn").click(function () {

    // reset form
    $("#addEmployeeForm")[0].reset()

    // clear validation messages
    $(".error").text("")

    // remove bootstrap error styling if added
    $("#addEmployeeForm input, #addEmployeeForm select").removeClass("is-invalid")

    let modal = new bootstrap.Modal(document.getElementById("addEmployeeModal"))

    modal.show()

  })

  $("#addEmployeeForm input, #addEmployeeForm select").on("input change", function () {

    $(this).next(".error").text("")

  })

  function refreshUI() {

    loadEmployees()

    // Dashboard update ONLY
    if ($("#dashboardPage").is(":visible")) {
      loadDashboard()
    }

  }

  /* SAVE EMPLOYEE */

  $("#saveEmployeeBtn").click(function () {

    let emp = {

      firstName: $("#firstName").val(),
      lastName: $("#lastName").val(),
      email: $("#email").val(),
      phone: Number($("#phone").val()),
      department: $("#department").val(),
      designation: $("#designation").val(),
      salary: Number($("#salary").val()),
      joinDate: $("#joinDate").val(),
      status: $("#status").val()

    }



    /* VALIDATION */

    let errors = validationService.validateEmployee(emp)

    $(".error").text("")

    if (errors.firstName) {
      $("#firstNameError").text(errors.firstName)
    }

    if (errors.lastName) {
      $("#lastNameError").text(errors.lastName)
    }

    if (errors.email) {
      $("#emailError").text(errors.email)
    }

    if (errors.phone) {
      $("#phoneError").text(errors.phone)
    }

    if (errors.department) {
      $("#departmentError").text(errors.department)
    }

    if (errors.designation) {
      $("#designationError").text(errors.designation)
    }

    if (errors.salary) {
      $("#salaryError").text(errors.salary)
    }

    if (errors.joinDate) {
      $("#joinDateError").text(errors.joinDate)
    }

    if (errors.status) {
      $("#statusError").text(errors.status)
    }

    if (Object.keys(errors).length > 0) {
      return
    }

    /* SAVE */

    employeeService.add(emp)

    refreshUI()

    const modalEl = document.getElementById("addEmployeeModal")
    let modalInstance = bootstrap.Modal.getInstance(modalEl)

    if (!modalInstance) {
      modalInstance = new bootstrap.Modal(modalEl)
    }

    modalInstance.hide()
    uiService.showToast("Employee Added Successfully")

  })

  /* VIEW EMPLOYEE */

  $(document).on("click", ".view-btn", function () {

    let id = $(this).data("id")

    let emp = employeeService.getById(id)

    /* Avatar initials */
    let initials = emp.firstName.charAt(0) + emp.lastName.charAt(0)

    /* Fill modal data */

    $("#viewAvatar").text(initials)
    $("#viewName").text(emp.firstName + " " + emp.lastName)
    $("#viewDepartment").text(emp.department)
    $("#viewEmail").text(emp.email)
    $("#viewPhone").text(emp.phone)
    $("#viewDesignation").text(emp.designation)
    $("#viewSalary").text("₹" + emp.salary.toLocaleString())
    $("#viewJoinDate").text(emp.joinDate)
    $("#viewStatus").text(emp.status)
      .removeClass("bg-success bg-danger")
      .addClass(emp.status === "Active" ? "bg-success" : "bg-danger")

    /* Open modal */

    let modal = new bootstrap.Modal(document.getElementById("viewEmployeeModal"))

    modal.show()

  })

  /* EDIT EMPLOYEE */

  $(document).on("click", ".edit-btn", function () {

    $("#editEmployeeForm")[0].reset()
    $(".error").text("")

    let id = $(this).data("id")

    let emp = employeeService.getById(id)

    editEmployeeId = id

    $("#editFirstName").val(emp.firstName)
    $("#editLastName").val(emp.lastName)
    $("#editEmail").val(emp.email)
    $("#editPhone").val(emp.phone)
    $("#editDepartment").val(emp.department)
    $("#editDesignation").val(emp.designation)
    $("#editSalary").val(emp.salary)
    $("#editJoinDate").val(emp.joinDate)
    $("#editStatus").val(emp.status)

    let modal = new bootstrap.Modal(document.getElementById("editEmployeeModal"))

    modal.show()

  })

  $("#editEmployeeForm input, #editEmployeeForm select").on("input change", function () {

    $(this).next(".error").text("")

  })

  /* UPDATE EMPLOYEE */

  $("#updateEmployeeBtn").click(function () {

    let data = {

      firstName: $("#editFirstName").val(),
      lastName: $("#editLastName").val(),
      email: $("#editEmail").val(),
      phone: Number($("#editPhone").val()),
      department: $("#editDepartment").val(),
      designation: $("#editDesignation").val(),
      salary: Number($("#editSalary").val()),
      joinDate: $("#editJoinDate").val(),
      status: $("#editStatus").val()

    }

    // clear errors
    $(".error").text("")

    // run validation
    let errors = validationService.validateEmployee(data)

    // show errors
    if (errors.firstName) {
      $("#editFirstNameError").text(errors.firstName)
    }

    if (errors.lastName) {
      $("#editLastNameError").text(errors.lastName)
    }

    if (errors.email) {
      $("#editEmailError").text(errors.email)
    }

    if (errors.phone) {
      $("#editPhoneError").text(errors.phone)
    }

    if (errors.department) {
      $("#editDepartmentError").text(errors.department)
    }

    if (errors.designation) {
      $("#editDesignationError").text(errors.designation)
    }

    if (errors.salary) {
      $("#editSalaryError").text(errors.salary)
    }

    if (errors.joinDate) {
      $("#editJoinDateError").text(errors.joinDate)
    }

    if (errors.status) {
      $("#editStatusError").text(errors.status)
    }

    if (Object.keys(errors).length > 0) {
      return
    }

    /* CREATE UPDATED EMPLOYEE OBJECT */

    let emp = {
      id: editEmployeeId,
      ...data
    }

    /* UPDATE */

    employeeService.update(emp)

    applyFilters()

    bootstrap.Modal.getInstance(
      document.getElementById("editEmployeeModal")
    ).hide()

    uiService.showToast("Employee Updated Successfully")

  })

  // Delete Employee
  $(document).on("click", ".delete-btn", function () {

    let id = $(this).data("id")

    let emp = employeeService.getById(id)

    deleteEmployeeId = id

    $("#deleteEmployeeName").text(emp.firstName + " " + emp.lastName)

    let modal = new bootstrap.Modal(document.getElementById("deleteEmployeeModal"))

    modal.show()

  })

  /* CONFIRM DELETE */

  $("#confirmDeleteBtn").click(function () {

    employeeService.remove(deleteEmployeeId)

    loadEmployees()

    bootstrap.Modal.getInstance(
      document.getElementById("deleteEmployeeModal")
    ).hide()

    uiService.showToast("Employee Deleted Successfully")

  })

  // Filter All
  $("#filterAll").click(function () {
    $(".status-btn").removeClass("active")
    $(this).addClass("active")
    applyFilters()
  })

  // Filter Active
  $("#filterActive").click(function () {
    $(".status-btn").removeClass("active")
    $(this).addClass("active")
    applyFilters()
  })

  // Filter Inactive
  $("#filterInactive").click(function () {
    $(".status-btn").removeClass("active")
    $(this).addClass("active")
    applyFilters()
  })

  $(".status-btn").click(function () {

    $(".status-btn").removeClass("active")

    $(this).addClass("active")

    applyFilters()

  })

  // Name Sorting
  $("#sortName").click(function () {

    let data = employeeService.getAll()

    nameSortState = (nameSortState + 1) % 3

    if (nameSortState === 1) {

      data.sort((a, b) =>
        (a.firstName + " " + a.lastName)
          .localeCompare(b.firstName + " " + b.lastName)
      )

    }

    else if (nameSortState === 2) {

      data.sort((a, b) =>
        (b.firstName + " " + b.lastName)
          .localeCompare(a.firstName + " " + a.lastName)
      )

    }

    else {

      data.sort((a, b) => a.id - b.id)

    }

    uiService.renderEmployees(data)

  })

  // Salary Sorting
  $("#sortSalary").click(function () {

    let data = employeeService.getAll()

    salarySortState = (salarySortState + 1) % 3

    if (salarySortState === 1) {

      data.sort((a, b) => a.salary - b.salary)

    }

    else if (salarySortState === 2) {

      data.sort((a, b) => b.salary - a.salary)

    }

    else {

      data.sort((a, b) => a.id - b.id)

    }

    uiService.renderEmployees(data)

  })

  // Join Date Sorting
  $("#sortJoinDate").click(function () {

    let data = employeeService.getAll()

    dateSortState = (dateSortState + 1) % 3

    if (dateSortState === 1) {

      data.sort((a, b) => new Date(a.joinDate) - new Date(b.joinDate))

    }

    else if (dateSortState === 2) {

      data.sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))

    }

    else {

      data.sort((a, b) => a.id - b.id)

    }

    uiService.renderEmployees(data)

  })


  // Department Filter
  $("#departmentFilter").on("change", function () {
    applyFilters()
  })

  /* LOGOUT */

  $("#logoutBtn").click(function () {
    authService.logout();
    hideAllPages();
    $("#loginPage").show();
    location.reload();
  });

});