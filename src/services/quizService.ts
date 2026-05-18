import { quizMock } from "../mocks/quizData";
import  type { Quiz } from "../models/quiz";

const STORAGE_KEY = '@quiz_questions';

export function getQuiz(): Promise<Quiz> {
    return new Promise((res) => {
        setTimeout(() => {
            const stored = localStorage.getItem(STORAGE_KEY);

            if (stored) {
                try {
                    const quiz = JSON.parse(stored);
                    res(quiz);
                } catch (error) {
                    res(quizMock);
                }
            } else {
                res(quizMock);
            }
        }, 200);
    });
}

export function saveQuiz(quiz : Quiz) : void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quiz));
}

export function getStoredQuiz() : Quiz | null {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return null;

    try {
        return JSON.parse(stored);
    } catch (error) {
        return null;
    }
}

export function clearStoredQuiz() : void {
    localStorage.removeItem(STORAGE_KEY);
}