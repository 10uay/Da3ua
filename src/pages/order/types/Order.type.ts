// types/order.ts

export type Status = 'paid' | 'completed';

export type Language = 'EN' | 'AR';

export interface Order {
  id: string;
  userId: string; // In backend it's a relation, but frontend should store the user ID
  certificateId?: string | null;

  name: string;
  description: string;
  price: number;
  mobile: string;
  language: Language;
  status: Status;

  createdAt: string; // Dates are serialized as strings in JSON
  updatedAt: string;
}
