import e, { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/subscriptions", (req, res) => {
  // Handle fetching subscriptions logic here
  res.send({ title: "Subscriptions endpoint" }, 200);
});

export default subscriptionRouter;