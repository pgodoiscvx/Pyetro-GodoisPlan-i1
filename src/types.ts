export interface Topic {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl: string;
  stitchQualityOptions: string[];
  selectedQuality: string;
  slides: {
    title: string;
    content: string;
    page: number;
  }[];
  pdfUrl: string;
  description?: string;
}

export interface Subject {
  id: string;
  name: string;
  category: "Exatas" | "Biológicas" | "Humanas" | "Linguagens" | "Outros";
  icon: string;
  color: string;
  topics: Topic[];
}

export interface YearCurriculum {
  year: number; // 1, 2, or 3
  subjects: Subject[];
}

export interface Note {
  topicId: string;
  content: string;
  lastSaved: string;
}

export interface Question {
  id: string;
  topicId: string;
  author: string;
  text: string;
  timestamp: string;
  likes: number;
}
