import type { Request, Response } from "express";
import { deleteEvent, getEventbyID, getEvents, postEvent, putEvent } from "../services/event.services.ts";


const getEventController = async ( req:Request, res:Response ):Promise<void> => {
    try {
        const events = await getEvents();
        res.send(events)
    } catch ( error ) {
        res.status(500).send("Error retrieving events")
    }
};

const getEventByIDController = async (req:Request, res:Response):Promise<void> => {
    try{
        const { id } = req.params;
        if ( !id || isNaN(Number(id)) ) {
            res.status(400).send("Invalid ID")
            return;
        };
        const event = await getEventbyID(Number(id));
        if(!event){
            res.status(404).send("Event not found");
        }
    } catch ( error ) {
        res.status(500).send("Error retrieving event")
    }
};

const postEventController = async ( req:Request, res:Response ): Promise<void> => {
    try {
        const newEvent = req.body;
        if ( !newEvent || !newEvent.title || !newEvent.description || !newEvent.date || !newEvent.location || !newEvent.capacity || !newEvent.organizer_id ) {
            res.status(400).send("Invalid data")
            return;
        }
        const data = await getEvents();
        if ( data.find( e => e.id === newEvent.id) ) {
            res.status(400).send("Event already exists");
            return;
        }
        const event = await postEvent(newEvent);
        res.send(event);
    } catch ( error ) {
        res.status(500).send("Error creating event")
    }
}

const putEventController = async (req:Request, res:Response):Promise<void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id)) ) {
            res.status(400).send("Invalid ID");
            return;
        };
        const data = await getEventbyID(Number(id));
        if (!data){
            res.status(404).send("Event not found")
            return;
        };
        const updatedInfo = req.body;
        const updatedEvent = await putEvent(Number(id),updatedInfo);
        res.send(updatedEvent);
    } catch ( error ) {
        res.status(500).send("Error updating event")
    }
};

const deleteEventController = async (req:Request, res:Response):Promise <void> => {
    try {
        const { id } = req.params;
        if ( !id || isNaN(Number(id)) ) {
            res.status(400).send("Invalid ID");
            return;
        };
        const data = await getEventbyID(Number(id));
        if ( !data ) {
            res.status(404).send("Event not found");
            return;
        };
        const success = await deleteEvent(Number(id));
        if ( !success ) {
            res.status(500).send("Error deleting event");
            return;
        };
        res.send("Event deleted");
    } catch ( error ) {
        res.status(500).send("Error deleting event")
    }
};

export { getEventController, getEventByIDController, postEventController, putEventController, deleteEventController };