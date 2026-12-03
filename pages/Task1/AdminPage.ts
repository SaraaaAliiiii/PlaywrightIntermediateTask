import { Page, Locator , expect } from '@playwright/test';

export class AdminPage {
    page: Page;
    numberOfRecords: Locator;
    addBtn : Locator;

    constructor(page:Page){
            this.page = page;
            this.numberOfRecords = page.getByText(/\(\d+\) Records? Found/);
            this.addBtn = page.getByRole('button', { name: 'Add' });
        }
    async getNumberOfRecords(): Promise<number> {
        const numberOfRecords = await this.numberOfRecords.textContent();
        const count = Number(numberOfRecords?.split(')')[0].replace('(', ''));   
        return count;
    }

    async getNumberOfRecordsAfter(): Promise<number>{
        const numberOfRecordsAfter = await this.numberOfRecords.textContent();
        const countAfter = Number(numberOfRecordsAfter?.split(')')[0].replace('(', ''));   
        return countAfter;
    }

    async clickOnAddBtn(){
        await this.addBtn.click();
    }

    

}