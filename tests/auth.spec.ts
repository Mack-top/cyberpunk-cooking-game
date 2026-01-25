
import { test, expect } from '@playwright/test';

test.describe('User Authentication', () => {
    test.describe.configure({ mode: 'serial' }); // Run tests sequentially
    const username = `testuser_${Date.now()}`;
    const password = 'Password123!';
    const email = `${username}@example.com`;

    test('should allow a new visitor to register', async ({ page }) => {
        // 1. Navigate to Register Page
        await page.goto('/register');
        await expect(page).toHaveURL(/.*register/);

        // 2. Fill out registration form
        await page.getByTestId('register-username').fill(username);
        await page.getByTestId('register-email').fill(email);
        await page.getByTestId('register-password').fill(password);

        // 3. Submit
        await page.getByTestId('register-submit').click();

        // 4. Verify success - Expect redirect to /home
        await expect(page).toHaveURL(/.*\/home/);
    });

    test('should allow an existing user to login', async ({ page }) => {
        // 1. Navigate to Login Page
        await page.goto('/login');

        // 2. Fill login form
        await page.getByTestId('login-username').fill(username);
        await page.getByTestId('login-password').fill(password);

        // 3. Submit
        await page.getByTestId('login-submit').click();

        // 4. Verify successful login (Redirect to /home)
        await expect(page).toHaveURL(/.*\/home/);
    });
});
