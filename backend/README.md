This is a project to learn / refresh back end knowledge

STRUCTURE:
constants.js (stores and shares important values) ->
app.js (set up your Express app - server) ->
database.js (it connects your backend to the database) ->
index.js (starts the server)

SETTING UP THE SERVER APP AND CONNECT IT TO DB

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

API BUILD

ER (entity Relationship diagram) - visual map showing what kind of data exists in our system and how they relate to each other
Model - represent the structure (schema) of the data

HOW THE REQUEST FLOWS THROUGH THE APP

Incoming request ->
app.js (receives the request) ->
routes (check the address - URL path - and method - get,post etc.) ->
controller (does the task - fetching, sving, deleting) ->
Response sent to client

1. Create models, routes and controllers folders that will hold model, route and controller for each type. Alternatevily if project scale you will keep it by feature for example folder user holding model, route and controller for user
2. Create userScheam in user.model.js including name, email, password and timestamps
3. create controller for user and write logic for registerUser
4. Create user.route.js
5. in app.js we import the router from user.route.js and declare user route

HTTP Methods

GET -> get data for example user
POST -> create data for example register user
PUT -> update whole
PATCH -> update a part
DELETE -> delete date for example user
