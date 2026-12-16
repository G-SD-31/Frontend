type Attendee = {
  id?: number;
  name: string;
  email?: string;
};

type ApiResponse<T = string> = {
  status: number;
  data: T;
};

const ada: Attendee = {
  id: 1,
  name: 'Ada',
  email: 'ada@example.com',
};

// const details: Pick<Attendee, 'name' | 'email'> = {
//   name: 'Ada',
//   email: 'ada@example.com',
// };

const details: Required<Attendee> = {
  name: 'Ada',
};

function success<T>(data: T): ApiResponse<T> {
  return { status: 200, data };
}

const confirmation: ApiResponse = success('Saved');
const registration: ApiResponse<Attendee> = success<Attendee>(ada);

console.log(confirmation.data.toUpperCase());
console.log(registration.data.name);
