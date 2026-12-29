const dotenv = require("dotenv");
dotenv.config({ path: "./src/.env", quiet: true });

const app = require("./app.js");
const connectDB = require("./lib/db.js");

connectDB();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log("Server is running on PORT: " + PORT);
});
