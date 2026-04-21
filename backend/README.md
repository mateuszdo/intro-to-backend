This is a project to learn / refresh back end knowledge

STRUCTURE:
constants.js (stores and shares important values) ->
app.js (set up your Express app - server) ->
database.js (it connects your backend to the database) ->
index.js (starts the server)

1. setup the package JSON with npm init
2. setup Mongo DB
3. .env (MONGODB_URI)
4. in package.json add "type": "module"
5. create src folder
6. constants.js holding DB_NAME etc.
7. app.js in src folder (install express and setup the server)
8. database.js (downloade mongoose, connectDB async with try and catch)
9. index.js to start the server on the designated port (make sure package json is updated with "start": "node backend/src/index.js",
   "dev": "nodemon backend/src/index.js" and nodemon is installed. this way every time you save the file - you start your server)
10. Make sure you use side effect import : import "dotenv/config"; - path import caused issues
