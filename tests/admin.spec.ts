
import { test, expect, request } from '@playwright/test';

test.describe('Admin Panel', () => {
    test.describe.configure({ mode: 'serial' });
    const adminUsername = `admin_${Date.now()}`;
    const adminPassword = 'AdminPassword123!';
    const adminEmail = `${adminUsername}@example.com`;

    // Helper to create admin user via API
    test.beforeAll(async ({ request }) => {
        // 1. Create Admin User via API
        const response = await request.post('http://localhost:13001/api/register', {
            data: {
                username: adminUsername,
                password: adminPassword,
                email: adminEmail,
                role: 'admin' // Explicitly set role to admin
            }
        });

        // Check if creation was successful or if user already exists (which is fine for repeat runs not cleanup)
        const status = response.status();
        if (status !== 201 && status !== 409) {
            console.error('Failed to create admin user:', await response.text());
            throw new Error('Failed to setup admin user');
        }
    });

    test('should allow an admin to login and access dashboard', async ({ page }) => {
        // 2. Login as Admin via UI
        await page.goto('/login');
        await page.getByTestId('login-username').fill(adminUsername);
        await page.getByTestId('login-password').fill(adminPassword);
        await page.getByTestId('login-submit').click();

        // 3. Verify Redirect to /home initially (default behvior)
        await expect(page).toHaveURL(/.*\/home/);

        // 4. Navigate to Admin Overview
        // Assuming there is a link or we go directly. 
        // Admin link might be in the sidebar/header if role is detected.
        // Let's go directly to verify protection works.
        await page.goto('/admin/overview');

        // 5. Verify Admin Dashboard content
        // Look for "项目总览" which is "Project Overview" in Chinese based on nav items
        // "项目总览" is in layout.tsx active link check, or Overview component title.
        // Let's check for "项目总览" text which should be present.
        await expect(page.getByText('项目总览')).toBeVisible();

        // Also check for the "User Management" link availability in the nav
        // Trigger the mobile menu or check desktop nav if larger viewport
        // Current test viewport might be small, let's assume desktop behavior or access via url

        // Check for "用户管理" text
        await expect(page.getByText('用户管理')).toBeVisible();
    });
});
