import { Page, Locator , expect } from '@playwright/test';

export class LoginPage {

    page: Page;
    usernameField : Locator;
    passwordField : Locator;
    loginBtn : Locator;
    name : Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.usernameField = page.getByRole('textbox', { name: 'Username' });
        this.passwordField = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.name = page.locator('p.oxd-userdropdown-name');
    }

   
  
    async goto(){
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async login(){
        await this.usernameField.fill('Admin');
        await this.passwordField.fill('admin123');
        await this.loginBtn.click();
    }

 async getFirstName(): Promise<string> {
        const name = await this.name.textContent();
        const firstName = name?.trim().split(' ')[0] ?? '';
        return firstName;
    }



}

//   await page.getByRole('textbox', { name: 'Username' }).fill("Admin");
//   await page.getByPlaceholder('Password').fill("admin123");
//   await page.getByRole('button', { name: 'Login' }).click();
//      Name = await page.locator('p.oxd-userdropdown-name').textContent();
//   const firstName = Name?.trim().split(' ')[0] ?? '';
// // debugging
//     console.log('First name  is:', firstName);

//     await page.getByRole('link', { name: 'Admin' }).click();

//     const numberOfRecords =await page.locator("div[class='orangehrm-horizontal-padding orangehrm-vertical-padding'] span[class='oxd-text oxd-text--span']").textContent();
//     console.log(numberOfRecords);
//     const count = Number(numberOfRecords?.split(')')[0].replace('(', ''));   
//     console.log(count);

//     await page.getByRole('button', { name: 'Add' }).click();
//     await page.locator("//body/div[@id='app']/div[@class='oxd-layout orangehrm-upgrade-layout']/div[@class='oxd-layout-container']/div[@class='oxd-layout-context']/div[@class='orangehrm-background-container']/div[@class='orangehrm-card-container']/form[@class='oxd-form']/div[@class='oxd-form-row']/div[@class='oxd-grid-2 orangehrm-full-width-grid']/div[1]/div[1]/div[2]/div[1]/div[1]").click();
//     await page.keyboard.press('ArrowDown'); 
//     await page.keyboard.press('Enter');

//     //await page.locator('div.oxd-autocomplete-text-input.oxd-autocomplete-text-input--active').fill(firstName);
//     page.getByPlaceholder('Type for hints...').fill(firstName + ' ');
    
// await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow');  
// await page.keyboard.press('ArrowDown');
//     await page.keyboard.press("Enter");

//     await page.locator('.oxd-select-text-input', { hasText: 'Enabled' });

//     await page.locator("//div[@class='oxd-form-row']//div[@class='oxd-grid-2 orangehrm-full-width-grid']//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']").fill('testUser');
//     await page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters user-password-cell']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']").fill("P@ssw0rd");
//     await page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']").fill("P@ssw0rd");

//     await page.getByRole('button', { name: 'Save' }).click();

//     const numberOfRecordsAfterAdd =await page.locator("div[class='orangehrm-horizontal-padding orangehrm-vertical-padding'] span[class='oxd-text oxd-text--span']").textContent();
//     console.log(numberOfRecordsAfterAdd);
//     const Newcount = Number(numberOfRecords?.split(')')[0].replace('(', ''));   
//     console.log(Newcount);

//     await expect(Newcount).toEqual(count + 1);
// });