## Activity 1: Understanding the codebase

**What I asked Code0:**
Once my backend skeleton was ready (Express server, database connection and
error handling), I asked Code0 for an overview of the repository's structure
and how a request flows from server.js to app.js to the error handler. I
wanted to check that I understood my own setup before building on it.

**What Code0 answered:**
It described the folder structure and explained that server.js is the entry
point. It loads the environment variables, brings in app.js, connects to the
database and starts the server. It said app.js sets up CORS, JSON parsing and
the /api/health route, with the notFound and errorHandler middleware at the
end. It also explained that errorHandler uses the existing status code (or
500) and only includes the stack trace in development.

**What I checked myself:**
I opened db.js, server.js, app.js and errorHandler.js and compared them with
the answer line by line. I also tested the server in the browser: /api/health
returned {"status":"ok"}, and an unknown route returned a JSON "Route not
found" error, which confirmed the error flow.

**What Code0 got wrong or missed:**
- It said the config folder was empty, but db.js is inside it. It even
  mentioned config/db later in the same answer, so it contradicted itself.
- It listed "connect to database" and "start server" as two separate steps.
  It missed that the server only starts listening after the database
  connects, and that db.js stops the process if the connection fails.
- It didn't explain how a 404 reaches the error handler: notFound creates an
  error and passes it on with next(), and Express sends it to errorHandler.
  The order in app.js matters here, because both are registered last.

**What I decided:**
I'll treat Code0's summaries as a starting point and always verify them
against the real files, especially for details like file contents and the
order of operations.

**Setup issues I ran into (and fixed):**
Code0 first pointed at my whole user folder instead of the project. I fixed
this by adding the Kanakku repository directly. I also had to connect
OpenRouter before the chat would work.




## Activity 2: Planning login and register

**What I asked Code0:**
I asked Code0 to make a plan for adding login and register to my app. I told
it to use Mongoose and bcryptjs. I also asked it to list the files it would
create and what each file does.

**What Code0 did:**
First it looked at my package.json file. It saw that bcryptjs, jsonwebtoken
and mongoose were already installed. Then it wrote a plan. The plan has three
tasks:
1. Make a User model.
2. Make the register and login routes.
3. Connect the routes to app.js.

It did not get it right the first time. It showed an error, and it was told
that its plan was missing some parts. It fixed these and sent the plan again.

**How it is different from my plan:**
I had planned these files: a User model, a controller, a file that checks the
login token, a routes file, and a small change in app.js. Code0's plan was
different in three ways:
- It had no controller. It put the logic inside the routes file. I want to
  keep them in separate files so the code stays clean.
- It left out the file that checks the login token. I need it later to keep
  some pages private.
- It used the name "username", but my User model uses "name".

**One thing I did not trust:**
The plan said "run npm test and it should pass". But I have not written any
tests yet, so that would not work. I will write my own tests later.

**What I decided:**
I did not approve the plan. I had already written the User model myself, and
approving would have made the same file again. I kept my own plan and used
Code0's plan to double check my ideas.

![Code0 plan](docs/screenshots/code0_activity2(1).png)
![Code0 plan](docs/screenshots/code0_activity2(2).png)
![Code0 plan](docs/screenshots/code0_activity2(3).png)


## Task: Register a new user

**What I built:**
I built the register feature. It has three files:
- `models/User.js` describes a user (name, email, password).
- `controllers/authController.js` has the register code.
- `routes/authRoutes.js` connects the address `/api/auth/register` to that
  code. I connected it in `app.js`.

**How it works:**
1. The user sends a name, email and password.
2. The app checks that all three are there.
3. The app checks that the email is not already used.
4. The password is scrambled (hashed) with bcrypt, so the real password is
   never saved.
5. The user is saved in MongoDB.
6. The app sends back the user's id, name, email and a login token. It does
   not send the password.

**A problem I had and fixed:**
When I started the server, it crashed with "Cannot find module
'../models/User'". I read the error and saw that the file `User.js` was
missing from the models folder. I created it, and the server started fine.

**How I tested it:**
I sent a register request with PowerShell. It worked and gave back the user.
I sent the same email again, and the app said "This email is already
registered". Then I looked in MongoDB Atlas. The user was saved, and the
password was a long scrambled text, not the real password.

**What I learned:**
- A token is like a ticket that shows the user is logged in.
- Hashing means the real password is never stored.
- Errors go to the error handler with `next(err)`, so the user gets a clear
  message.

