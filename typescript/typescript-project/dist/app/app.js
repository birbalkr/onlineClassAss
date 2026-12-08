import express from 'express';
import morgan from 'morgan';
import noteRouter from "../routes/notes.routes.js";
const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/notes", noteRouter);
export default app;
//# sourceMappingURL=app.js.map