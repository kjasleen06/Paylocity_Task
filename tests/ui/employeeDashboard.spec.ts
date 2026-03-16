import { test, expect } from './fixtures';
import { createRandomEmployee } from '../../utils/testData';

test.describe('Employee CRUD Flow', () => {

  test.beforeEach(async ({ dashboard }) => {
    // Start with a clean table
    await dashboard.deleteAllEmployees();
  });

  test('Add Employee', async ({ dashboard }) => {
    const employee = createRandomEmployee();
    await dashboard.addEmployee(employee.firstName, employee.lastName, employee.dependents);
    await dashboard.validateEmployee(employee.firstName, employee.lastName, employee.dependents);
  });

  test('Edit Employee', async ({ dashboard }) => {
    const employee = createRandomEmployee();
    const updatedEmployee = createRandomEmployee();

    await dashboard.addEmployee(employee.firstName, employee.lastName, employee.dependents);

    await dashboard.editEmployeeByName(
      employee.firstName,
      employee.lastName,
      updatedEmployee.firstName,
      updatedEmployee.lastName,
      updatedEmployee.dependents
    );

    await dashboard.validateEmployee(
      updatedEmployee.firstName,
      updatedEmployee.lastName,
      updatedEmployee.dependents
    );
  });

  test('Delete Employee', async ({ dashboard }) => {
    const employee = createRandomEmployee();
    await dashboard.addEmployee(employee.firstName, employee.lastName, employee.dependents);

    const rowCountBefore = await dashboard.getRowCount();
    await dashboard.deleteLastEmployee();

    await expect(dashboard.employeeRows).toHaveCount(rowCountBefore - 1);
  });

});