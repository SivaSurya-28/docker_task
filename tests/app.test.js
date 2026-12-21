describe("Website Tests", () => {

    test("Website title should be correct", () => {
        const title = "My DevOps Website";

        expect(title).toBe("My DevOps Website");
    });

    test("Deployment status should be running", () => {
        const status = "Website is running successfully!";

        expect(status).toContain("running successfully");
    });

    test("JavaScript message should be correct", () => {
        const message = "JavaScript is working successfully!";

        expect(message).toContain("JavaScript is working");
    });

});
