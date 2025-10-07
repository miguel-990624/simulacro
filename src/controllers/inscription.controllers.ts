import type { Request, Response } from "express";
import { deleteInscription, getInscriptions, getInscriptionsByID, postInscriptions, putInscriptions } from "../services/inscription.services.ts";


const getInscriptionsController = async (req:Request, res:Response):Promise<void> => {
    try{
        const users = await getInscriptions();
        res.send(users);
    } catch ( error ) {
        res.status(500).send("Error retrieving Users");
    }
}

const getInscriptionByIDController = async ( req:Request, res:Response ):Promise<void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id))){
            res.status(400).send("Invalid ID");
            return;
        };
        const user = await getInscriptionsByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        res.send(user);
    } catch ( error ) {
        res.status(500).send("Error retrieving Users")
    }
};

const postInscriptionController = async (req:Request, res:Response): Promise<void> => {
    try {
        const newUser = req.body
        if (!newUser || !newUser.name || !newUser.email || !newUser.password || !newUser.role) {
            res.status(400).send("Invalid user data");
            return;
        }
        const users = await getInscriptions();
        if (users.find( b => b.id === newUser.id)){
            res.status(400).send("User already exist with this ID");
            return;
        }
        const user = await postInscriptions(newUser);
        res.send(user)
    } catch ( error ) {
        res.status(500).send("Error creating user");
    }
}

const putInscriptionController = async (req:Request, res:Response):Promise<void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id))){
            res.status(400).send("Invalid user ID");
            return;
        };
        const user = await getInscriptionsByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        const updatedInfo = req.body;
        const updatedUser = await putInscriptions(Number(id), updatedInfo);
        res.send(updatedUser);
    } catch ( error ) {
        res.status(500).send("Error updating user");
    };
};

const deleteInscriptionController = async ( req:Request, res:Response ):Promise<void> => {
    try{
        const { id } = req.params;
        if( !id || isNaN(Number(id))){
            res.status(400).send("Invalid ID");
            return;
        };
        const user = await getInscriptionsByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        const success = await deleteInscription(Number(id));
        if (!success) {
            res.status(500).send("User not found");
            return;
        };
        res.send({ message: "User deleted successfully" });
    } catch ( error ) {
        res.status(500).send("Error deleting user")
    }
};

export { getInscriptionsController, getInscriptionByIDController, postInscriptionController, putInscriptionController, deleteInscriptionController };