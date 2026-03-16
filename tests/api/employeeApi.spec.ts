import { test, expect } from '@playwright/test';
import { createRandomEmployee } from '../../utils/testData';
import { calculatePay, roundToDecimals } from '../../utils/calculations';
import { testUser } from '../../utils/testData';

test.describe('Employees API', () => {

  const baseURL = 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod';

  const headers = {
    Authorization: testUser.token,
    Accept: testUser.accept
  };

  test('GET employees', async ({ request }) => {

    const response = await request.get(`${baseURL}/api/employees`, {
      headers
    });

    expect(response.status()).toBe(200);
    const employees = await response.json();
    expect(Array.isArray(employees)).toBe(true);
  });

  test('Create employee', async ({ request }) => {
    const employeeDetails = createRandomEmployee();
    const response = await request.post(`${baseURL}/api/employees`, {
      headers,
      data: {
        firstName: employeeDetails.firstName,
        lastName: employeeDetails.lastName,
        dependants: employeeDetails.dependents
      }
    });

    expect(response.status()).toBe(200);

    const employee = await response.json();
    expect(employee.firstName).toBe(employeeDetails.firstName);
    expect(employee.lastName).toBe(employeeDetails.lastName);
    expect(employee.dependants).toBe(employeeDetails.dependents);

    const pay = calculatePay(employeeDetails.dependents);
    expect(employee.salary).toBe(pay.salary);
    expect(roundToDecimals(employee.benefitsCost)).toBe(roundToDecimals(pay.benefitsCost));
    expect(roundToDecimals(employee.net)).toBe(roundToDecimals(pay.net));
    expect(employee.gross).toBe(pay.gross);
  });

  test('Delete employee', async ({ request }) => {
    // Create employee first
    const employeeDetails = createRandomEmployee();
    const createResponse = await request.post(`${baseURL}/api/employees`, {
      headers,
      data: {
        firstName: employeeDetails.firstName,
        lastName: employeeDetails.lastName,
        dependants: employeeDetails.dependents
      }
    });

    const employee = await createResponse.json();
    // Delete employee
    const deleteResponse = await request.delete(
      `${baseURL}/api/employees/${employee.id}`,
      { headers }
    );
    expect(deleteResponse.status()).toBe(200);
  });

  test('Update employee record', async ({ request }) => {
    const employeeDetails = createRandomEmployee();
    // Create employee first
    const createResponse = await request.post(`${baseURL}/api/employees`, {
      headers,
      data: {
        firstName: employeeDetails.firstName,
        lastName: employeeDetails.lastName,
        dependants: employeeDetails.dependents
      }
    });

    const employee = await createResponse.json();
    const employeeId = employee.id;

    // Update employee
    const updatedDetails = createRandomEmployee();
    const updateResponse = await request.put(`${baseURL}/api/employees`, {
      headers,
      data: {
        id: employeeId,
        firstName: updatedDetails.firstName,
        lastName: updatedDetails.lastName,
        dependants: updatedDetails.dependents
      }
    });

    expect(updateResponse.status()).toBe(200);
    const updatedEmployee = await updateResponse.json();

    expect(updatedEmployee.firstName).toBe(updatedDetails.firstName);
    expect(updatedEmployee.lastName).toBe(updatedDetails.lastName);
    expect(updatedEmployee.dependants).toBe(updatedDetails.dependents);

    const pay = calculatePay(updatedDetails.dependents);
    expect(updatedEmployee.salary).toBe(pay.salary);
    expect(roundToDecimals(updatedEmployee.benefitsCost)).toBe(roundToDecimals(pay.benefitsCost));
    expect(roundToDecimals(updatedEmployee.net)).toBe(roundToDecimals(pay.net));
    expect(updatedEmployee.gross).toBe(pay.gross);
  });

});