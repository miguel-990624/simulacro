import type { EventCreation } from "../models/event.models.ts";
import { Event } from "../models/relations.ts"


const getEvents = async() => {
    return await Event.findAll();
};

const getEventbyID = async (id:number) => {
    return await Event.findByPk(id);
};

const postEvent = async (newEvent:EventCreation) => {
    return await Event.create()
};

const putEvent = async (id:number, updatedEvent:Partial<EventCreation>) => {
    const event = await Event.findByPk(id);
    if (!event) return null;
    return event.update(updatedEvent);
};

const deleteEvent = async (id:number) => {
    const deleted = await Event.destroy({where: {id}});
    return deleted > 0;
};

export { getEvents, getEventbyID, postEvent, putEvent, deleteEvent };