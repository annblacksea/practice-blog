# React + Vite + SWC

# Области хранения данных:

- база данных на json-server
- BFF
- redux store

# Сущности приложения:

- пользователь: БД(список), BFF(сессия текущего), store(для отображения в браузере)
- роль пользователя: БД(список), BFF(сессия пользователя с ролью), store(использование на клиенте)
- статья: БД(список), store (для отображения в браузере)
- комментарии: БД(список), store(отображение в браузере)

# Таблицы БД:

- пользователи - users: id / login / password / registred_at / role_id
- роли - roles: id / name
- статьи - posts: id / title / image_url / content / pablished_at
- комментарии - comments: id / author_id / post_id / content

# Схема состояния на BFF:

- сессия текущего пользователя: login / password / role

# Cхема для store (на клиенте)

- user: id/ login / role_id
- posts: массив post: id / title / imageUrl / publishedAt / commentsCount
- post: id / title / imageUrl / content / publishedAt / comments: массив comment: id / author / content / publishedAt
- users: массив user: id / login / password / registredAt / role
