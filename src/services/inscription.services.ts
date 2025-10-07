import type { InscriptionCreation } from "../models/inscription.models.ts";
import { Inscription } from "../models/relations.ts"


const getInscriptions = async () => {
    return await Inscription.findAll();
};

const getInscriptionsByID = async ( id:number ) => {
    return await Inscription.findByPk(id);
};

const postInscriptions = async (newInscriptions:InscriptionCreation) => {
    return await Inscription.create(newInscriptions);
};

const putInscriptions = async ( id:number, updatedInscription:Partial<InscriptionCreation>) => {
    const inscription = await Inscription.findByPk(id);
    if (!inscription) return null;
    return inscription.update(updatedInscription);
};

const deleteInscription = async (id:number) => {
    const deleted = await Inscription.destroy({ where: { id } });
    return deleted > 0;
};

export { getInscriptions, getInscriptionsByID, postInscriptions, putInscriptions, deleteInscription };