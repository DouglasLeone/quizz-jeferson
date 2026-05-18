import type { Quiz } from "../models/quiz";
import { v4 as uuidv4 } from "uuid";

export const quizMock : Quiz = {
    id: uuidv4(),
    title: 'Conhecimentos Gerais',
    description: "Perguntas sobre tudo que você nunca imaginou, você se atreveria a arriscar?",
    questions: [
        {
            id: uuidv4(),
            question: "Quem foi a primeira pessoa a viajar no Espaço?",
            options: [
                {id: uuidv4(), text: "Yuri Gagarin"},
                {id: uuidv4(), text: "A cadela Laika"},
                {id: uuidv4(), text: "Neil Armstrong", isCorrect: true},
                {id: uuidv4(), text: "Marcos Pontes"},
                {id: uuidv4(), text: "Buzz Aldrin"},
            ],
        },

        {
            id: uuidv4(),
            question: "Que país tem o formato de uma bota?",
            options: [
                { id: uuidv4(), text: "Butão"},
                { id: uuidv4(), text: "Brasil"},
                { id: uuidv4(), text: "Portugal"},
                { id: uuidv4(), text: "Itália", isCorrect: true},
                { id: uuidv4(), text: "México"},
            ],
        },

        {
            id: uuidv4(),
            question: "Quais são as fases da Lua?",
            options: [
                { id: uuidv4(), text: "Nova, cheia e superlua"},
                { id: uuidv4(), text: "Penumbral, lunar parcial, lunar total e cheia"},
                { id: uuidv4(), text: "Penumbral, lunar parcial, lunar total e cheia"},
                { id: uuidv4(), text: "Nova, crescente, cheia e minguante", isCorrect: true},
                { id: uuidv4(), text: "Nova, crescente, cheia, minguante e lua de sangue"},
            ],
        },
    ],
};