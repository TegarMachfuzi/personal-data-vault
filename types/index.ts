export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export interface DataEntry {
  id: string;
  userId: string;
  content: string;
  encrypted: boolean;
  createdAt: Date;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}
