import e, { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";
import arcjetMiddleware from "../middlewares/arcjet.middleware.js";

const userRouter = Router();

userRouter.get("/", arcjetMiddleware, getUsers);

userRouter.get("/:id", authorize, getUser);

export default userRouter;
