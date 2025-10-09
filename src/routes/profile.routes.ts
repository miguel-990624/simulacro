import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.ts";

const router = Router();

// Ruta privada de prueba
router.get("/profile", authMiddleware, (req, res) => {
  const user = (req as any).user;
  res.json({
    message: "Accediste a tu perfil privado",
    user,
  });
});

export default router;