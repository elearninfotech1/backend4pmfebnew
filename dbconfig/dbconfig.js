const mongoose = require("mongoose");
const conUrl = "mongodb+srv://elearninfotech1_db_user:4wBHLgm8JPQ7BO2z@mern4pmfebdb.ehcz83s.mongodb.net/mern4pmnew?appName=MERN4PMFebDB";

mongoose
  .connect(conUrl)
  .then((con) => {
    console.log("DB connected successfully");
  })
  .catch((err) => {
    console.log(err);
  });
