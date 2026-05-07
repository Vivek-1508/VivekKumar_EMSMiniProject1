const uiService = {
  renderEmployees(data) {
    let rows = ""

    /* NO EMPLOYEE FOUND */

    if (data.length === 0) {
      rows = `
<tr>
<td colspan="10" class="text-center py-5 text-muted">
<i class="bi bi-people fs-1 d-block mb-2"></i>
<h3>No employees found</h3>
</td>
</tr>
`
      $("#employeeTable").html(rows)
      $("#empCount").text(`0 of ${employeeService.getAll().length} employees`)
      return
    }
    data.forEach(e => {
      let initials = e.firstName.charAt(0) + e.lastName.charAt(0)
      let deptClass = "badge bg-primary"
      if (e.department === "HR") deptClass = "badge bg-info"
      if (e.department === "Marketing") deptClass = "badge bg-warning"
      if (e.department === "Finance") deptClass = "badge bg-success"
      if (e.department === "Operations") deptClass = "badge bg-secondary"
      let statusBadge =
        e.status === "Active"
          ? '<span class="badge bg-success">Active</span>'
          : '<span class="badge bg-danger">Inactive</span>'
      rows += `
<tr>
<td>#${e.id}</td>
<td>
<div class="avatar-circle">${initials}</div>
</td>
<td>${e.firstName} ${e.lastName}</td>
<td>${e.email}</td>
<td><span class="${deptClass}">${e.department}</span></td>
<td>${e.designation}</td>
<td>₹${e.salary.toLocaleString('en-IN')}</td>
<td>${e.joinDate}</td>
<td>${statusBadge}</td>
<td>
<button class="action-btn view-btn" data-id="${e.id}">
<i class="bi bi-eye"></i>
</button>
<button class="action-btn edit-btn" data-id="${e.id}">
<i class="bi bi-pencil"></i>
</button>
<button class="action-btn delete-btn" data-id="${e.id}">
<i class="bi bi-trash"></i>
</button>
</td>
</tr>
`
    })
    $("#employeeTable").html(rows)
    let total = employeeService.getAll().length
    $("#empCount").text(`${data.length} of ${total} employees`)
  },

  /* =========================
  DASHBOARD KPI CARDS
  ========================= */

  renderDashboardCards() {
    let summary = dashboardService.getSummary()
    let html = `
<div class="col-md-3">
<div class="card shadow text-center p-3">
<h3>${summary.total}</h3>
<p class="text-muted">Total Employees</p>
</div>
</div>
<div class="col-md-3">
<div class="card shadow text-center p-3">
<h3>${summary.active}</h3>
<p class="text-muted">Active</p>
</div>
</div>

<div class="col-md-3">
<div class="card shadow text-center p-3">
<h3>${summary.inactive}</h3>
<p class="text-muted">Inactive</p>
</div>
</div>

<div class="col-md-3">
<div class="card shadow text-center p-3">
<h3>${summary.departments}</h3>
<p class="text-muted">Departments</p>
</div>
</div>

`
    $("#dashboardCards").html(html)

  },


  /* =========================
  DEPARTMENT BREAKDOWN
  ========================= */

  renderDepartmentBreakdown() {
    let data = dashboardService.getDepartmentBreakdown()
    let html = ""
    for (let dept in data) {
      let count = data[dept]
      let percent = Math.round((count / employees.length) * 100)
      html += `
<tr>
<td>${dept}</td>
<td>${count}</td>
<td>
<div class="progress">
<div class="progress-bar bg-primary" style="width:${percent}%"></div>
</div>
</td>
<td>${percent}%</td>
</tr>
`
    }
    $("#departmentTable").html(html)
  },

  // ================= DEPARTMENT TABLE =================
  renderDepartmentTable() {
    let data = employeeService.getAll()
    let dept = {}
    data.forEach(e => {
      if (!dept[e.department]) {
        dept[e.department] = 0
      }
      dept[e.department]++
    })
    let total = data.length
    let rows = ""
    for (let d in dept) {
      let percent = Math.round((dept[d] / total) * 100)
      /* assign colors */
      let badge = ""
      let bar = ""
      if (d === "Engineering") {
        badge = "badge-engineering"
        bar = "bar-engineering"
      }

      if (d === "Marketing") {
        badge = "badge-marketing"
        bar = "bar-marketing"
      }

      if (d === "HR") {
        badge = "badge-hr"
        bar = "bar-hr"
      }

      if (d === "Finance") {
        badge = "badge-finance"
        bar = "bar-finance"
      }

      if (d === "Operations") {
        badge = "badge-operations"
        bar = "bar-operations"
      }
      rows += `
<tr>
<td>
<span class="dept-badge ${badge}">${d}</span>
</td>
<td>${dept[d]}</td>
<td>
<div class="progress progress-thin">
<div class="progress-bar ${bar}" style="width:${percent}%"></div>
</div>
</td>
<td>${percent}%</td>
</tr>
`
    }
    $("#departmentTable").html(rows)
  },

  /* =========================
  RECENT EMPLOYEES
  ========================= */

  renderRecentEmployees() {
    let data = employeeService.getAll()
    let recent = data.slice(-5).reverse()
    let html = ""
    recent.forEach(e => {
      let deptClass = "badge-engineering"
      if (e.department === "HR") deptClass = "badge-hr"
      if (e.department === "Marketing") deptClass = "badge-marketing"
      if (e.department === "Finance") deptClass = "badge-finance"
      if (e.department === "Operations") deptClass = "badge-operations"

      let statusBadge =
        e.status === "Active"
          ? '<span class="badge bg-success">Active</span>'
          : '<span class="badge bg-danger">Inactive</span>'

      html += `
<li class="list-group-item recent-employee">
<div class="recent-left">
<div class="avatar">
${e.firstName.charAt(0)}${e.lastName.charAt(0)}
</div>

<div class="recent-info">
<div class="emp-name">${e.firstName} ${e.lastName}</div>
<div class="emp-role">${e.designation}</div>
</div>

</div>

<div class="recent-right">

<span class="dept-badge ${deptClass}">
${e.department}
</span>
${statusBadge}

</div>
</li>
`
    })
    $("#recentEmployeesList").html(html)
  },

  /* =========================
  BOOTSTRAP TOAST
  ========================= */

  showToast(msg, type = "success") {
    let bgClass = type === "error" ? "text-bg-danger" : "text-bg-success"
    let html = `
<div class="toast align-items-center ${bgClass} border-0 position-fixed bottom-0 end-0 m-3" role="alert">
  <div class="d-flex">
    <div class="toast-body">
      ${msg}
    </div>
    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
  </div>
</div>
`
    let toastElement = $(html)
    $("body").append(toastElement)
    let toast = new bootstrap.Toast(toastElement[0])
    toast.show()
    setTimeout(() => {
      toastElement.remove()
    }, 3000)
  }
}