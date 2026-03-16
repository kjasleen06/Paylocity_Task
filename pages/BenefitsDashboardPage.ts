import { Page, Locator, expect } from '@playwright/test';
import { calculatePay, roundToDecimals } from '../utils/calculations';

export class BenefitsDashboardPage {
  readonly page: Page;

  readonly addEmployeeBtn: Locator;
  readonly addEmployeeModal: Locator;
  readonly firstNametxtbox: Locator;
  readonly lastNameTxtbox: Locator;
  readonly dependentsTxtbox: Locator;
  readonly addBtn: Locator;
  readonly updateBtn: Locator;
  readonly deleteBtn: Locator;

  readonly employeeRows: Locator;

  private columns = {
    id: 0,
    lastName: 1,
    firstName: 2,
    dependents: 3,
    salary: 4,
    grossPay: 5,
    benefitsCost: 6,
    netPay: 7,
    actions: 8
  };

  constructor(page: Page) {
    this.page = page;

    this.addEmployeeBtn = page.locator('#add');
    this.addEmployeeModal = page.locator('.modal-content', { hasText: 'Add Employee' });
    this.firstNametxtbox = page.locator('#firstName');
    this.lastNameTxtbox = page.locator('#lastName');
    this.dependentsTxtbox = page.locator('#dependants');
    this.addBtn = page.locator('#addEmployee');
    this.updateBtn = page.locator('#updateEmployee');
    this.deleteBtn = page.locator('#deleteEmployee');

    this.employeeRows = page.locator('table tbody tr:has(td:nth-child(2))');
  }

  async getRowCount() {
    return this.employeeRows.count();
  }

  async addEmployee(firstName: string, lastName: string, dependents: number) {
    const rowCountBefore = await this.getRowCount();

    await this.addEmployeeBtn.click();
    await this.firstNametxtbox.fill(firstName);
    await this.lastNameTxtbox.fill(lastName);
    await this.dependentsTxtbox.fill(dependents.toString());

    await this.addBtn.click();

    await expect(this.addEmployeeModal).toBeHidden({ timeout: 10000 });
    await expect(this.employeeRows).toHaveCount(rowCountBefore + 1);
  }

  async editEmployeeByName(firstName: string, lastName: string, newFirstName: string, newLastName: string, dependents: number) {
    const row = this.employeeRows.filter({ hasText: firstName }).filter({ hasText: lastName }).first();
    await row.locator('td').nth(this.columns.actions).locator('i').first().click();

    await this.firstNametxtbox.fill(newFirstName);
    await this.lastNameTxtbox.fill(newLastName);
    await this.dependentsTxtbox.fill(dependents.toString());
    await this.updateBtn.click();

    await expect(this.addEmployeeModal).toBeHidden({ timeout: 10000 });
  }

  async deleteLastEmployee() {
    const lastRow = this.employeeRows.last();
    await lastRow.locator('td').nth(this.columns.actions).locator('i').nth(1).click();
    await this.deleteBtn.waitFor({ state: 'visible' });
    await this.deleteBtn.click();
    await this.deleteBtn.waitFor({ state: 'hidden' });
  }

  async deleteAllEmployees() {
    let count = await this.getRowCount();
    while (count > 0) {
      await this.deleteLastEmployee();
      await expect(this.employeeRows).toHaveCount(count - 1);
      count = await this.getRowCount();
    }
  }

  async validateEmployee(firstName: string, lastName: string, dependents: number) {
    const row = this.employeeRows.filter({ hasText: firstName }).filter({ hasText: lastName }).first();
    await expect(row).toBeVisible();

    const actualFirstName = (await row.locator('td').nth(this.columns.firstName).textContent())?.trim();
    const actualLastName = (await row.locator('td').nth(this.columns.lastName).textContent())?.trim();
    expect(actualFirstName).toBe(firstName);
    expect(actualLastName).toBe(lastName);

    const actualDependents = (await row.locator('td').nth(this.columns.dependents).textContent())?.trim();
    expect(actualDependents).toBe(dependents.toString());

    const salary = (await row.locator('td').nth(this.columns.salary).textContent())?.trim();
    const benefitsCost = (await row.locator('td').nth(this.columns.benefitsCost).textContent())?.trim();
    const netPay = (await row.locator('td').nth(this.columns.netPay).textContent())?.trim();
    const gross = (await row.locator('td').nth(this.columns.grossPay).textContent())?.trim();

    const pay = calculatePay(dependents);
    expect(salary).toBe(pay.salary.toFixed(2));
    expect(benefitsCost).toBe(roundToDecimals(pay.benefitsCost).toFixed(2));
    expect(netPay).toBe(roundToDecimals(pay.net).toFixed(2));
    expect(gross).toBe(pay.gross.toFixed(2));
  }
}