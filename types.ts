export type SealType = 'heart' | 'rose' | 'initials' | 'classic';

export interface MessageConfig {
  senderName: string;
  recipientName: string;
  body: string;
}

export type AppStep = 'envelope' | 'reading' | 'dashboard';

export interface PhotoMemory {
  id: string;
  url: string;
  type: 'image' | 'video';
  caption?: string;
}

export interface DatePin {
  x: number;
  y: number;
  label: string;
}
