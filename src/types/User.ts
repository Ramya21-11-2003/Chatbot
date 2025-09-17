export interface User {
  id: string;
  name: string;
  email: string;
}

export type Sender = 'user' | 'bot';

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
}


