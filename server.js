// start server
const app = require('./Backend/src/app');
const connectDB = require('./Backend/src/database/db');

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
})