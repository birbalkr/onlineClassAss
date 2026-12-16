import app from "./app/app.js";
import connnectDB from './config/db.js'
import './config/redis.js'


await connnectDB()

app.listen(3000, () => {
    console.log("Server running on port 3000");

})