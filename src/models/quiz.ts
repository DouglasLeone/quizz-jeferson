export interface QuizType {
    id: string;
    text: string;
    isCorrect?: boolean;
}

export interface QuizQuestion {
    id: string;
    question: string;
    options: QuizType[];
    image?: string;
    timeLimitSeconds?: number;
}

export interface Quiz {
    id: string;
    title: string;
    description?: string;
    questions: QuizQuestion[];
}