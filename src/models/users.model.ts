import { sequelize } from "../db/sequelize.ts";
import { DataTypes, Model, type Optional } from "sequelize";

interface UserAttributes {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
};

export type UserCreation = Optional< UserAttributes, "id" >;

export class User extends Model<UserAttributes, UserCreation>
    implements UserAttributes {
        id!: number;
        name!: string;
        email!: string;
        password!: string;
        role!: string;
    };

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        email: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        password: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        role: {
            type: DataTypes.ENUM("admin","guest"),
            allowNull: false,
            defaultValue: "guest"
        }
    },
    {
        sequelize,
        tableName: "users",
        timestamps: false
    }
)