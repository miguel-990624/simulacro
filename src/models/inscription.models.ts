import { sequelize } from "../db/sequelize.ts";
import { Model, DataTypes, type Optional } from "sequelize";

interface InscriptionAttributes {
    id: number;
    state: string;
    user_id: number;
    event_id: number;
}

export type InscriptionCreation = Optional< InscriptionAttributes, "id" >;

export class Inscription extends Model < InscriptionAttributes, InscriptionCreation >
    implements InscriptionAttributes {
        id!: number;
        state!: string;
        user_id!: number;
        event_id!: number;
}

Inscription.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        state: {
            type: DataTypes.ENUM("pending","confirmed","canceled"),
            allowNull: false,
            defaultValue: "pending"
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        event_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "inscriptions",
        timestamps: false
    }
)