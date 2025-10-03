import e, { Router } from "express";

const userRouter = Router();

userRouter.get("/users", (req, res) => {
  // Handle fetching user profile logic here
  res.send({ title: "User Profile endpoint" }, 200);
});

userRouter.get("/:id", (req, res) => {
  // Handle fetching user profile logic here
  res.send({ title: "User Profile endpoint" }, 200);
});

export default userRouter;