import Participant from "./Participant";

class Event {
    id: string;
    name: string;
    location: string;
    date: Date;
    type: string;
    participants: Participant[];

    constructor(id: string, name: string, location: string, date: Date, type: string) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.date = date;
        this.type = type;
        this.participants = [];
    }

    addParticipant(participant: Participant): void {
        this.participants.push(participant);
    }

    removeParticipant(id: string): void {
        this.participants = this.participants.filter(p => p.id !== id);
    }

    listParticipants(): void {
        this.participants.forEach(p => {
            console.log(`${p.name} - ${p.email}`);
        });
    }
}

export default Event;