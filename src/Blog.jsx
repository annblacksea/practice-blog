import { Routes, Route } from 'react-router-dom';
import { Header } from './components';
import styled from 'styled-components';

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-width: 1000px;
  min-height: 100%;
  margin: 0 auto;
  background-color: #ffffff;
`;

const Content = styled.div`
  padding: 120px 0;
`;
const Footer = () => <div>Подвал</div>;
const H2 = styled.h2`
  text-align: center;
  color: brown;
`;

export const Blog = () => {
  return (
    <AppColumn>
      <Header />
      <Content>
        <H2>Контент страницы</H2>
        <Routes>
          <Route path="/" element={<p>Главная страница</p>} />
          <Route path="/login" element={<p>Авторизация</p>} />
          <Route path="/register" element={<p>Регистрация</p>} />
          <Route path="/users" element={<p>Пользователи</p>} />
          <Route path="/post/:postId" element={<p>Пользователи</p>} />
          <Route path="/post" element={<p>Новая статья</p>} />
          <Route path="/post" element={<p>Новая статья</p>} />
          <Route path="*" element={<p>Ошибка</p>} />
        </Routes>
      </Content>
      <Footer />
    </AppColumn>
  );
};

export default Blog;
