import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { DatabaseService } from '../shared/database/database.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: DatabaseService) {}

  findAll(email?: string) {
    const data = this.db.read();
    if (email) {
      return data.users.filter((u) => u.email === email);
    }
    return data.users;
  }

  create(createUserDto: any) {
    const data = this.db.read();
    const newUser = {
      ...createUserDto,
      id: randomUUID().slice(0, 11),
    };
    data.users.push(newUser);
    this.db.write(data);
    return newUser;
  }
}
