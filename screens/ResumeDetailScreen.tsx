
import React, { useState } from 'react';
import type { Inconsistency } from '../types';
import { mockInconsistencies } from '../services/mockApi';
import { ROUTES } from '../config/routes';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const ResumeDetailScreen: React.FC = () => {
    const [selectedInconsistency, setSelectedInconsistency] = useState<Inconsistency | null>(null);
    const navigate = useNavigate();

    const handleHighlightClick = (inconsistency: Inconsistency) => {
        setSelectedInconsistency(inconsistency);
    };

    return (
        <div className="py-4">
            <div className="relative bg-gray-200 text-black p-4 rounded-lg">
                {/* Mock resume content */}
                <h3 className="font-bold text-lg">Плавов Савелий</h3>
                <p className="text-sm">Мужчина, 25 лет, родился 10 января 2000</p>
                <div className="mt-4">
                    <h4 className="font-bold">Желаемая должность и зарплата</h4>
                    <p>iOS разработчик</p>
                </div>
                 <div className="mt-4">
                    <h4 className="font-bold">Опыт работы</h4>
                    <p>Июнь 2022 - настоящее время</p>
                    <p className="font-semibold">Банк</p>
                    <p className="font-semibold">iOS-разработчик</p>
                    <p 
                        onClick={() => handleHighlightClick(mockInconsistencies[0])}
                        className="bg-red-300 cursor-pointer p-1 rounded my-1"
                    >
                        Разрабатывал и масштабировал іOS-приложение для платформы онлайн-покупок с отложенной оплатой (BNPL) в кросс-функциональной продуктовой команде.
                    </p>
                    <p>
                        - Внедрил Server-Driven UI для витрины и категорий...
                    </p>
                     <p 
                        onClick={() => handleHighlightClick(mockInconsistencies[1])}
                        className="bg-red-300 cursor-pointer p-1 rounded my-1"
                    >
                        - Сократил количество ошибок в production на 35%...
                    </p>
                </div>
            </div>

            <div className="flex gap-4 mt-6">
                <Button variant="secondary" className="flex-1" onClick={()=>navigate(ROUTES.RESUMES)}>Все резюме</Button>
                <Button variant="secondary" className="flex-1" onClick={()=>navigate(ROUTES.QUESTIONS)}>Вопросы</Button>
            </div>
            
            <Modal
                isOpen={!!selectedInconsistency}
                onClose={() => setSelectedInconsistency(null)}
                title="Информация о несоответствии"
            >
                <p>{selectedInconsistency?.text}</p>
            </Modal>
        </div>
    );
};

export default ResumeDetailScreen;
