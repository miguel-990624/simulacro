import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/relations.ts";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

//creamos una funcion que nos sirva para registrar usuarios
//va a tomar como parametrolos datos de nuestro User, menos id

const registerUser = async ( name:string, email:string, password:string, role: "admin" | "guest" = "guest") => {
    const exists = await User.findOne({where: {email}});
    if (exists) {
        throw new Error("Email already in use");
    };

    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password, saltRounds);
    const user = await User.create({
        name,
        email,
        password: hashPassword,
        role,
    });

    return {
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
    };
};

const loginUser = async (email:string , password:string) => {
    const user = await User.findOne({where: {email}});
    if (!user) {
        throw new Error("Invalid credentials");
    };
    const valid = await bcrypt.compare(password, user.password);
    if(!valid){
        throw new Error("Invalid credentials");
    };
    const token = jwt.sign(
        {id: user.id, email: user.email, role: user.role},
        JWT_SECRET,
        {expiresIn: "1h"}
    );

    return {
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    }
};

export { registerUser, loginUser };