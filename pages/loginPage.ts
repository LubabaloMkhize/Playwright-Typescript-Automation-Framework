// pages/loginPage.ts
import { Page, expect } from '@playwright/test';


export class LoginPage {
    
    constructor(private page: Page) {}

    // Locators
    emailInput = this.page.locator('#login-email');
    passwordInput = this.page.locator('#login-password');
    loginSubmitButton = this.page.locator('#login-submit');
    loginButton = this.page.getByRole('button', { name: 'Login' });
    homePageHeading = this.page.getByRole('heading', { name: /Welcome back/ });
    signUpLink = this.page.locator('#signup-toggle')

    // Actions
    
    async clickLogin() {
       // await waitAndClick(this.loginButton);

        await this.loginButton.click();
    }

    async enterEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password: string){
        await this.passwordInput.fill(password);
    }

    async clickLoginSubmitButton(){
       
        await this.loginSubmitButton.click();
    }

    async verifyPageHeading(){
        await expect(this.homePageHeading).toBeVisible();
    }

    async clickSignUpLink(){
        //await waitAndClick(this.signUpLink);
        await this.signUpLink.click();
    }
}


// import {Page,Locator} from '@playwright/test';
// import { BasePage } from './BasePage';

// export class LoginPage extends BasePage {

//     get emailInput(): Locator {
//         return this.page.locator('#ctl00_PageHolder_popup_loader_txt_Username');
//     }

//     get passwordInput(): Locator {
//         return this.page.locator('#ctl00_PageHolder_popup_loader_txt_Password');
//     }

//     get loginButton(): Locator {
//         return this.page.locator('#ctl00_PageHolder_popup_loader_btn_Login_CD');
//     }

//     async login(email: string, password: string){
//         await this.enterText(this.emailInput, email);
//         await this.enterText(this.passwordInput, password);
//         await this.clickElement(this.loginButton);
//     }


// }