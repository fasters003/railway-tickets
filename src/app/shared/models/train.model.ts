import { EntityLogger } from '../decorators/log.decorator';

export class Transport {
  constructor(
    public number: string,
    public seatsAvailable: number
  ) {}

  public hasFreeSeats(): boolean {
    return this.seatsAvailable > 0;
  }
}

export interface ITrain {
  id?: number;
  number: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  durationMinutes: number;
  pricePlazkart: number;
  priceCoupe: number;
  seatsAvailable: number;
}

@EntityLogger('TrainModel')
export class Train extends Transport implements ITrain {
  constructor(
    number: string,
    public from: string,
    public to: string,
    public departureDate: string,
    public departureTime: string,
    public durationMinutes: number,
    public pricePlazkart: number,
    public priceCoupe: number,
    seatsAvailable: number,
    public id?: number
  ) {
    super(number, seatsAvailable);
  }
}
