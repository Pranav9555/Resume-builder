import express from "express";
import { getUserProfile, LoginUser, registerUser } from "../controller/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

userRouter.post("/login",LoginUser);
userRouter.post("/register",registerUser);
userRouter.get("/profile",protect,getUserProfile);

export default userRouter;