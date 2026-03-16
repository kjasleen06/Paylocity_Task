# Benefits Dashboard Automation – Playwright & TypeScript

## Overview
This repository contains **automated API and UI tests** for the **Benefits Dashboard application**.  
The automation validates core **employee management workflows** including creation, update, deletion, and payroll calculations.  

The project uses **Playwright** with **TypeScript** and follows a **Page Object Model (POM)** design pattern with reusable utilities for calculations and test data generation.

---

## Project Structure

```text
BENEFITSDASHBOARDPROJECT
│
├─ package.json
├─ playwright.config.ts
│
├─ pages
│  ├─ BenefitsDashboardPage.ts    # Employee dashboard POM
│  └─ LoginPage.ts                # Login POM
│
├─ tests
│  ├─ api
│  │  └─ employeeApi.spec.ts      # API CRUD tests
│  │
│  └─ ui
│     ├─ employeeDashboard.spec.ts # Employee Dashboard UI CRUD tests
│     └─ fixture.ts                # Playwright fixtures (login, dashboard setup)
│
├─ utils
│  ├─ calculations.ts             # Payroll calculation utilities
│  ├─ helper.ts                   # Random data generation
│  └─ testData.ts                 # Test users and sample data
```

---

## Test Coverage

### API Tests (`tests/api/employeeApi.spec.ts`)
Validates:

- Get employees
- Create employee
- Update employee
- Delete employee
- Payroll calculations (salary, gross, benefits, net)

### UI Tests (`tests/ui/employeeDashboard.spec.ts`)
Validates:

- Login and dashboard access
- Employee creation
- Employee update/edit
- Employee deletion
- Payroll calculation display

---

## Utilities

### `calculations.ts`
Reusable logic for payroll:

- **Salary** = $2000 per paycheck × 26 paychecks
- **Gross pay** = $2000 per paycheck
- **Benefits cost** = $1000/year for employee + $500/year per dependent
- **Net pay** = Gross − Benefits cost

### `helper.ts`
Generates random employee names to avoid duplicate test data.

### `testData.ts`
Contains:

- Test user credentials
- API authentication token
- Random employee data generator

---

## Setup Instructions

1. Install dependencies:

```bash
npm install

2. Install Playwright browsers:
npx playwright install

Running Tests

Run all tests
npx playwright test

Run API tests only
npx playwright test tests/api

Run UI test
npx playwright test tests/ui/employeeDashboard.spec.ts

Run API test
npx playwright test tests/api/employeeApi.spec.ts


View Test Report

Playwright generates an HTML report automatically.
npx playwright show-report

Report location:
playwright-report/index.html