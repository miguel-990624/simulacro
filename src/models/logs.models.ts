import mongoose, { Schema, Document } from "mongoose";

export interface LogDocument extends Document{
    action:string;
    user_id: number;
    resource: string;
    date: Date;
}

const LogSchema = new Schema<LogDocument>({
    action: {
        type: String,
        required: true
    },
    user_id: {
        type: Number,
        required: true
    },
    resource: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

export const Log = mongoose.model<LogDocument>("log",LogSchema);
