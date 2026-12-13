import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { DatabaseService } from '../shared/database/database.service';

@Injectable()
export class TicketsService {
  constructor(private readonly db: DatabaseService) {}

  findAll(userId?: string) {
    const tickets = this.db.read().tickets;
    if (userId) {
      return tickets.filter((t) => String(t.userId) === String(userId));
    }
    return tickets;
  }

  create(createTicketDto: any) {
    const data = this.db.read();
    const newTicket = {
      ...createTicketDto,
      id: randomUUID().slice(0, 11),
    };
    data.tickets.push(newTicket);
    this.db.write(data);
    return newTicket;
  }

  update(id: string, updateTicketDto: any) {
    const data = this.db.read();
    const index = data.tickets.findIndex((t) => String(t.id) === String(id));
    if (index === -1) {
      throw new NotFoundException(`Билет с ID ${id} не найден`);
    }
    data.tickets[index] = { ...data.tickets[index], ...updateTicketDto, id: data.tickets[index].id };
    this.db.write(data);
    return data.tickets[index];
  }

  remove(id: string) {
    const data = this.db.read();
    const index = data.tickets.findIndex((t) => String(t.id) === String(id));
    if (index === -1) {
      throw new NotFoundException(`Билет с ID ${id} не найден`);
    }
    data.tickets.splice(index, 1);
    this.db.write(data);
  }
}
