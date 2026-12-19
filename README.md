# Kanakku

Kanakku (Tamil for "account") is a web app that helps families keep a fair,
clear record of their household helpers, like a maid, cook, driver or
milkman.

## The problem

In many homes, a helper's salary, leave days and advance money are kept in
memory or on a calendar. Every month the same arguments start: "I came on
that day!" "No, you didn't." Kanakku gives the family one clear place to keep
this record.

## What works now

- Register and log in (passwords are hashed, login uses a token)
- Add a helper with name, role, monthly salary, paid leaves and phone
- See all your helpers
- Edit a helper
- Delete a helper
- Every user sees only their own helpers
- Clear error messages for wrong input, wrong password and expired login
- Record salary payments for each helper (amount, date, cash/UPI/bank, note)
- See the list of payments and the total paid, so there is a clear record

## What I plan to build next (not done yet)

- Daily attendance (present, absent, half day)
- Advance money records
- A monthly salary statement that works out the salary after leaves and
  advances
- Helper confirmation. Right now only the owner writes the records. A later
  version would let the helper confirm each payment, so the record is proof
  both sides agree on.
- Daily attendance (present, absent, half day)
- A monthly salary statement that works out the salary after leaves and
  advances, minus what was already paid, so it is clear what is left
- Payments grouped by month

## Technologies used

- MongoDB with Mongoose (database)
- Express.js and Node.js (backend)
- React with Vite (frontend)
- JWT and bcryptjs (login and password safety)
- Axios and React Router

## How it is organized

```
Kanakku/
├── client/                  React app
│   └── src/
│       ├── pages/           Login, Register, Helpers
│       ├── api.js           Talks to the backend
│       ├── App.jsx
│       └── index.css
├── server/                  Express API
│   └── src/
│       ├── config/          Database connection
│       ├── controllers/     The code for each action
│       ├── middleware/      Login check, error handler
│       ├── models/          User and Helper
│       ├── routes/          Web addresses
│       ├── app.js
│       └── server.js
├── docs/screenshots/        Pictures used in this README and NOTES.md
├── NOTES.md                 My notes on how I used Code0
└── README.md
```

How a request travels: the React page sends a request with Axios, Express
receives it in a route, the login check (middleware) makes sure the user is
logged in, the controller does the work with MongoDB, and the answer goes
back to the page. Errors go to one error handler, which sends a clear
message.

## API addresses

| Method | Address | What it does | Login needed |
|---|---|---|---|
| POST | /api/auth/register | Create an account | No |
| POST | /api/auth/login | Log in | No |
| GET | /api/helpers | List my helpers | Yes |
| POST | /api/helpers | Add a helper | Yes |
| PUT | /api/helpers/:id | Edit a helper | Yes |
| DELETE | /api/helpers/:id | Delete a helper | Yes |
| GET | /api/health | Check the server is running | No |
| GET | /api/payments?helperId=... | List payments of a helper | Yes |
| POST | /api/payments | Add a payment | Yes |
| DELETE | /api/payments/:id | Delete a payment | Yes |
## How to set it up

You need Node.js (LTS version), Git, and a MongoDB database (a free MongoDB
Atlas account or MongoDB installed on your computer).

1. Download the project:
   ```
   git clone https://github.com/Surekhabujji/kanakku.git
   cd kanakku
   ```

2. Set up the backend:
   ```
   cd server
   npm install
   ```
   Make a copy of `.env.example` and name it `.env`. Fill in your values:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=any_long_random_text
   NODE_ENV=development
   ```

3. Set up the frontend (open a second terminal):
   ```
   cd client
   npm install
   ```

## How to run it

Run these in two terminals:

```
cd server
npm run dev
```
```
cd client
npm run dev
```

Open the address the frontend prints, usually http://localhost:5173.
The backend runs on http://localhost:5000.

## Screenshots

**Login page**

![Login page](docs/screenshots/login-page.png)

**Helpers page**

![Helpers page](docs/screenshots/helpers-page.png)

**A saved user in MongoDB (the password is stored as a hash)**

![User in database](docs/screenshots/register-user-in-database.png)

**Payments for a helper**

![Payments](docs/screenshots/payments-page.png)

## How I used AI while building this

I used **Code0** (the VS Code extension) to understand my code, plan features
and review my work. I also used an AI chat assistant to help write and
explain code. I read the code, ran it, tested it, and fixed problems myself.
The full log, with screenshots, is in [NOTES.md](NOTES.md).

### Tasks where I used Code0

1. **Understanding my project.** I asked Code0 to explain how a request moves
   from server.js to app.js to the error handler. I compared its answer with
   my files and found three mistakes (it said the config folder was empty,
   it missed that the server starts only after the database connects, and it
   did not explain how a 404 reaches the error handler).
2. **Planning login and register.** I asked for a plan with the files to
   create. I compared it with my own plan and did not approve it, because
   I had already written the User model, and it used the field name
   "username" while my model uses "name". I kept my own structure with a

   ## How I tested it

I tested the main steps by hand:
- Register a new user, then register with the same email (shows an error)
- Log in with the right and the wrong password
- Add, edit and delete a helper
- Add and delete salary payments, and check that the total changes
- Check in MongoDB Atlas that the password is saved as a hash

I have not written automated tests yet.

## Known limitations

- Attendance, advances and the salary statement are not built yet.
- No automated tests yet, only manual testing.
- The login token is kept in the browser's localStorage. A more secure way
  would be a cookie.
- There is no limit on how many requests one person can send.
- There is no password reset or email check.
- Helpers do not log in. Only the family member who owns the account can.
- The backend address is written in client/src/api.js, so it must be changed
  before putting the app online.
- "Total paid" adds up all payments ever made. It is not split by month yet.
- Payments are written by the owner only. The helper cannot confirm them yet.