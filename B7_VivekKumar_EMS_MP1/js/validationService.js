const validationService = {
    validateSignup(data) {
        let errors = {}
        if (!data.username || data.username.trim() === "")
            errors.username = "Username is required"
        if (!data.password || data.password.length < 6)
            errors.password = "Password must be at least 6 characters"
        if (data.password !== data.confirmPassword)
            errors.confirmPassword = "Passwords do not match"
        return errors
    },
    validateLogin(data) {
        let errors = {}
        if (!data.username || data.username.trim() === "")
            errors.username = "Username required"
        if (!data.password || data.password.trim() === "")
            errors.password = "Password required"
        return errors
    },
    validateEmployee(data) {
        let errors = {}
        if (!data.firstName || data.firstName.trim() === "")
            errors.firstName = "First name required"
        if (!data.lastName || data.lastName.trim() === "")
            errors.lastName = "Last name required"
        if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email))
            errors.email = "Valid email required"
        if (!data.phone || !/^\d{10}$/.test(data.phone))
            errors.phone = "Phone must be 10 digits"
        if (!data.department)
            errors.department = "Department required"
        if (!data.designation)
            errors.designation = "Designation required"
        if (!data.salary || data.salary <= 0)
            errors.salary = "Salary must be positive"
        if (!data.joinDate)
            errors.joinDate = "Join date required"
        if (!data.status)
            errors.status = "Status required"
        return errors
    }
}
if (typeof module !== "undefined") {
    module.exports = validationService
}