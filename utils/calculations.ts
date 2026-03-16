type EmployeePaycheck = {
  salary: number;
  gross: number;
  benefitsCost: number;
  net: number;
};

export function roundToDecimals(num: number, decimals: number = 2): number {
  return Number(num.toFixed(decimals));
}

export function calculatePay(dependents: number): EmployeePaycheck {
  const grossPerPaycheck = 2000;
  const numPaychecks = 26;
  const employeeBenefitPerYear = 1000;
  const dependentCostPerYear = 500;

  const salary = grossPerPaycheck * numPaychecks;
  const totalBenefits = employeeBenefitPerYear + dependents * dependentCostPerYear;
  const benefitsCost = totalBenefits / numPaychecks;
  const net = grossPerPaycheck - benefitsCost;

  return {
    salary,
    gross: grossPerPaycheck,
    benefitsCost: parseFloat(benefitsCost.toFixed(5)),
    net: parseFloat(net.toFixed(4)),
  };

}