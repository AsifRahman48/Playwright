import {expect, test} from "@playwright/test";

test.describe("Parameterized Tests", () => {

    const testData = [
        {
            email: "share_food@yopmail.com",
            password: "Pass@1234",
            expected: "passed"
        },
        {
            email: "share_food@yopmail.com",
            password: "password",
            expected: "failed"
        }
    ]
    testData.forEach((data, i) => {
        test(`Login attempt ${i + 1} with ${data.email}`, async ({ page, baseURL }) => {
            await page.goto(baseURL!);
2
            await page.getByRole("textbox", { name: "Enter your email address" }).fill(data.email);
            await page.getByRole("textbox", { name: "Password" }).fill(data.password);
            await page.getByRole("button", { name: "Sign in " }).click();

            if (data.expected === "passed") {
                await page.waitForTimeout(5000);
            } else {
                await expect(page.getByText("Incorrect username or")).toBeVisible();
            }
        });
    });

})