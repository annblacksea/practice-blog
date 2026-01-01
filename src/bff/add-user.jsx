import { generateDate } from './generate-date';

//добавление нового пользователя
export const addUser = (login, password) =>
  fetch('http://localhost:3000/users', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify({
      login,
      password,
      registed_at: generateDate(),
      role_id: 2,
    }),
  }).then((createdUser) => createdUser.json());
