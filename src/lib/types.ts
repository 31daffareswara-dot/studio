export interface Topic {
  slug: string;
  title: string;
  description: string;
  explanation: string;
}

export interface Progress {
  topic: string;
  score: number;
}
