import { sequelize } from "../db/sequelize.ts";
import { Model, DataTypes, type Optional } from "sequelize";

interface EventAttributes {
    id: number;
    title: string;
    description: string;
    date: Date;
    location: string;
    capacity: number;
    organizer_id: number;
}

export type EventCreation = Optional< EventAttributes, "id" >;

export class Event extends Model < EventAttributes, EventCreation >
    implements EventAttributes {
        id!: number;
        title!: string;
        description!: string;
        date!: Date;
        location!: string;
        capacity!: number;
        organizer_id!: number;
}

Event.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        description: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        date: {
            type: DataTypes.DATE,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        capacity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        organizer_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "events",
        timestamps: false
    }
);
