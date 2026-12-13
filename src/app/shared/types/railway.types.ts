export enum WagonType {
  Plazkart = 'Plazkart',
  Coupe = 'Coupe',
  SV = 'SV'
}

export enum TicketStatus {
  Booked = 'Booked',
  Paid = 'Paid',
  Cancelled = 'Cancelled'
}

export enum UserRole {
  User = 'user',
  Admin = 'admin'
}

export type RoutePair = [string, string];

export type AlertMessage = {
  type: 'success' | 'danger' | 'warning';
  text: string;
};

export interface DataContainer<T> {
  items: T[];
  totalCount: number;
  lastUpdated?: Date;
}
