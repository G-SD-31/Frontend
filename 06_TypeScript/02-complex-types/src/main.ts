// oxlint-disable no-unused-vars typescript/consistent-return
import './style.css';

// # Tuples
const graphCoordinates: [number, number, number?] = [23, -3];

// # Object Types
// # Union Types
// # Type Aliases
type StringOrNumber = number | string;

type Person = {
  id: StringOrNumber;
  readonly name: string;
  age: number;
  city?: string;
};

const person: Person = {
  id: 1234,
  name: 'Steve',
  age: 72,
  //   city: 'Berlin',
};

const person2: Person = {
  id: 4,
  name: 'Reed',
  age: 43,
};

const people: Person[] = [];

people.push(person);
people.push(person2);
// people.push({ name: 'Susan' });
// people.push(1);
// people.push('hi');
// people.push({ ok: true });

// person.name = 'Captain America';
person.age = 73;

// type narrowing - if checked thruthy/falsy
if (person.city) {
  console.log(person.city.toUpperCase());
}

// Short-circuit evaluation with logical AND - checked truthy/falsy
person.city && console.log(person.city.toUpperCase());

// Optional chaning - checked auf `null` oder `undefined`
console.log(person.city?.toUpperCase());

const count: number = 0;
const emptyText: string = '';
const nothin: string | null = null;
console.log(count || 'Default'); // "Default" - truthy/falsy
console.log(count ?? 'Default'); // 0 - nullish

// # Arrays aus Objects
// # Interfaces

// # Type Intersections mit Interfaces
interface User {
  name: string;
}

interface User {
  age: number;
}

const users: User[] = [
  { name: 'Ada', age: 36 },
  { name: 'Grace', age: 30 },
];

console.log(users);

users.forEach((user) => {
  console.log(`${user.name} is ${user.age} years old`);
});

type UserSettings = {
  theme: 'light' | 'dark';
  language: 'de' | 'en' | 'es';
};

type UserProfile = {
  name: string;
  settings: UserSettings;
};

// # Type Intersections mit Type Aliases
type DBEntry = {
  _id: string;
  createdAt: string;
};

type Role = 'admin' | 'user' | 'staff';

type DBUser = DBEntry & {
  name: string;
  email: string;
  passsword: string;
  role: Role;
};

type DBPosts = DBEntry & {};

const user: DBUser = {
  _id: '1235safdg',
  name: 'Steve Rogers',
  email: 'captain@america.com',
  passsword: '1235test',
  createdAt: '2026-12-11',
  role: 'user',
};

interface DBEntryInterface {
  _id: string;
  createdAt: string;
}

interface DBUserInterface extends DBEntryInterface {
  name: string;
  email: string;
  passsword: string;
}

const user2: DBUserInterface = {
  _id: '1235safdg',
  name: 'Steve Rogers',
  email: 'captain@america.com',
  passsword: '1235test',
  createdAt: '2026-12-11',
};

// # Literal types mit `const`
const constString = 'I cannot be changed';
// constString = 'A different string';

const constBool = false;

// # Literal Unions
type Direction = 'left' | 'right' | 'up' | 'down';

// Example 1: Using in a variable
const move: Direction = 'left';

// Example 2: Function accepting a Direction
function movePlayer(direction: Direction) {
  console.log(`Player moves ${direction}`);
}

movePlayer('left'); // ✅
movePlayer('down'); // ✅
// movePlayer('forward'); // ❌ Error: Argument of type '"forward"' is not assignable to type 'Direction'

// Example 3: Switch statement with exhaustive checking
function handleDirection(dir: Direction) {
  switch (dir) {
    case 'left': {
      console.log('Moving left');
      break;
    }
    case 'right': {
      console.log('Moving right');
      break;
    }
    case 'up': {
      console.log('Moving up');
      break;
    }
    case 'down': {
      console.log('Moving down');
      break;
    }
    default: {
      // TypeScript will warn if we forget a case
      const _exhaustiveCheck: never = dir;
      return _exhaustiveCheck;
      // console.log('Unkown direction');
    }
  }
}

handleDirection('left');
// handleDirection('forward'); // ❌ Error: Argument of type '"forward"' is not assignable to type 'Direction'

// # Function Types
type Calculation = (num1: number, num2: number) => number;

const add: Calculation = (a: number, b: number) => a + b;
const subtract: Calculation = (a, b) => a - b;
const multiply: Calculation = (a: number, b: number) => a * b;
const divide: Calculation = (a: number, b: number): number => {
  return a / b;
};
