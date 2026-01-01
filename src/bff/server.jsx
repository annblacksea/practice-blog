import { getUser } from './get-user';
import { addUser } from './add-user';
import { sessions } from './sessions';

export const server = {
  async logout(session) {
    sessions.remove(session);
  },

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
      res: {
        id: user.id,
        login: user.login,
        roleId: user.role_id,
        session: sessions.create(user),
      },
    };
  },

  //регистрация пользователя
  async register(regLogin, regPassword) {
    const existedUser = await getUser(regLogin);

    //проверка существования такого же логина пользователя
    if (existedUser) {
      return { error: 'Такой логин уже занят', res: null };
    }

    //отправка данных нового пользователя на сервер
    const user = await addUser(regLogin, regPassword);

    //отдаем пользователю доступ к сессии
    return {
      error: null,
      res: {
        id: user.id,
        login: user.login,
        roleId: user.role_id,
        session: sessions.create(user),
      },
    };
  },
};
