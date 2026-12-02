
const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/db");

describe("POST /users Integration Test", () => {

    const email = "testuser@example.com";

    beforeAll(async () => {
        await pool.query(
            "DELETE FROM users WHERE email = $1",
            [email]
        );
    });

    afterAll(async () => {
        await pool.query(
            "DELETE FROM users WHERE email = $1",
            [email]
        );
        await pool.end();
    });

    test("should create and save a user", async () => {

        const response = await request(app)
            .post("/users")
            .send({
                name: "Test User",
                email: email,
                password: "123456"
            });

        expect(response.status).toBe(201);
        expect(response.body.user.name).toBe("Test User");
        expect(response.body.user.email).toBe(email);

        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        expect(result.rows.length).toBe(1);
        expect(result.rows[0].name).toBe("Test User");

    });

});
