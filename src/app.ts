import express from "express";
import "dotenv/config"
import { connectSequelize } from "./db/sequelize.ts";
import { connectMongoose } from "./db/mongoose.ts";
import authRoutes from "./routes/auth.routes.ts";
import profileRoutes from "./routes/profile.routes.ts";

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

/*app.listen(PORT, async () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
});*/

// Rutas públicas
app.use("/auth", authRoutes);

// Rutas privadas de prueba
app.use("/api", profileRoutes);

 

(async () => {
    await connectSequelize();
    await connectMongoose();
    app.listen(PORT, async () => {
        console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
})();