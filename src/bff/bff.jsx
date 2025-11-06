import { getUser } from './get-user';
import { addUser } from './add-user';
import { createSession } from './create-session';

export const server = {
  async authorize(authLogin, authPassword) {
    //авторизация пользователя
    const user = await getUser(authLogin);

    if (!user) {
      return { error: 'Такой пользователь не найден', res: null };
    }

    if (authPassword !== user.password) {
      return { error: 'Неверный пароль', res: null };
    }

    //отдаем пользователю доступ к сессии
    return {
      error: null,
      res: createSession(user.role_id),
    };
  },

  //регистрация пользователя
  async register(regLogin, regPassword) {
    const user = await getUser(regLogin);

    //проверка существования такого же логина пользователя
    if (user) {
      return { error: 'Такой логин уже занят', res: null };
    }

    //отправка данных нового пользователя на сервер
    await addUser(regLogin, regPassword);

    //отдаем пользователю доступ к сессии
    return {
      error: null,
      res: createSession(user.role_id),
    };
  },
};
