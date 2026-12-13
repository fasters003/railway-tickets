import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { DatabaseService } from '../shared/database/database.service';

@Injectable()
export class TrainsService {
  constructor(private readonly db: DatabaseService) {}

  findAll() {
    return this.db.read().trains;
  }

  findOne(id: string) {
    const train = this.db.read().trains.find((t) => String(t.id) === String(id));
    if (!train) {
      throw new NotFoundException(`Рейс с ID ${id} не найден`);
    }
    return train;
  }

  create(createTrainDto: any) {
    const data = this.db.read();
    const newTrain = {
      ...createTrainDto,
      id: randomUUID().slice(0, 11),
    };
    data.trains.push(newTrain);
    this.db.write(data);
    return newTrain;
  }

  update(id: string, updateTrainDto: any) {
    const data = this.db.read();
    const index = data.trains.findIndex((t) => String(t.id) === String(id));
    if (index === -1) {
      throw new NotFoundException(`Рейс с ID ${id} не найден`);
    }
    data.trains[index] = { ...data.trains[index], ...updateTrainDto, id: data.trains[index].id };
    this.db.write(data);
    return data.trains[index];
  }

  remove(id: string) {
    const data = this.db.read();
    const index = data.trains.findIndex((t) => String(t.id) === String(id));
    if (index === -1) {
      throw new NotFoundException(`Рейс с ID ${id} не найден`);
    }
    data.trains.splice(index, 1);
    this.db.write(data);
  }
}
