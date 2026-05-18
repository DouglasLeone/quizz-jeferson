import { useEffect, useState } from 'react';
import { getQuiz } from '../services/quizService';
import { useNavigate } from 'react-router-dom';
import Logo from "../assets/Logo-Quiz_1.png"
import Logo_Cerebro from "../assets/Lamp_Brain.png"
import type { Quiz as QuizType } from '../models/quiz';

export default function Quiz() {
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState<QuizType | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
    const [score, setScore] = useState(0);

    useEffect(() => {
        getQuiz().then(setQuiz);
    }, []);

    if (!quiz) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white">
                Carregando...
            </div>
        );
    }

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

    function handleNext() {
        if (!selectedOptionId) return;

        const selectedOption = currentQuestion.options.find(
            (opt) => opt.id === selectedOptionId
        );

        if (selectedOption?.isCorrect) {
            setScore((prev) => prev + 1);
        }

        if(isLastQuestion) {
            const finalScore = selectedOption?.isCorrect ? score + 1 : score;
            navigate('/Resultado', {
                state: {
                    score: finalScore,
                    total: quiz?.questions.length,
                },
            });
            return;
        }

        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOptionId(null);
    }

    return (
        <div className="min-h-screen bg-black flex flex-col">

            <header className="flex justify-center py-4">
                <img src={Logo} alt="Logo Quiz" className="w-20 h-auto"/>
            </header>

            <main className="flex-1 bg-[#5b2b90] rounded-t-3xl px-4 pt-6 pb-8">
                <div className="bg-white rounded-full px-4 py-4 flex items-center gap-3 shadow-md">
                    <div className="text-3xl">
                        <img src={Logo_Cerebro} alt="Logo Cérebro" />
                    </div>
                    <h2 className="text-center text-lg font-medium text-black flex-1">
                        {currentQuestion.question}
                    </h2>
                </div>

                <div className="mt-10 space-y-4">
                    {currentQuestion.options.map((option) => (
                        <button
                        key={option.id}
                        onClick={() => setSelectedOptionId(option.id)}
                        className={[
                            'w-full bg-white rounded-full py-3 px-5 text-lg text-center shadow-sm transition',
                            selectedOptionId === option.id ? 'ring-4 ring-yellow-300' : '',
                        ].join(' ')}
                        >
                            {option.text}
                        </button>
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                    onClick={handleNext}
                    disabled={!selectedOptionId}
                    className="bg-yellow-300 text-black font-bold rounded-full px-8 py-3 disabled:opacity-50"
                    >
                        {isLastQuestion ? 'Finalizar' : 'Próxima'}
                    </button>
                </div>
            </main>

        </div>
    );
}
