import { Router } from "express";
import { deleteInscriptionController, getInscriptionByIDController, getInscriptionsController, postInscriptionController, putInscriptionController } from "../controllers/inscription.controllers.ts";

const router:Router = Router();

router.get("/", getInscriptionsController);
router.get("/:id", getInscriptionByIDController);
router.post("/", postInscriptionController);
router.put("/:id", putInscriptionController);
router.delete("/:id", deleteInscriptionController);

export { router };