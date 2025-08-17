# MERN Social Media Backend 

A clean Express + Mongoose API for a social media app. Includes auth (JWT + cookie), auth, posts, likes, comments.


```bash
git clone <this project> && cd backend
cp .env.example .env
# edit .env with your values
npm install
npm run dev
```

API runs at `http://localhost:3000` by default.

## Key Endpoints

- `GET /api/health`
- **Auth**
  - `POST /api/auth/signup` `{ username, email, password }`
  - `POST /api/auth/signin` `{ usernameOrEmail, password }`
  - `POST /api/auth/me`
  - `POST /api/auth/logout`
- **Users**
  - `GET /api/users/:username`
  - `POST /api/users/:username/follow` (auth)
  - `DELETE /api/users/:username/follow` (auth)
  - `GET /api/users/:username/followers`
- **Posts**
  - `POST /api/posts` (auth) `{ text?, mediaUrl? }`
  - `POST /api/posts/:postId/like` (auth)
  - `DELETE /api/posts/:postId/like` (auth)
  - `POST /api/posts/:postId/comments` (auth) `{ content, parent? }`
  - `GET /api/posts/:postId/comments`

