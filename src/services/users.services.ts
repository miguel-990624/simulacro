import { User } from "../models/relations.ts";
import type { UserCreation } from "../models/users.model.ts";


const getUsers = async () => {
    return await User.findAll();
};

const getUserByID = async (id: number) => {
    return await User.findByPk(id);
};

const postUsers = async (newBook: UserCreation) => {
  return await User.create(newBook);
};

const putUsers = async (id: number, updatedBook: Partial<UserCreation>) => {
  const book = await User.findByPk(id);
  if (!book) return null;
  return book.update(updatedBook);
};

const deleteUsers = async (id: number) => {
  const deleted = await User.destroy({ where: { id } });
  return deleted > 0;
};

export { getUsers, getUserByID, postUsers, putUsers, deleteUsers };