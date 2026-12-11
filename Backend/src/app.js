import express from "express";

const app = express();  //creat an express app

app.use(express.json());

//route import
import userRouter from './routes/user.route.js';

//routes declaration
app.use("/api/v1/users", userRouter);

// example route: http://localhost:4000/api/v1/users/register

export default app;