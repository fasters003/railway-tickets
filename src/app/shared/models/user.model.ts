import { UserRole } from '../types/railway.types';

export interface IUser {
  id?: number;
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export class User implements IUser {
  constructor(
    public email: string,
    public password: string,
    public name: string,
    public role: UserRole = UserRole.User,
    public id?: number
  ) {}
}
