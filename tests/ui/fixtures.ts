import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { BenefitsDashboardPage } from '../../pages/BenefitsDashboardPage';
import { testUser } from '../../utils/testData';

type MyFixtures = {
  dashboard: BenefitsDashboardPage;
};

export const test = base.extend<MyFixtures>({
  dashboard: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(testUser.username, testUser.password);
    await page.waitForLoadState('networkidle');

    const dashboard = new BenefitsDashboardPage(page);
    await use(dashboard);
  },
});

export { expect };