import { Event } from "./event.models.ts";
import { Inscription } from "./inscription.models.ts";
import { User } from "./users.model.ts";

Event.belongsTo(User, { foreignKey: "organizer_id", as: "eventOrganizer" });
User.hasMany(Event, { foreignKey: "organizer_id", as: "organizer" });

Inscription.belongsTo(User, { foreignKey: "user_id", as: "participants"});
User.hasMany(Inscription, { foreignKey: "user_id", as: "inscribed"});

Inscription.belongsTo(Event, { foreignKey: "event_id", as:"event"});
Event.hasMany(Inscription, { foreignKey: "event_id", as: "inscriptions"});

export {Event, Inscription, User};  