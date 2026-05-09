const express = require("express");
require("dotenv").config();
const db = require("./config/db");
const mentorRouter = require('./routers/mentorRouters');
const kelasRouter = require('./routers/kelasRouters');
const authRouter = require('./routers/authRouter');

const app = express();
app.use(express.json());

db.sync({ alter: true })
  .then(() => console.log("Database & Tables Synced!"))
  .catch(err => console.log("Sync Error: ", err))

app.use('/', mentorRouter)
app.use('/', kelasRouter)
app.use('/', authRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});