import app from "./app/app.js";
import { connectedBD } from "./config/db.js";


await connectedBD()

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
