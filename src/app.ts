import express from "express";
import "dotenv/config"
import { connectSequelize } from "./db/sequelize.ts";
import { connectMongoose } from "./db/mongoose.ts";

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

/*app.listen(PORT, async () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
});*/

(async () => {
    await connectSequelize();
    await connectMongoose();
    app.listen(PORT, async () => {
        console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
})();