Области хранения данных:

- база данных на json-server
- BFF
- redux store

Сущности приложения (информационные единицы):

- пользователь: БД (список пользователей), BFF (сессия текущего пользвателя), redux store (отображение в браузере на клиенте)
- роль пользователя: БД (список ролей), BFF (сессия пользователя с ролью), redux store (использование роли пользователя на клиенте)
- статья: БД (список статей), redux store (отображение в браузере на клиенте)
- комментарии: БД (список комментариев), redux store (отображение в браузере на клиенте)

Таблицы БД:

- пользователи - users: id / login / password / registred_at / role_id
- роли - roles: id / name
- статьи - posts: id / title / image_url / content / published_at
- комментарии - comments: id / author_id / post_id / content / published_at

Схема состояния на BFF:

- сессия текущего пользователя: login / password / role

Схема для redux store (на клиенте):

- user: id / login / role_id / sessionKey
- posts: массив post: id / title / imageUrl / publishedAt / commentCount
- post: id / title / imageUrl / content / publishedAt / comments: массив comment: id / author / content / publishedAt
- users: массив user: id / login / registredAt / role

npx json-server --watch db.json --port 3005
