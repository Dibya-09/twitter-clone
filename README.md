# Twitter Clone (MERN)

A full-stack social media app where users can sign up, log in, post, like and delete their own posts.

**Live demo:** https://twitter-clone-xxtj.onrender.com
(Free hosting: the first load after inactivity can take about a minute.)

## Features
- Signup and login with hashed passwords (bcrypt) and JWT authentication
- Protected API routes using middleware
- Create posts (280 characters), view the feed, like and unlike
- Only the author can delete a post

## Tech stack
- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose
- **Hosting:** Render

## Run it locally
1. Clone the repository.
2. In `backend`, create a `.env` file with `PORT`, `MONGO_URI` and `JWT_SECRET`, then run `npm install` and `npm run dev`.
3. In `frontend`, run `npm install` and `npm run dev`.
4. Open http://localhost:5173
