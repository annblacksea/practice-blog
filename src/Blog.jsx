import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components';
import styled from 'styled-components';
import { Authorization } from './pages/authorization';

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

export const Blog = () => {
  return (
    <AppColumn>
      <Header />
      <Content>
        <Routes>
          <Route path="/" element={<p>Главная страница</p>} />
          <Route path="/login" element={<Authorization />} />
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
