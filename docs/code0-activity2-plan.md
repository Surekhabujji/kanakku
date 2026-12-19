# Add JWT authentication with register and login routes

## Context

This plan adds authentication functionality to the existing Express.js application. The app already has bcryptjs, jsonwebtoken, and mongoose as dependencies. Register and login routes are needed so users can create accounts and receive a JWT token for subsequent requests.

## Decisions

- Use bcryptjs for password hashing (already in dependencies)
- Use jsonwebtoken for creating authentication tokens (already in dependencies)
- Use mongoose for user model (already in dependencies)
- Store hashed passwords in MongoDB
- Generate JWT tokens on successful login

## Approach

What changes, in which files, in what order, naming the functions and patterns reused. A single-file change is one paragraph.

Files to create:

1. **server/src/models/User.js** - Mongoose schema and model for users with username, email, and hashed password fields. Includes methods to hash passwords and validate them.

2. **server/src/routes/auth.js** - Express router with two routes:
   - POST /api/auth/register - Register a new user (hash password, save to DB)
   - POST /api/auth/login - Login user (verify password, return JWT token)

3. **server/src/app.js** - Modify to include the auth routes (require the auth router and mount it).

Order of operations:
1. Create User model (needed by routes)
2. Create auth routes (uses User model)
3. Update app.js to include auth routes

Out of scope: authentication middleware for protecting routes, email verification, password reset, refresh tokens.

## Risks

- Password hashing with bcryptjs needs proper salt rounds (default is fine)
- JWT secret needs to be stored securely (use .env)
- Password validation should check for minimum length
- No email verification flow included in this scope
- Password reset not included

## Verification

Run existing tests: `npm test` in the server directory - should pass without breaking changes.
Manual verification: Test register and login endpoints with a tool like Postman or curl using the server's .env configuration.
