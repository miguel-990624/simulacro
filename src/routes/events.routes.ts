import { Router } from "express";
import { deleteEventController, getEventByIDController, getEventController, postEventController, putEventController } from "../controllers/event.controllers.ts";

const router:Router = Router();

router.get("/", getEventController);
router.get("/:id", getEventByIDController);
router.post("/", postEventController);
router.put("/:id", putEventController);
router.delete("/:id", deleteEventController);

export { router };