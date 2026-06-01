import Event from "./Event";

class EventManager {
    events: Event[];

    constructor() {
        this.events = [];
    }

    addEvent(event: Event): void {
        this.events.push(event);
    }

    removeEvent(id: string): void {
        this.events = this.events.filter(event => event.id !== id);
    }

    findEventById(id: string): Event | undefined {
        return this.events.find(event => event.id === id);
    }

    updateEvent(id: string, name: string, location: string, date: Date, type: string): void {
        const event = this.findEventById(id);

        if (event) {
            event.name = name;
            event.location = location;
            event.date = date;
            event.type = type;
        }
    }

    listAllEvents(): void {
        this.events.forEach(event => {
            console.log(`${event.name} - ${event.location} - ${event.date.toLocaleDateString()} - ${event.type}`);
        });
    }

    listEventsByType(type: string): void {
        const filteredEvents = this.events.filter(event => event.type === type);

        filteredEvents.forEach(event => {
            console.log(`${event.name} - ${event.location} - ${event.date.toLocaleDateString()}`);
        });
    }
}

export default EventManager;