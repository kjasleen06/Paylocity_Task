const firstNames = ['John', 'Jane', 'Mark', 'Lucy', 'Alice', 'Bob', 'Emma', 'Mike'];
const lastNames = ['Doe', 'Smith', 'Johnson', 'Brown', 'Taylor', 'Anderson', 'Clark', 'Lewis'];

export function getRandomName(): { firstName: string; lastName: string } {
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  const randomNumber = Math.floor(Math.random() * 10000);
  return { firstName: `${first}${randomNumber}`, lastName: `${last}${randomNumber}` };
}