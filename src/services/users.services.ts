import type { User } from "../models/relations.ts";


const getUsers = async () => {
    return await User.findAll();
};

const getUserByID = async (id: number) => {
    return User.findByPk(id);
};