import type { Request, Response } from "express";
import { deleteUsers, getUserByID, getUsers, postUsers, putUsers } from "../services/users.services.ts"


const getUsersController = async (req:Request, res:Response):Promise<void> => {
    try{
        const users = await getUsers();
        res.send(users);
    } catch ( error ) {
        res.status(500).send("Error retrieving Users");
    }
}

const getUsersByIDController = async ( req:Request, res:Response ):Promise<void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id))){
            res.status(400).send("Invalid ID");
            return;
        };
        const user = await getUserByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        res.send(user);
    } catch ( error ) {
        res.status(500).send("Error retrieving Users")
    }
};

const postUsersController = async (req:Request, res:Response): Promise<void> => {
    try {
        const newUser = req.body
        if (!newUser || !newUser.name || !newUser.email || !newUser.password || !newUser.role) {
            res.status(400).send("Invalid user data");
            return;
        }
        const users = await getUsers();
        if (users.find( b => b.id === newUser.id)){
            res.status(400).send("User already exist with this ID");
            return;
        }
        const user = await postUsers(newUser);
        res.send(user)
    } catch ( error ) {
        res.status(500).send("Error creating user");
    }
}

const putUsersController = async (req:Request, res:Response):Promise<void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id))){
            res.status(400).send("Invalid user ID");
            return;
        };
        const user = await getUserByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        const updatedInfo = req.body;
        const updatedUser = await putUsers(Number(id), updatedInfo);
        res.send(updatedUser);
    } catch ( error ) {
        res.status(500).send("Error updating user");
    };
};

const deleteUserController = async ( req:Request, res:Response ):Promise<void> => {
    try{
        const { id } = req.params;
        if( !id || isNaN(Number(id))){
            res.status(400).send("Invalid ID");
            return;
        };
        const user = await getUserByID(Number(id));
        if (!user) {
            res.status(404).send("User not found");
            return;
        };
        const success = await deleteUsers(Number(id));
        if (!success) {
            res.status(500).send("User not found");
            return;
        };
        res.send({ message: "User deleted successfully" });
    } catch ( error ) {
        res.status(500).send("Error deleting user")
    }
};

export { getUsersController, getUsersByIDController, postUsersController, putUsersController, deleteUserController};