const express = require("express");
require("dotenv").config();
const mentorRouter = require('./routers/mentorRouters');
const kelasRouter = require('./routers/kelasRouters');

const app = express();
app.use(express.json());

app.use('/', mentorRouter)
app.use('/', kelasRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});