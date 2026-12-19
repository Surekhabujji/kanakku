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