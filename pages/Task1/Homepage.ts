import { Page, Locator , expect } from '@playwright/test';

export class Homepage {
    page: Page;
    name : Locator;
    adminLink: Locator;

    constructor(page:Page){
        this.page = page;
        this.name = page.locator('p.oxd-userdropdown-name');
        this.adminLink = page.getByRole('link', { name: 'Admin' });
    }
    
async getFirstName(): Promise<string> {
        const name = await this.name.textContent();
        const firstName = name?.trim().split(' ')[0] ?? '';
        return firstName;
    }

    async navigateToAdmin(){
        await this.adminLink.click();
    }

}