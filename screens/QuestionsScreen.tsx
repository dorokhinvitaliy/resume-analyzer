
import React, { useState, useEffect } from 'react';
import type { Question } from '../types';
import { api } from '../services/mockApi';
import Button from '../components/Button';
import Modal from '../components/Modal';

const QuestionsScreen: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<string | null>(null);

  useEffect(() => {
    api.getQuestions().then(setQuestions);
  }, []);
  
  const handleAnalyze = (question: Question) => {
    if (question.analysis) {
      setCurrentAnalysis(question.analysis);
    }
  };

  return (
    <div className="py-4 space-y-6">
      {questions.map((q) => (
        <div key={q.id} className="bg-brand-gray-dark border border-brand-border rounded-2xl p-4">
          <h3 className="font-bold">Вопрос</h3>
          <p className="mt-2">{q.questionText}</p>
          <div className="mt-4">
             {q.answerText ? (
                <div className="bg-brand-dark p-4 rounded-xl border border-brand-border">
                    <p>{q.answerText}</p>
                </div>
             ) : (
                <textarea 
                    placeholder="Ответ"
                    rows={4}
                    className="w-full bg-transparent border border-brand-border rounded-xl p-3 text-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
                />
             )}
          </div>
          <div className="mt-4">
            <Button variant="secondary" onClick={() => handleAnalyze(q)}>
                Анализировать
            </Button>
          </div>
        </div>
      ))}
      <Modal
        isOpen={!!currentAnalysis}
        onClose={() => setCurrentAnalysis(null)}
        title="Анализ ответа"
      >
        <div className="text-left">
            <p><span className="font-bold">Вопрос:</span> {questions.find(q => q.analysis === currentAnalysis)?.questionText}</p>
            <p className="mt-2"><span className="font-bold">Ответ кандидата:</span> "{questions.find(q => q.analysis === currentAnalysis)?.answerText}"</p>
            <p className="mt-4"><span className="font-bold">Анализ:</span> {currentAnalysis}</p>
        </div>
      </Modal>
    </div>
  );
};

export default QuestionsScreen;
