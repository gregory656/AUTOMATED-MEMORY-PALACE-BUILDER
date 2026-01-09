export interface Locus {
  id: string;
  uid: string;
  title: string;
  content: string;
  position: { x: number; y: number; z: number };
  createdAt: Date;
}

export interface Position {
  x: number;
  y: number;
  z: number;
}