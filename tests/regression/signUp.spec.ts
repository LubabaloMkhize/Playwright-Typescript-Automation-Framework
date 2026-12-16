
import { test } from '../../fixtures/base.fixture';
import { generateSignUpData } from '../../test-data/signUpData';
import { allure } from 'allure-playwright';
import { expect } from '@playwright/test';

test('SignUp test validuser', async ({ page, signUpPage, loginPage }) => {

    const user = generateSignUpData();

    await allure.step('Navigate to login page', async () => {
        await page.goto('/');
    });

    await allure.step('Click login Button', async () => {
        await loginPage.clickLogin();
        await allure.attachment(
            'Login Page',
            await page.screenshot(),
            'image/png'
        );
    });

    await allure.step('Click Signup Link', async () => {
        await loginPage.clickSignUpLink();
    });

    await allure.step('Verify Signup page heading', async () => {
        await signUpPage.verifyPageHeading();
    });

    await allure.step('Fill signup form', async () => {
        await signUpPage.fillSignUpForm({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            password: user.password,
            confirmpPassword: user.confirmPassword,
            group: user.group
        });
    });

    await allure.step('Click create account button and wait for popup', async () => {

        // Register the event listener before clicking
        const dialogPromise = page.waitForEvent('dialog', {
            timeout: 15000
        });

        await signUpPage.clickCreateAccountButton();

        // Wait for the actual browser dialog
        const dialog = await dialogPromise;

        const alertMessage = dialog.message();

        // Accept the browser dialog
        await dialog.accept();

        // Attach the actual message to Allure
        await allure.attachment(
            'Signup Popup Message',
            alertMessage,
            'text/plain'
        );

        await allure.attachment(
            'Popup Screenshot',
            await page.screenshot(),
            'image/png'
        );

        expect([
            'User with this email already exists',
            'Registration submitted successfully. Your account is pending admin approval.'
        ]).toContain(alertMessage);

    });

});
