import {expect, Page} from "@playwright/test";

export default class LoginPage{
    readonly page: Page;
    constructor(page:Page) {
        this.page = page;
    }

    emailField = () => this.page.getByRole('textbox', { name: 'Enter your email address' });
    passwordField = () => this.page.getByRole('textbox', { name: 'Password' });

    async visit(url: string){
        await this.page.goto(url)
        await expect(this.page.getByRole('heading',{name: "Welcome"})).toBeVisible();
    }
}