const authService = require("../js/authService")

describe("Auth Service Tests", () => {

    test("Signup should create new admin", () => {

        const result = authService.signup("admin1", "123456")

        expect(result).toBe(true)

    })

    test("Signup should fail if username exists", () => {

        authService.signup("admin2", "123456")

        const result = authService.signup("admin2", "123456")

        expect(result).toBe(false)

    })

    test("Login should succeed with correct credentials", () => {

        authService.signup("admin3", "pass123")

        const result = authService.login("admin3", "pass123")

        expect(result).toBe(true)

    })

})