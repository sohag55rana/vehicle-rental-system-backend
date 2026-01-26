import { Router } from "express";
import { userControllers } from "./users.controller";
import logger from "../../middleware/logger";
import auth from "../../middleware/auth";

const router = Router();

router.post("/", logger, userControllers.createUser);

router.get("/", logger, auth("admin"), userControllers.getUser);

router.get(
  "/:id",
  logger,
  auth("admin", "customer"),
  userControllers.getSingleUser,
);

router.put(
  "/:id",
  logger,
  auth("admin", "customer"),
  userControllers.updateUser,
);

router.delete(
  "/:id",
  logger,
  auth("admin", "customer"),
  userControllers.deleteUser,
);

export const userRoutes = router;
