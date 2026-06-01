import Participant from "./Participant";
import Event from "./Event";
import EventManager from "./EventManager";

const eventManager = new EventManager();

const participant1 = new Participant("p1", "Kovács Anna", "anna@email.com");
const participant2 = new Participant("p2", "Nagy Péter", "peter@email.com");

const event1 = new Event("e1", "Nyári Fesztivál", "Budapest", new Date("2026-07-15"), "fesztivál");
const event2 = new Event("e2", "Céges Koncert", "Pécs", new Date("2026-08-20"), "koncert");

event1.addParticipant(participant1);
event1.addParticipant(participant2);

eventManager.addEvent(event1);
eventManager.addEvent(event2);

console.log("Összes rendezvény:");
eventManager.listAllEvents();

console.log("\nFesztivál típusú rendezvények:");
eventManager.listEventsByType("fesztivál");

console.log("\nNyári Fesztivál résztvevői:");
event1.listParticipants();

eventManager.updateEvent(
    "e1",
    "Balatoni Nyári Fesztivál",
    "Keszthely",
    new Date("2026-07-16"),
    "fesztivál"
);

console.log("\nRendezvények módosítás után:");
eventManager.listAllEvents();

event1.removeParticipant("p2");

console.log("\nRésztvevők törlés után:");
event1.listParticipants();

eventManager.removeEvent("e2");

console.log("\nRendezvények törlés után:");
eventManager.listAllEvents();