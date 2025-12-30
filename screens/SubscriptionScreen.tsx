
import React, {useState} from 'react';
import Button from '../components/Button';
import { CheckIcon } from '../components/icons';

const SubscriptionScreen: React.FC = () => {
  const plans = [
    {
      name: 'Базовый',
      current: true,
      features: [
        'Анализ до 10 резюме в месяц',
        'Базовое обнаружение несоответствий',
        'Поддержка по электронной почте'
      ],
      action: 'Вернуться на базовый',
    },
    {
      name: 'Профессиональный',
      current: false,
      features: [
        'Анализ до 100 резюме в месяц',
        'Расширенное обнаружение несоответствий',
        'Генерация вопросов о кандидатах',
        'Анализ ответов',
        'Приоритетная поддержка'
      ],
      action: 'Выбрать Профессиональный',
    },
    {
      name: 'Корпоративный',
      current: false,
      features: [
        'Неограниченный анализ резюме',
        // ... add more features if needed
      ],
      action: 'Связаться с нами',
    }
  ];

  const [activePlan, setActivePlan] = useState((plans[0]).name);

  return (
    <div className="py-4 space-y-6">
      {plans.map((plan, index) => (
        <div key={index} className={`bg-brand-gray-dark border rounded-2xl p-6 ${plan.name === activePlan? 'border-brand-light' : 'border-brand-border'}`}>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">{plan.name}</h3>
            {plan.name === activePlan && <span className="bg-brand-light text-brand-dark text-sm font-semibold px-3 py-1 rounded-full">Текущая</span>}
          </div>
          <ul className="mt-4 space-y-2">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckIcon />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          {plan.name !== activePlan && (
            <div className="mt-6">
                <Button variant="secondary" onClick={()=>setActivePlan(plan.name)}>{plan.action}</Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SubscriptionScreen;