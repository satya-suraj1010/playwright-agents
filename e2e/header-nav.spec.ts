// spec: specs/dotesthere-test.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation Features', () => {
  test('12.2. Header Navigation Links', async ({ page }) => {
    // 1. Navigate to https://dotesthere.com/
    await page.goto('https://dotesthere.com/');

    // Verify header navigation bar is visible with all navigation links
    const banner = page.getByRole('banner');
    
    // Get the navigation element from banner
    const nav = banner.locator('nav').first();
    
    // Verify header navigation links
    const webElementsLink = nav.locator('a[href="/"]').first();
    await expect(webElementsLink).toBeVisible();
    
    const apiTestingLink = nav.locator('a[href="/api-testing"]').first();
    await expect(apiTestingLink).toBeVisible();
    
    const manualTestingLink = nav.locator('a[href="/manual-testing-lab"]').first();
    await expect(manualTestingLink).toBeVisible();
    
    const uiActionButton = nav.locator('button').filter({ hasText: 'UI Action Recorder' }).first();
    await expect(uiActionButton).toBeVisible();

    // 2. Click on the site logo 'DoTestHere.com'
    await banner.getByRole('link', { name: 'DoTestHere.com' }).click();

    // Verify we're on home page by checking main heading is visible
    await expect(page.getByRole('heading', { name: 'Automation Testing Practice Hub' })).toBeVisible();

    // 3. Click 'automation mentors' link
    await page.getByRole('banner').getByRole('link', { name: 'automation mentors' }).click();

    // Verify navigation to author page
    await expect(page).toHaveURL(/\/author/);
  });
});
