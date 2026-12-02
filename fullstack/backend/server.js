const app = require("./src/app.js");
require('dotenv').config()
const connectT0Db = require("./src/config/database.js");

// connect database
connectT0Db().then(() => {
   app.listen(process.env.PORT || 3000, () => {
        console.log("server is running on port 3000")
    });
});