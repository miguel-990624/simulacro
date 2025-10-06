import mongoose from "mongoose";
import "dotenv/config"

const connectMongoose = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGO_URI || `mongodb://localhost:27017/mi_base_de_datos`
        await mongoose.connect(mongoURI, {
            dbName: "mi_base_de_datos"
        });
        console.log('✅ Conectado a MongoDB');
    } catch ( error ) {
        console.error('❌ Error al conectar a MongoDB:', error);
        process.exit(1);
    }
};

export { connectMongoose };