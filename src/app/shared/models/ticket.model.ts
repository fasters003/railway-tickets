import { TicketStatus, WagonType } from '../types/railway.types';
import { EntityLogger } from '../decorators/log.decorator';

export interface ITicket {
  id?: number;
  userId: number;
  trainId: number;
  passengerName: string;
  passport: string;
  wagonType: WagonType;
  finalPrice: number;
  status: TicketStatus;
}

@EntityLogger('TicketModel')
export class Ticket implements ITicket {
  constructor(
    public userId: number,
    public trainId: number,
    public passengerName: string,
    public passport: string,
    public wagonType: WagonType,
    public finalPrice: number,
    public status: TicketStatus = TicketStatus.Booked,
    public id?: number
  ) {}
}