**AI help:**
I used an AI assistant to help write this code. I read each part and tested
it myself so I can explain it.

![User saved in the database](docs/screenshots/register-user-in-database.png)## Task: Register a new user

**What I built:**
I built the register feature. It has three files:
- `models/User.js` describes a user (name, email, password).
- `controllers/authController.js` has the register code.
- `routes/authRoutes.js` connects the address `/api/auth/register` to that
  code. I connected it in `app.js`.

**How it works:**
1. The user sends a name, email and password.
2. The app checks that all three are there.
3. The app checks that the email is not already used.
4. The password is scrambled (hashed) with bcrypt, so the real password is
   never saved.
5. The user is saved in MongoDB.
6. The app sends back the user's id, name, email and a login token. It does
   not send the password.

**A problem I had and fixed:**
When I started the server, it crashed with "Cannot find module
'../models/User'". I read the error and saw that the file `User.js` was
missing from the models folder. I created it, and the server started fine.

**How I tested it:**
I sent a register request with PowerShell. It worked and gave back the user.
I sent the same email again, and the app said "This email is already
registered". Then I looked in MongoDB Atlas. The user was saved, and the
password was a long scrambled text, not the real password.

**What I learned:**
- A token is like a ticket that shows the user is logged in.
- Hashing means the real password is never stored.
- Errors go to the error handler with `next(err)`, so the user gets a clear
  message.

**AI help:**
I used an AI assistant to help write this code. I read each part and tested
it myself so I can explain it.

![User saved in the database](docs/screenshots/register-user-in-database.png)



## Activity 3: Asking Code0 to review my helper code

**What I asked Code0:**
I asked it to review helperController.js and authMiddleware.js and list any
bugs, security problems or missing checks. I told it not to change any files.

**What Code0 said:**
It gave five points:
1. Create, update and delete do not check the input.
2. The routes do not clearly check that the user is logged in.
3. JWT_SECRET is not checked.
4. Only two token errors are handled.
5. There is no check for a disabled user.

**What I checked myself:**
I read my own code and checked each point.
- Point 1 was mostly wrong. My Helper model already has rules (name, role and
  salary are required, and salary cannot be below 0). Update also runs these
  rules. Delete only uses an id from the address, so it has no body to check.
- Point 2 was wrong. `router.use(protect)` protects every helper route.
- Point 3 was right, but small. I fixed it (see below).
- Point 4 is only a weak point. Both token errors already give a 401 reply.
- Point 5 does not apply, because my User model has no "active" field.

**What I changed:**
In server.js, I added a check at the start. If JWT_SECRET or MONGO_URI is
missing in the .env file, the server stops and prints a clear message. I
tested it by taking out the JWT_SECRET line for a moment.

**What Code0 missed:**
It did not mention that there is no limit on how many requests one person can
send. It also did not mention that the login token is stored in the browser's
localStorage. I wrote both in the known limitations in the README.

**What I learned:**
Code0 gave useful ideas, but I could not trust every point. Reading my own
code showed me that three of the five points were wrong or did not apply.

![Code0 review](docs/screenshots/code0-activity3-review.png)

## Task: Payment records

**Why I built it:**
The main problem Kanakku solves is the argument "I already paid you" and "you
did not pay me". The app could not save payments, so I added them.

**What I made:**
- `models/Payment.js` saves the amount, date, method (cash, UPI or bank) and
  a note. Each payment belongs to one owner and one helper.
- `controllers/paymentController.js` has the code to list, add and delete
  payments.
- `routes/paymentRoutes.js` connects the web addresses. All of them need
  login.
- `pages/Payments.jsx` is the panel that opens under each helper. It shows
  the list of payments and the total paid.

**Checks I added:**
- The amount must be more than 0.
- The method must be cash, UPI or bank.
- Before saving a payment, the app checks that the helper belongs to the
  person who is logged in. So nobody can add payments to someone else's
  helper.

**How I tested it:**
First I tested the address with PowerShell. Then I tested it in the browser.


**What is still missing:**
The total counts all payments, not one month. The helper cannot confirm a
payment yet, so right now the record is only written by the owner.

**AI help:**
An AI assistant helped me write this code. I tested each part myself and I
can explain how it works.

![Payments panel](docs/screenshots/payments-page.png)