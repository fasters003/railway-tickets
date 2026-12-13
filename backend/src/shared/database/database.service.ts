import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface DatabaseSchema {
  users: any[];
  trains: any[];
  tickets: any[];
}

@Injectable()
export class DatabaseService {
  private readonly dbPath = path.join(process.cwd(), 'data', 'db.json');

  read(): DatabaseSchema {
    const raw = fs.readFileSync(this.dbPath, 'utf-8').replace(/^\uFEFF/, '');
    return JSON.parse(raw) as DatabaseSchema;
  }

  write(data: DatabaseSchema): void {
    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2), 'utf-8');
  }
}
