import { getUsers } from './get-users';

//возвращение одного пользователя из списка
export const getUser = async (loginToFind) => {
  const users = await getUsers();
  return users.find(({ login }) => login === loginToFind);
};
