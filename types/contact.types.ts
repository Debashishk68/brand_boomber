export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: unknown;
}