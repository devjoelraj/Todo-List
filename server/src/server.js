import app from "./app.js";
import {
  refreshTokenSecret,
  port,
  accessTokenSecret,
} from "./config/env.config.js";
import { connectDB } from "./config/db.config.js";

connectDB();
console.log(accessTokenSecret, "accestoken");
console.log(refreshTokenSecret, "RefreshToken");

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
