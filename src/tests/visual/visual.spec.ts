import {expect, test} from "@playwright/test";

test.describe('Visual Test', () => {
    test('Visual', async ({ page, baseURL }) => {
        await page.goto(baseURL!);
        await page.pause();
        await expect(page.getByRole('heading', {name: 'Welcome!'})).toBeVisible();
        await expect(page).toHaveScreenshot({fullPage:true});
    });
});
