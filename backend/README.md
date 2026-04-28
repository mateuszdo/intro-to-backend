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

HTTP Status Codes

200 -> OK (request succeeded)
201 -> Created (new resource was created for example new user registered)
400 -> Bad Request (something wrong with the data you sent for example missing fields)
401 -> Unauthorized (not logged in)
403 -> Forbidden (logged in but not allowed)
404 -> Not Found (resource doesn't exist)
500 -> Internal Server Error (something broke on the server side)

AUTHENTICATION (register, login, logout)

Flow:
User sends email + password ->
Server checks if user exists and password is correct ->
Server creates a JWT token and sends it back ->
Client stores the token (localStorage) and sends it with future requests

1. in user.model.js add comparePassword method (uses bcrypt to compare plain password with hashed one stored in DB)
2. add generateAuthToken method (uses jsonwebtoken to create a token - install bcrypt and jsonwebtoken)
3. JWT_SECRET goes into .env - this is the secret key used to sign the token, never expose it
4. in registerUser controller - hash the password before saving (bcrypt does this automatically if you add a pre-save hook in the model)
5. in loginUser controller - find user by email, call comparePassword, if valid call generateAuthToken and return the token
6. in logoutUser controller - for now just return success message (real logout needs middleware and token blacklisting)
7. token expires after 7 days (set in generateAuthToken) - after that the user needs to login again

CORS

When your frontend (browser) calls your backend from a different origin (different port or domain) the browser blocks it by default - this is called CORS (Cross Origin Resource Sharing)
Fix: install cors package, import it in app.js and add app.use(cors()) before your routes
Without this your frontend will get "Failed to fetch" error even if the backend works fine

POSTS (CRUD example)

CRUD = Create Read Update Delete - the four basic operations you do with data

1. create post.model.js with your schema fields and timestamps
2. to link a post to a user set the author field type to Schema.Types.ObjectId and ref to "User" - this stores the user ID instead of a plain string
3. create post.controller.js with four functions: createPost, getPosts, updatePost, deletePost
4. in createPost take author from req.body (later from req.user._id when auth middleware is in place)
5. in getPosts use Post.find().populate("author", "userName email") - populate swaps the stored ID for the actual user object so you get the name back instead of just an ID
6. updatePost uses findByIdAndUpdate with the id from req.params.id and { new: true } option to return the updated document
7. deletePost uses findByIdAndDelete with the id from req.params.id
8. create post.route.js and wire up the four routes: POST /create, GET /, PATCH /update/:id, DELETE /delete/:id
9. import postRouter in app.js and mount it at /api/posts

WHAT IS NEXT (not built yet)

Auth middleware - a function that runs before protected routes, reads the JWT token from the request header, verifies it and puts the user on req.user so controllers can use it
Once that is in place you can remove author from req.body and use req.user._id instead - much more secure because the client can't fake who they are
Protected routes - only logged in users can create, edit or delete posts
Own posts only - filter getPosts by author so each user sees only their own posts
