import { Router } from "express";
import { deleteUserController, getUsersByIDController, getUsersController, postUsersController, putUsersController } from "../controllers/users.controller.ts";

const router:Router = Router();

router.get("/", getUsersController);
router.get("/:id", getUsersByIDController);
router.post("/", postUsersController);
router.put("/:id", putUsersController);
router.delete("/:id", deleteUserController);

export { router };