import { test, expect } from '@playwright/test';

test.describe("Login Page Tests", () => {
    test("Session3", async ({page, baseURL}) => {
        await page.goto(baseURL!);
        await page.getByRole('button').getByAltText('flag').click();
       // await page.locator("#overlay_menu").screenshot({path: 'screenshot.png'});
        await page.locator("#overlay_menu").getByRole("listitem").nth(3).screenshot({path: 'Swedish.png'});
        await expect(page.locator("#overlay_menu").getByRole("listitem")).toHaveCount(4);
    });

    /*test("Verify user is able to login", async ({page, baseURL}) => {
        await page.goto(baseURL!);

        await expect(page.getByRole('textbox', { name: 'Enter your email address' })).toBeVisible();
        await page.getByRole('textbox', { name: 'Enter your email address' }).click();
        await page.getByRole('textbox', { name: 'Enter your email address' }).fill('share_food@yopmail.com');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Pss@1234');
        //await page.getByRole('button', { name: 'Sign in ' }).click();
        await page.locator("button[class='btn ferdia-btn-primary mt-2']").click();
    });*/
});


