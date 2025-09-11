import {expect, test} from "@playwright/test";

test.describe("Dashboard Test",() => {
    test.only('Dashboard', async ({ page, baseURL }) => {
    await page.goto(baseURL);
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill(process.env.USER_EMAIL);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.USER_PASSWORD);
    await page.getByRole('button', { name: 'Sign in ' }).click();
    });
});
