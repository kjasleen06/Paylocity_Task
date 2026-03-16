import { getRandomName } from './helpers';

export const testUser = {
  username: 'TestUser918',
  password: 'O>}I-@KFO61z',
  token: 'Basic VGVzdFVzZXI5MTg6Tz59SS1AS0ZPNjF6',
  accept: 'application/json'
};

export function createRandomEmployee() {
  const { firstName, lastName } = getRandomName();
  const dependents = Math.floor(Math.random() * 10) + 1;
  return { firstName, lastName, dependents };
}