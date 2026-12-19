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