import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../bff';
import { Button, H2, Input } from '../components';
import { setUser } from '../actions';
import { useDispatch, useStore, useSelector } from 'react-redux';
import styled from 'styled-components';
import { selectUserRole } from '../selectors';
import { ROLE } from '../constants/role';

const authFormSchema = yup.object().shape({
  login: yup
    .string()
    .required('Заполните логин.')
    .matches(
      /^\w+$/,
      'Неверно заполнен логин. Допускаются только буквы и цифры.'
    )
    .min(3, 'Неверно заполнен логин. Минимум 3 символа.')
    .max(15, 'Неверно заполнен логин. Максимум 15 символа.'),
  password: yup
    .string()
    .required('Заполните пароль')
    .matches(
      /^[\w#%]+$/,
      'Неверно заполнен пароль. Допускаются буквы, цифры и знаки # %.'
    )
    .min(6, 'Неверно заполнен пароль. Минимум 6 символов.')
    .max(30, 'Неверно заполнен пароль. Максимум 30 символов.'),
});

const StyledLink = styled(Link)`
  margin: 20px;
  font-size: 18px;
  text-align: center;
  text-decoration: underline;
`;

const ErrorMessage = styled.div`
  margin: 10px 0 0;
  padding: 10px;
  background-color: #fcadad;
`;

const AuthorizationContainer = ({ className }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { login: '', password: '' },
    resolver: yupResolver(authFormSchema),
  });

  const [serverError, setServerError] = useState(null);

  const dispatch = useDispatch();
  // const navigate = useNavigate();
  const store = useStore(); //доступ к store

  useEffect(() => {
    let currentWasLogout = store.getState().app.wasLogout; //значение поля в store
    return store.subscribe(() => {
      //метод в объекте store, подписка на изменения в state
      let previousWasLogout = currentWasLogout;
      currentWasLogout = store.getState().app.wasLogout;

      if (currentWasLogout !== previousWasLogout) {
        reset(); //вызов функции ReactForm, кот. сбрасывает значение полей
      }
    });
  }, [reset, store]);

  const onSubmit = ({ login, password }) => {
    //вместо реального fetch, обращение к bff
    //res,в данном случае = session, это замена пароля для одной сессии, будет храниться в store
    server.authorize(login, password).then(({ error, res }) => {
      if (error) {
        setServerError(`Ошибка запроса ${error}`);
        return;
      }

      dispatch(setUser(res));
      // navigate('/');
    });
  };

  const formError = errors?.login?.message || errors?.password?.message;

  const errorMessage = formError || serverError;

  const roleId = useSelector(selectUserRole);

  if (roleId !== ROLE.GUEST) {
    return <Navigate to="/" />;
  }
  return (
    <div className={className}>
      <H2>Авторизация</H2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          placeholder="Введите логин"
          {...register('login', { onChange: () => setServerError(null) })}
        />
        <Input
          type="password"
          placeholder="Пароль..."
          {...register('password', { onChange: () => setServerError(null) })}
        />
        <Button type="submit" disabled={!!formError}>
          Авторизоваться
        </Button>
        {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        <StyledLink to="/register">Регистрация</StyledLink>
      </form>
    </div>
  );
};

export const Authorization = styled(AuthorizationContainer)`
  display: flex;
  flex-direction: column;
  align-items: center;

  & > form {
    display: flex;
    flex-direction: column;
  }
`;
