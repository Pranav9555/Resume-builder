import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { ConnectDb } from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

import path from "path";
import { fileURLToPath } from "url";

//file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 5000;

//routes
app.use("/api/auth",userRouter);
app.use("/api/resume",resumeRoutes);

app.use("/uploads",
  express.static(path.join(__dirname,'uploads'),{
    setHeaders : (res,_path) => {
      res.set('Access-Control-Allow-Origin','http://localhost:5173')
    }
  })
)

//database
ConnectDb();

app.listen(PORT,() => {
  console.log(`http://localhost:${PORT}`);
})