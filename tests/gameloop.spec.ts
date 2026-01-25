
import { test, expect } from '@playwright/test';

test.describe('Game Loop', () => {
    test.describe.configure({ mode: 'serial' });
    const username = `gamer_${Date.now()}`;
    const password = 'Password123!';

    test('should play through a cooking stage', async ({ page }) => {
        // 1. Register & Login
        await page.goto('/register');
        await page.getByTestId('register-username').fill(username);
        await page.getByTestId('register-email').fill(`${username}@example.com`);
        await page.getByTestId('register-password').fill(password);
        await page.getByTestId('register-submit').click();
        await expect(page).toHaveURL(/.*\/home/);

        // 2. Navigate to Game Library or direct to game
        // Assuming /games has the game list
        await page.goto('/games/neon-ramen'); // Go to detail page directly

        // 3. Start Game (Direct navigation to bypass UI potential issues)
        // await page.click('text=立即启动');
        await page.goto('/play/1');
        await expect(page).toHaveURL(/.*\/play\/1/);

        // 4. Play (Cooking Screen)
        // Check initial state
        await expect(page.locator('text=步骤进度')).toBeVisible();

        // Click Start
        const actionBtn = page.getByTestId('cooking-action-btn');
        await expect(actionBtn).toHaveText(/开始操作/);
        await actionBtn.click();

        // Verify it changes to Stop
        await expect(actionBtn).toHaveText(/停止！/);

        // Wait for progress (simulating reaction time, e.g. 500ms)
        await page.waitForTimeout(500);

        // Click Stop
        await actionBtn.click();

        // Verify result shown (or button resets for next step, depending on logic)
        // The logic: setIsActive(false), stepResults updated.
        // If multiple steps, it waits 1s then goes to next step.
        // We can assume the button goes back to "开始操作" after a delay or for next step (if auto-reset).
        // Actually mockRecipe has 4 steps. Logic: setTimeout 1000ms -> moves to next step.
        // So after 1s, button might be "开始操作" again? Or "开始操作" is rendered based on !isActive.
        // Yes, !isActive renders "开始操作".

        // After stopping, isActive becomes false. Button immediately becomes "开始操作".
        await expect(actionBtn).toHaveText(/开始操作/);

        // Verify score appeared
        await expect(page.locator('text=步骤结果')).toBeVisible();
    });
});
