import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { saveQuiz } from '../services/quizService';
import type { Quiz, QuizQuestion } from '../models/quiz';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('Meu Quiz');
  const [description, setDescription] = useState('Descrição do quiz');

  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState<string[]>(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState<number | null>(null);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  function addQuestion() {
    if (!questionText.trim()) return;
    const qId = uuidv4();

    const opts = options
      .map((text) => text.trim())
      .filter((t) => t.length > 0)
      .map((text) => ({ id: uuidv4(), text }));

    const question: QuizQuestion = {
      id: qId,
      question: questionText,
      options: opts as any,
    };

    if (correctIndex !== null && opts[correctIndex]) {
      // mark isCorrect on the selected option
      (question.options as any)[correctIndex].isCorrect = true;
    }

    setQuestions((prev) => [...prev, question]);

    // reset inputs
    setQuestionText('');
    setOptions(['', '', '', '']);
    setCorrectIndex(null);
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function handleSave() {
    const quiz: Quiz = {
      id: uuidv4(),
      title,
      description,
      questions,
    };

    saveQuiz(quiz);
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Criar / Editar Quiz</h1>

        <label className="block mb-2">
          <div className="text-sm font-medium">Título</div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full mt-1 p-2 border rounded" />
        </label>

        <label className="block mb-4">
          <div className="text-sm font-medium">Descrição</div>
          <input value={description} onChange={(e) => setDescription(e.target.value)} className="w-full mt-1 p-2 border rounded" />
        </label>

        <div className="mb-4 p-4 border rounded bg-white">
          <h2 className="font-semibold mb-2">Adicionar pergunta</h2>
          <input placeholder="Enunciado" value={questionText} onChange={(e) => setQuestionText(e.target.value)} className="w-full mb-2 p-2 border rounded" />

          <div className="space-y-2">
            {options.map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="radio" checked={correctIndex === i} onChange={() => setCorrectIndex(i)} />
                <input placeholder={`Opção ${i + 1}`} value={opt} onChange={(e) => setOptions((prev) => {
                  const copy = [...prev];
                  copy[i] = e.target.value;
                  return copy;
                })} className="flex-1 p-2 border rounded" />
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <button onClick={addQuestion} className="bg-blue-600 text-white px-4 py-2 rounded">Adicionar Pergunta</button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Perguntas adicionadas</h3>
          <ul className="space-y-2">
            {questions.map((q) => (
              <li key={q.id} className="p-3 bg-white border rounded flex justify-between items-start">
                <div>
                  <div className="font-medium">{q.question}</div>
                  <ul className="mt-2">
                    {q.options.map((o: any) => (
                      <li key={o.id} className={`text-sm ${o.isCorrect ? 'text-green-600 font-bold' : ''}`}>{o.text}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <button onClick={() => removeQuestion(q.id)} className="text-sm text-red-600">Remover</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2">
          <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded">Salvar Quiz</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 border rounded">Cancelar</button>
        </div>
      </div>
    </div>
  );
}
